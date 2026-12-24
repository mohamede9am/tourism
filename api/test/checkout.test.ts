import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { buildApp, type Stores } from '../src/app';
import { providerStatuses, readPaymentsConfig, signKashierData, signStripeBody } from '../src/modules/payments';
import { parseRate, usdToEgpMinor } from '../src/modules/payments/fx';
import { formEncode } from '../src/modules/payments/stripe.client';
import { verifyStripeSignature } from '../src/modules/payments/stripe.signature';
import { emptyMongo, testDeps, testStores, TOKEN } from './deps';

const auth = { Authorization: `Bearer ${TOKEN}` };
const WEBHOOK_SECRET = 'whsec_test_secret';
const KASHIER_API_KEY = 'kashier-api-key';
const ENV = {
  STRIPE_SECRET_KEY: 'sk_test_abc',
  STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET,
  KASHIER_MERCHANT_ID: 'MID-1-2',
  KASHIER_API_KEY,
  KASHIER_SECRET_KEY: 'kashier-secret',
  KASHIER_MODE: 'test',
};
const URLS = { webOrigin: 'https://site.test', apiPublicUrl: 'https://api.site.test' };

type Session = Record<string, unknown>;

/** Stands in for Stripe and Kashier: it answers the calls the adapters make and remembers what it was sent. */
const pretendProviders = () => {
  const sessions = new Map<string, Session>();
  const kashierBodies: Record<string, unknown>[] = [];
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
  const fetch = async (url: string, init: RequestInit): Promise<Response> => {
    if (url === 'https://api.stripe.com/v1/checkout/sessions') {
      const form = new URLSearchParams(String(init.body));
      const id = `cs_test_a${sessions.size + 1}`;
      sessions.set(id, {
        id,
        url: `https://checkout.stripe.com/c/pay/${id}`,
        mode: 'payment',
        payment_status: 'unpaid',
        client_reference_id: form.get('client_reference_id'),
        amount_total: Number(form.get('line_items[0][price_data][unit_amount]')),
        currency: form.get('line_items[0][price_data][currency]'),
        payment_intent: null,
      });
      return json(sessions.get(id));
    }
    if (url.startsWith('https://api.stripe.com/v1/checkout/sessions/')) {
      return json(sessions.get(url.split('/').pop() ?? '') ?? {}, 200);
    }
    if (url === 'https://test-api.kashier.io/v3/payment/sessions') {
      kashierBodies.push(JSON.parse(String(init.body)) as Record<string, unknown>);
      return json({ _id: 'ks1', sessionUrl: 'https://payments.kashier.io/session/ks1' });
    }
    return json({}, 404);
  };
  const pay = (id: string, change: Session = {}) =>
    sessions.set(id, { ...sessions.get(id), payment_status: 'paid', payment_intent: 'pi_1', ...change });
  return { fetch, sessions, kashierBodies, pay };
};

const clock = { now: new Date('2027-01-01T08:00:00Z') };
let providers: ReturnType<typeof pretendProviders>;
let stores: Stores;
let app: ReturnType<typeof buildApp>;

const build = (env: Record<string, string> = ENV) => {
  providers = pretendProviders();
  stores = testStores();
  app = buildApp(
    testDeps({
      ...stores,
      webOrigin: URLS.webOrigin,
      paymentsConfig: readPaymentsConfig(env, URLS),
      providerStatuses: providerStatuses(env),
      providerHttp: { fetch: providers.fetch },
      now: () => clock.now,
    }),
  );
};

const TOUR = {
  ref: 'pyramids-gem',
  status: 'published',
  durationHours: 8,
  guideLanguages: ['en', 'ar'],
  texts: { en: { slug: 'pyramids-and-museum', title: 'Pyramids and Grand Egyptian Museum tour' } },
};

const SCHEDULE = {
  enabled: true,
  weekdays: [0, 1, 2, 3, 4, 6],
  partiesPerDay: 1,
  maxPartySize: 6,
  cutoffHours: 12,
  horizonDays: 60,
  startTime: '08:00',
  priceTiers: [
    { upTo: 1, perPersonMinor: 12000 },
    { upTo: 3, perPersonMinor: 8500 },
    { upTo: 6, perPersonMinor: 6000 },
  ],
  childPercent: 50,
  dayTags: [{ weekdays: [3, 6], en: 'The museum stays open late', ar: 'المتحف يسهر' }],
  exceptions: [
    { date: '2027-01-05', closed: true },
    { date: '2027-01-06', pricePercent: 120 },
  ],
};

const setUp = async (schedule: Record<string, unknown> = SCHEDULE) => {
  await request(app).post('/api/admin/catalog/tours').set(auth).send(TOUR).expect(201);
  await request(app).put('/api/admin/availability/pyramids-gem').set(auth).send(schedule).expect(200);
};

const ORDER = {
  tourRef: 'pyramids-gem',
  date: '2027-01-10',
  adults: 2,
  children: 0,
  section: 'en',
  provider: 'stripe',
  name: 'Sara Ahmed',
  email: 'sara@example.com',
  phone: '+966500000000',
  expectedTotalMinor: 17000,
};

const checkout = (body: Record<string, unknown> = {}) =>
  request(app)
    .post('/api/public/checkout')
    .send({ ...ORDER, ...body });

const days = async (query = '') => {
  const res = await request(app).get(`/api/public/availability/pyramids-gem?from=2027-01-01&count=14${query}`);
  return res.body as { days: { date: string; state: string; totalMinor?: number; tag?: { en: string } }[] } & Record<
    string,
    unknown
  >;
};
const dayOf = async (date: string, query = '') => (await days(query)).days.find((day) => day.date === date);

const stripeEvent = (type: string, object: Record<string, unknown>, livemode = false) => {
  const body = Buffer.from(JSON.stringify({ id: 'evt_1', type, livemode, data: { object } }));
  const seconds = Math.floor(clock.now.getTime() / 1000);
  return request(app)
    .post('/api/webhooks/stripe')
    .set('Stripe-Signature', signStripeBody(body, WEBHOOK_SECRET, seconds))
    .set('Content-Type', 'application/json')
    .send(body.toString('utf8'));
};

const kashierEvent = (data: Record<string, unknown>, event = 'pay') => {
  const signed = { signatureKeys: ['amount', 'currency', 'merchantOrderId', 'status', 'transactionId'], ...data };
  return request(app)
    .post('/api/webhooks/kashier')
    .set('x-kashier-signature', signKashierData(signed, KASHIER_API_KEY))
    .set('Content-Type', 'application/json')
    .send(JSON.stringify({ event, data: signed }));
};

beforeEach(() => {
  clock.now = new Date('2027-01-01T08:00:00Z');
  build();
});

describe('availability', () => {
  it('says a tour with no schedule cannot be booked online', async () => {
    const res = await request(app).get('/api/public/availability/pyramids-gem').expect(200);
    expect(res.body).toEqual({ tourRef: 'pyramids-gem', bookable: false });
  });

  it('judges each day by the week, the cutoff and the exceptions', async () => {
    await setUp();
    const found = await days();
    const state = (date: string) => found.days.find((day) => day.date === date)?.state;
    // It is 10:00 in Cairo on Friday 1 January. Friday is not a running day; Saturday's 08:00 start is 22 hours away.
    expect(state('2027-01-01')).toBe('closed');
    expect(state('2027-01-02')).toBe('available');
    expect(state('2027-01-05')).toBe('closed');
    expect(state('2027-01-08')).toBe('closed');
    expect(found).toMatchObject({ bookable: true, fits: true, maxPartySize: 6, startTime: '08:00' });
  });

  it('closes a day once its start is inside the cutoff', async () => {
    await setUp();
    clock.now = new Date('2027-01-01T19:00:00Z');
    expect((await dayOf('2027-01-02'))?.state).toBe('too_late');
    expect((await dayOf('2027-01-03'))?.state).toBe('available');
  });

  it('prices the party from the steps, the child share and the day', async () => {
    await setUp();
    expect((await dayOf('2027-01-10'))?.totalMinor).toBe(17000);
    expect((await dayOf('2027-01-10', '&adults=1'))?.totalMinor).toBe(12000);
    // Two adults and two children are a party of four: 6000 each adult, half for a child.
    expect((await dayOf('2027-01-10', '&adults=2&children=2'))?.totalMinor).toBe(18000);
    // The sixth of January is a fifth dearer.
    expect((await dayOf('2027-01-06'))?.totalMinor).toBe(20400);
    expect((await dayOf('2027-01-06'))?.tag?.en).toBe('The museum stays open late');
  });

  it('points at the earliest and the cheapest day, and refuses a party that is too large', async () => {
    await setUp({ ...SCHEDULE, exceptions: [{ date: '2027-01-02', pricePercent: 150 }] });
    expect((await days()).suggestions).toEqual({ earliest: '2027-01-02', cheapest: '2027-01-03' });
    expect(await days('&adults=7')).toMatchObject({ fits: false, days: [] });
  });

  it('refuses a schedule switched on without a price, or with steps out of order', async () => {
    const save = (body: Record<string, unknown>) =>
      request(app).put('/api/admin/availability/pyramids-gem').set(auth).send(body);
    await save({ enabled: true }).expect(400);
    await save({
      priceTiers: [
        { upTo: 4, perPersonMinor: 5000 },
        { upTo: 2, perPersonMinor: 9000 },
      ],
    }).expect(400);
    await save({ enabled: false }).expect(200);
  });
});

describe('booking and paying with Stripe', () => {
  beforeEach(() => setUp());

  it('holds the day, sends the customer to Stripe and confirms on the webhook', async () => {
    const res = await checkout().expect(201);
    expect(res.body.url).toMatch(/^https:\/\/checkout\.stripe\.com\//);
    expect(res.body.reference).toMatch(/^S-[A-Z0-9]{6}$/);
    expect((await dayOf('2027-01-10'))?.state).toBe('full');

    const [session] = [...providers.sessions.values()];
    expect(session).toMatchObject({ amount_total: 17000, currency: 'usd' });
    providers.pay(String(session?.['id']));
    await stripeEvent('checkout.session.completed', { id: session?.['id'] }).expect(200);

    const [booking] = await stores.bookings.forItem('pyramids-gem', '2027-01-10', '2027-01-10');
    expect(booking).toMatchObject({ status: 'confirmed', totalMinor: 17000, source: 'website' });
    expect(booking?.online).toMatchObject({ paymentStatus: 'paid', adults: 2 });
    const payment = await stores.payments.findByBooking(booking?.id ?? '');
    expect(payment).toMatchObject({ status: 'paid', transactionId: 'pi_1', chargeCurrency: 'USD' });

    // The same event again changes nothing.
    await stripeEvent('checkout.session.completed', { id: session?.['id'] }).expect(200);
    expect((await stores.payments.list({ page: 1, limit: 10 })).total).toBe(1);
  });

  it('refuses a webhook whose signature does not match, and one from the other mode', async () => {
    await checkout().expect(201);
    const [session] = [...providers.sessions.values()];
    providers.pay(String(session?.['id']));
    await request(app)
      .post('/api/webhooks/stripe')
      .set('Stripe-Signature', 't=1,v1=' + '0'.repeat(64))
      .send('{}')
      .expect(400);
    await stripeEvent('checkout.session.completed', { id: session?.['id'] }, true).expect(200);
    const [booking] = await stores.bookings.forItem('pyramids-gem', '2027-01-10', '2027-01-10');
    expect(booking?.status).toBe('pending');
  });

  it('does not confirm a payment for another amount', async () => {
    await checkout().expect(201);
    const [session] = [...providers.sessions.values()];
    providers.pay(String(session?.['id']), { amount_total: 1700 });
    await stripeEvent('checkout.session.completed', { id: session?.['id'] }).expect(200);
    const [booking] = await stores.bookings.forItem('pyramids-gem', '2027-01-10', '2027-01-10');
    expect(booking?.status).toBe('pending');
    expect(await stores.payments.findByBooking(booking?.id ?? '')).toMatchObject({ status: 'mismatch' });
  });

  it('never sells the last place twice, however many ask in the same instant', async () => {
    const dates = ['10', '11', '12', '13', '14', '17', '18', '19', '20', '21'].map((day) => `2027-01-${day}`);
    for (const date of dates) {
      const total = (await dayOf(date))?.totalMinor ?? ORDER.expectedTotalMinor;
      const answers = await Promise.all(
        Array.from({ length: 8 }, (_, n) => checkout({ date, email: `g${n}@example.com`, expectedTotalMinor: total })),
      );
      expect([date, answers.map(({ status }) => status).filter((status) => status === 201).length]).toEqual([date, 1]);
    }
  });

  it('keeps the last place safe when a second server asks with its clock behind', async () => {
    const { bookings } = stores;
    const counted = { quotes: 0, open: () => undefined as void };
    const both = new Promise<void>((open) => (counted.open = open));
    // Both visitors are told the day is free before either has written anything.
    const forItem = bookings.forItem.bind(bookings);
    vi.spyOn(bookings, 'forItem').mockImplementation(async (...args) => {
      const found = await forItem(...args);
      counted.quotes += 1;
      if (counted.quotes === 2) counted.open();
      if (counted.quotes <= 2) await both;
      return found;
    });
    const create = bookings.create.bind(bookings);
    let made = 0;
    vi.spyOn(bookings, 'create').mockImplementation(async (...args) => {
      made += 1;
      if (made === 2) {
        await new Promise((done) => setTimeout(done, 60));
        vi.useFakeTimers({ toFake: ['Date'], now: Date.now() - 5000 });
      }
      return create(...args).finally(() => vi.useRealTimers());
    });
    const answers = await Promise.all([checkout(), checkout({ email: 'omar@example.com' })]);
    expect(answers.map(({ status }) => status).sort()).toEqual([201, 409]);
  });

  it('gives the place to whoever asked first, and frees it when the page expires', async () => {
    await checkout().expect(201);
    const second = await checkout({ email: 'omar@example.com' }).expect(409);
    expect(second.body.error.code).toBe('sold_out');

    const [session] = [...providers.sessions.values()];
    await stripeEvent('checkout.session.expired', { client_reference_id: session?.['client_reference_id'] }).expect(
      200,
    );
    expect((await dayOf('2027-01-10'))?.state).toBe('available');
    await checkout({ email: 'omar@example.com' }).expect(201);
  });

  it('frees the day when an unpaid hold runs out', async () => {
    await checkout().expect(201);
    clock.now = new Date(clock.now.getTime() + 41 * 60_000);
    expect((await dayOf('2027-01-10'))?.state).toBe('available');
  });

  it('refuses a stale price, a closed day, an unknown tour and a provider that is not set up', async () => {
    const code = async (body: Record<string, unknown>) => (await checkout(body)).body.error?.code;
    expect(await code({ expectedTotalMinor: 16000 })).toBe('price_changed');
    expect(await code({ date: '2027-01-05' })).toBe('day_closed');
    expect(await code({ adults: 7, expectedTotalMinor: 42000 })).toBe('party_too_large');
    expect(await code({ tourRef: 'no-such-tour' })).toBe('not_bookable');
    await emptyMongo();
    build({});
    await setUp();
    expect(await code({})).toBe('provider_unavailable');
  });

  it('shows a customer their own booking, and asks Stripe when the webhook is late', async () => {
    const started = (await checkout().expect(201)).body as { reference: string; token: string };
    const view = () => request(app).get(`/api/public/bookings/${started.reference}?t=${started.token}`);
    expect((await view().expect(200)).body).toMatchObject({ status: 'pending', paymentStatus: 'unpaid', adults: 2 });
    await request(app).get(`/api/public/bookings/${started.reference}?t=wrong-token-here`).expect(404);

    providers.pay([...providers.sessions.keys()][0] ?? '');
    const confirmed = (await view().expect(200)).body;
    expect(confirmed).toMatchObject({ status: 'confirmed', paymentStatus: 'paid', totalMinor: 17000 });
    expect(confirmed).not.toHaveProperty('email');
    expect(JSON.stringify(confirmed)).not.toContain(started.token);
  });

  it('marks a refund on the payment and the booking', async () => {
    await checkout().expect(201);
    const [session] = [...providers.sessions.values()];
    providers.pay(String(session?.['id']));
    await stripeEvent('checkout.session.completed', { id: session?.['id'] }).expect(200);
    await stripeEvent('charge.refunded', { payment_intent: 'pi_1' }).expect(200);
    const [booking] = await stores.bookings.forItem('pyramids-gem', '2027-01-10', '2027-01-10');
    expect(booking?.online?.paymentStatus).toBe('refunded');
  });

  it('keeps the customer link out of the dashboard and never shows a key', async () => {
    const started = (await checkout().expect(201)).body as { token: string };
    const list = await request(app).get('/api/admin/bookings').set(auth).expect(200);
    expect(JSON.stringify(list.body)).not.toContain(started.token);
    const status = await request(app).get('/api/admin/payments/providers').set(auth).expect(200);
    expect(status.body.providers).toEqual([
      { provider: 'stripe', usable: true, missing: [], mode: 'sandbox', chargeCurrency: 'USD' },
      { provider: 'kashier', usable: true, missing: [], mode: 'sandbox', chargeCurrency: 'USD' },
    ]);
    expect(JSON.stringify(status.body)).not.toContain('sk_test');
    await request(app).get('/api/admin/payments').expect(401);
  });
});

describe('booking and paying with Kashier', () => {
  beforeEach(() => setUp());

  const paymentId = async () => (await stores.payments.list({ page: 1, limit: 1 })).items[0]?.id ?? '';
  const paid = (amount: unknown, currency = 'USD') => ({
    merchantOrderId: '',
    transactionId: 'TX-1',
    status: 'SUCCESS',
    amount,
    currency,
  });

  it('opens a Kashier page in dollars and confirms on its signed webhook', async () => {
    const res = await checkout({ provider: 'kashier' }).expect(201);
    expect(res.body.url).toBe('https://payments.kashier.io/session/ks1');
    const [sent] = providers.kashierBodies;
    const order = `tour_${await paymentId()}`;
    expect(sent).toMatchObject({ amount: '170.00', currency: 'USD', order, merchantOrderId: order, type: 'one-time' });
    expect(sent?.['serverWebhook']).toBe('https://api.site.test/api/webhooks/kashier');
    expect(String(sent?.['merchantRedirect'])).toMatch(/^https:\/\/site\.test\/en\/booking\/S-[A-Z0-9]{6}\?t=/);

    await kashierEvent({ ...paid('170.00'), merchantOrderId: order }).expect(200);
    const [booking] = await stores.bookings.forItem('pyramids-gem', '2027-01-10', '2027-01-10');
    expect(booking?.status).toBe('confirmed');
  });

  it('accepts the amount written in minor units, and ignores a failed payment', async () => {
    await checkout({ provider: 'kashier' }).expect(201);
    const order = `tour_${await paymentId()}`;
    await kashierEvent({ ...paid(17000), merchantOrderId: order, status: 'FAILURE' }).expect(200);
    expect((await stores.payments.findById(await paymentId()))?.status).toBe('created');
    await kashierEvent({ ...paid(17000), merchantOrderId: order }).expect(200);
    expect((await stores.payments.findById(await paymentId()))?.status).toBe('paid');
  });

  it('refuses an event that is unsigned, tampered with, or missing a field it acts on', async () => {
    await checkout({ provider: 'kashier' }).expect(201);
    const order = `tour_${await paymentId()}`;
    const data = { signatureKeys: ['merchantOrderId', 'status'], ...paid('170.00'), merchantOrderId: order };
    await request(app)
      .post('/api/webhooks/kashier')
      .set('x-kashier-signature', signKashierData(data, KASHIER_API_KEY))
      .send(JSON.stringify({ event: 'pay', data }))
      .expect(400);
    await request(app)
      .post('/api/webhooks/kashier')
      .set('x-kashier-signature', signKashierData(data, 'another-key'))
      .send(JSON.stringify({ event: 'pay', data }))
      .expect(400);
    expect((await stores.payments.findById(await paymentId()))?.status).toBe('created');
  });

  it('charges in pounds at the typed rate when the account cannot take dollars', async () => {
    await emptyMongo();
    build({ ...ENV, KASHIER_CURRENCY: 'EGP', KASHIER_EGP_PER_USD: '50.25' });
    await setUp();
    await checkout({ provider: 'kashier' }).expect(201);
    expect(providers.kashierBodies[0]).toMatchObject({ amount: '8543.00', currency: 'EGP' });
    const payment = (await stores.payments.list({ page: 1, limit: 1 })).items[0];
    expect(payment).toMatchObject({
      amountMinor: 17000,
      chargeMinor: 854300,
      chargeCurrency: 'EGP',
      rateMicro: 50250000,
    });
    await kashierEvent({ ...paid('8543', 'EGP'), merchantOrderId: `tour_${payment?.id}` }).expect(200);
    expect((await stores.payments.findById(payment?.id ?? ''))?.status).toBe('paid');
    const options = await request(app).get('/api/public/checkout/providers').expect(200);
    expect(options.body.providers).toContainEqual({ id: 'kashier', chargeCurrency: 'EGP' });
  });

  it('says which settings a provider is missing, by name only', () => {
    const [stripe, kashier] = providerStatuses({
      KASHIER_MERCHANT_ID: 'MID',
      KASHIER_MODE: 'prod',
      KASHIER_CURRENCY: 'egp',
    });
    expect(stripe).toMatchObject({ usable: false, missing: ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET'] });
    expect(kashier?.missing).toEqual(['KASHIER_API_KEY', 'KASHIER_SECRET_KEY', 'KASHIER_MODE', 'KASHIER_EGP_PER_USD']);
  });
});

describe('reviews', () => {
  beforeEach(() => setUp());

  const bookAndPay = async () => {
    const started = (await checkout().expect(201)).body as { reference: string; token: string };
    const [session] = [...providers.sessions.values()];
    providers.pay(String(session?.['id']));
    await stripeEvent('checkout.session.completed', { id: session?.['id'] }).expect(200);
    return started;
  };
  const rate = (body: Record<string, unknown>) => request(app).post('/api/public/reviews').send(body);
  const words = 'The guide knew every stone and the day never felt rushed.';

  it('takes one review from a booking that went ahead, after its day', async () => {
    const started = await bookAndPay();
    const review = { ...started, rating: 5, text: words };
    expect((await rate(review).expect(409)).body.error.code).toBe('not_reviewable');

    clock.now = new Date('2027-01-11T09:00:00Z');
    await rate({ ...review, token: 'not-the-right-token' }).expect(404);
    expect((await rate(review).expect(201)).body).toEqual({ status: 'pending' });
    expect((await rate(review).expect(409)).body.error.code).toBe('already_reviewed');
  });

  it('shows a review to visitors only once the team has published it', async () => {
    const started = await bookAndPay();
    clock.now = new Date('2027-01-11T09:00:00Z');
    await rate({ ...started, rating: 4, text: words }).expect(201);
    expect((await request(app).get('/api/public/reviews').expect(200)).body.items).toEqual([]);

    const waiting = await request(app).get('/api/admin/reviews?status=pending').set(auth).expect(200);
    expect(waiting.body.items[0]).toMatchObject({ authorName: 'Sara A.', source: 'verified', tripDate: '2027-01-10' });
    const id = waiting.body.items[0].id as string;
    await request(app).patch(`/api/admin/reviews/${id}`).set(auth).send({ status: 'published', reply: 'Thank you!' });

    const [shown] = (await request(app).get('/api/public/reviews').expect(200)).body.items;
    expect(shown).toMatchObject({ rating: 4, authorName: 'Sara A.', reply: 'Thank you!', tourRef: 'pyramids-gem' });
    expect(shown).not.toHaveProperty('bookingReference');
  });

  it('lets the team copy in a review only with where it was published', async () => {
    const add = (body: Record<string, unknown>) => request(app).post('/api/admin/reviews').set(auth).send(body);
    const review = { tourRef: 'pyramids-gem', rating: 5, text: words, authorName: 'Omar K.' };
    await add(review).expect(400);
    const saved = await add({ ...review, sourceName: 'Google', sourceUrl: 'https://maps.google.com/x' }).expect(201);
    expect(saved.body).toMatchObject({ source: 'imported', status: 'published', sourceName: 'Google' });
    await request(app).post('/api/admin/reviews').send(review).expect(401);
  });
});

describe('payment helpers', () => {
  it('converts dollars to pounds on whole numbers, rounding up to a pound', () => {
    expect(parseRate('50.25')).toBe(50_250_000);
    expect(parseRate('٥٠٫٢٥')).toBe(50_250_000);
    expect(parseRate('0.5')).toBeNull();
    expect(usdToEgpMinor(100, 50_250_000)).toBe(5100);
    expect(usdToEgpMinor(200, 50_000_000)).toBe(10000);
  });

  it('writes nested fields the way Stripe reads them', () => {
    expect(formEncode({ a: { 0: { b: 'x y' } }, skip: undefined })).toBe('a%5B0%5D%5Bb%5D=x%20y');
  });

  it('checks the Stripe signature on the raw body, within five minutes', () => {
    const body = Buffer.from('{"id":"evt"}');
    const header = signStripeBody(body, 'secret', 1000);
    expect(verifyStripeSignature(body, header, { secret: 'secret', nowSeconds: 1100 })).toBe(true);
    expect(verifyStripeSignature(body, header, { secret: 'secret', nowSeconds: 1400 })).toBe(false);
    expect(verifyStripeSignature(Buffer.from('{"id":"other"}'), header, { secret: 'secret', nowSeconds: 1100 })).toBe(
      false,
    );
    expect(verifyStripeSignature(body, header, { secret: 'wrong', nowSeconds: 1100 })).toBe(false);
  });
});

describe('extras, discount codes and the day someone is free', () => {
  const EXTRAS = [
    { id: 'entry-tickets', en: 'Entry tickets', ar: 'تذاكر الدخول', priceMinor: 3000, per: 'person' },
    { id: 'photographer', en: 'Photographer', ar: 'مصور', priceMinor: 9000, per: 'party' },
  ];
  const admin = (method: 'post' | 'put' | 'get', path: string, body?: object) => {
    const call = request(app)[method](`/api/admin${path}`).set(auth);
    return body ? call.send(body) : call;
  };
  const price = (body: Record<string, unknown> = {}) =>
    request(app)
      .post('/api/public/checkout/quote')
      .send({ tourRef: ORDER.tourRef, date: ORDER.date, adults: 2, ...body });
  const payLast = async () => {
    const id = [...providers.sessions.keys()].at(-1) ?? '';
    providers.pay(id);
    await stripeEvent('checkout.session.completed', { id }).expect(200);
  };

  beforeEach(async () => {
    await setUp({ ...SCHEDULE, partiesPerDay: 3, extras: EXTRAS });
    await admin('post', '/coupons', { code: 'nile10', source: 'Nile Hotel', kind: 'percent', value: 10 }).expect(201);
  });

  it('adds extras for each person or the party, and takes a code off the tour alone', async () => {
    const { body } = await price({ extras: ['entry-tickets', 'photographer'], code: ' nile10 ' }).expect(200);
    expect(body).toMatchObject({ tourMinor: 17000, discountMinor: 1700, code: 'NILE10', totalMinor: 30300 });
    expect(body.extras.map((item: { totalMinor: number }) => item.totalMinor)).toEqual([6000, 9000]);
  });

  it('charges the price it quoted, keeps its parts on the booking, and shows them to the customer', async () => {
    const order = { extras: ['photographer'], code: 'NILE10', expectedTotalMinor: 24300 };
    const { body } = await checkout(order).expect(201);
    expect([...providers.sessions.values()][0]).toMatchObject({ amount_total: 24300 });
    const mine = await request(app).get(`/api/public/bookings/${body.reference}?t=${body.token}`).expect(200);
    expect(mine.body).toMatchObject({ totalMinor: 24300, discountMinor: 1700, extras: [{ en: 'Photographer' }] });
    expect((await checkout({ ...order, expectedTotalMinor: 17000 })).body.error.code).toBe('price_changed');
  });

  it('gives one answer for every code that does not work here', async () => {
    const make = (code: string, change: object) =>
      admin('post', '/coupons', { code, source: 'Test', kind: 'percent', value: 10, ...change }).expect(201);
    await make('OLD', { endsOn: '2026-12-31' });
    await make('OTHER', { tourRefs: ['another-tour'] });
    await make('OFF', { active: false });
    for (const code of ['NOPE', 'OLD', 'OTHER', 'OFF']) {
      const { body } = await price({ code }).expect(409);
      expect([code, body.error.code]).toEqual([code, 'code_refused']);
    }
    await price({ extras: ['camel'] }).expect(409);
  });

  it('never brings a booking under a dollar', async () => {
    await admin('post', '/coupons', { code: 'HUGE', source: 'Test', kind: 'amount', value: 900000 }).expect(201);
    expect((await price({ code: 'HUGE' })).body.totalMinor).toBe(100);
  });

  it('lets a code with one use be used once, even by two people at once', async () => {
    const once = { code: 'ONCE', source: 'Test', kind: 'percent', value: 50, maxUses: 1 };
    await admin('post', '/coupons', once).expect(201);
    const dates = ['2027-01-10', '2027-01-11', '2027-01-12'];
    const answers = await Promise.all(
      dates.map((date) => checkout({ date, code: 'ONCE', expectedTotalMinor: 8500, email: `${date}@example.com` })),
    );
    expect(answers.map(({ status }) => status).sort()).toEqual([201, 409, 409]);
  });

  it('counts for a partner only what was paid', async () => {
    const order = { code: 'NILE10', expectedTotalMinor: 15300 };
    await checkout(order).expect(201);
    await payLast();
    await checkout({ ...order, email: 'omar@example.com' }).expect(201);
    const { items } = (await admin('get', '/coupons').expect(200)).body;
    expect(items[0].results).toEqual({ bookings: 1, guests: 2, totalMinor: 15300, discountMinor: 1700 });
    await admin('post', '/coupons', { code: 'NILE10', source: 'Again', kind: 'percent', value: 5 }).expect(409);
    const change = { source: 'Nile Hotel', kind: 'percent', value: 15, active: false };
    expect((await admin('put', '/coupons/nile10', change).expect(200)).body).toMatchObject({ value: 15 });
  });

  it('lists people who stopped halfway once each, and nobody who paid in the end', async () => {
    const tries = async () => (await admin('get', '/bookings/unfinished').expect(200)).body.items;
    vi.useFakeTimers({ toFake: ['Date'], now: clock.now });
    await checkout().expect(201);
    await checkout({ date: '2027-01-11' }).expect(201);
    await checkout({ email: 'omar@example.com' }).expect(201);
    expect(await tries()).toEqual([]);
    clock.now = new Date(clock.now.getTime() + 60 * 60_000);
    vi.setSystemTime(clock.now);
    const found = await tries();
    expect(found.map((item: { customerEmail: string }) => item.customerEmail)).toEqual([
      'omar@example.com',
      'sara@example.com',
    ]);
    expect(found.map((item: { online: { accessToken: string } }) => item.online.accessToken)).toEqual(['', '']);
    await checkout({ date: '2027-01-12' }).expect(201);
    await payLast();
    expect(await tries()).toHaveLength(1);
    vi.useRealTimers();
  });

  it('answers which tours run on a date, and at what price for the party', async () => {
    const on = async (date: string, party = '') =>
      (await request(app).get(`/api/public/availability/on/${date}${party}`).expect(200)).body.items;
    expect(await on('2027-01-10')).toEqual([
      { tourRef: 'pyramids-gem', startTime: '08:00', state: 'available', totalMinor: 17000 },
    ]);
    expect((await on('2027-01-05'))[0]).toMatchObject({ state: 'closed' });
    expect(await on('2027-01-10', '?adults=9')).toEqual([]);
    await request(app).get('/api/public/availability/on/tomorrow').expect(400);
  });
});
