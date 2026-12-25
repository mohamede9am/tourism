import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { buildApp } from '../src/app';
import { readPaymentsConfig } from '../src/modules/payments';
import { testDeps, TOKEN } from './deps';
import { LEVELS, SCHEDULE, TOUR, openTour } from './shop-setup';

const auth = { Authorization: `Bearer ${TOKEN}` };
const NOW = () => new Date('2027-01-01T08:00:00Z');
const PAYING = readPaymentsConfig(
  { STRIPE_SECRET_KEY: 'sk_test_abc', STRIPE_WEBHOOK_SECRET: 'whsec_test' },
  { webOrigin: 'https://site.test', apiPublicUrl: 'https://api.site.test' },
);
const stripe = async () =>
  new Response(JSON.stringify({ id: 'cs_test_a1', url: 'https://checkout.stripe.com/c/pay/cs_test_a1' }));

let app: ReturnType<typeof buildApp>;
beforeEach(async () => {
  app = buildApp(testDeps({ now: NOW, paymentsConfig: PAYING, providerHttp: { fetch: stripe } }));
});

const days = (query: string) =>
  request(app).get(`/api/public/availability/${TOUR.ref}?from=2027-01-10&count=1&${query}`);

describe('levels of a tour', () => {
  it('add to the price of every person, and to a child by the same share', async () => {
    await openTour(app);
    const base = (await days('adults=2&children=1').expect(200)).body;
    expect(base.levels.map((level: { id: string }) => level.id)).toEqual(['essential', 'comfort']);
    expect(base.days[0].totalMinor).toBe(2 * 8500 + 4250);
    const comfort = (await days('adults=2&children=1&level=comfort').expect(200)).body;
    expect(comfort.days[0].totalMinor).toBe(2 * 10500 + 5250);
  });

  it('has no price for a level the tour does not have', async () => {
    await openTour(app);
    expect((await days('adults=2&level=royal').expect(200)).body.days[0].totalMinor).toBeUndefined();
    const quote = { tourRef: TOUR.ref, date: '2027-01-10', adults: 2, children: 0, extras: [], level: 'royal' };
    expect((await request(app).post('/api/public/checkout/quote').send(quote).expect(409)).body.error.code).toBe(
      'level_gone',
    );
  });

  it('are kept on the booking in the words they were sold in', async () => {
    await openTour(app);
    const order = {
      ...{ tourRef: TOUR.ref, date: '2027-01-10', adults: 2, children: 0, section: 'en', provider: 'stripe' },
      ...{ name: 'Sara Ahmed', email: 'sara@example.com', phone: '+966500000000' },
      level: 'comfort',
      expectedTotalMinor: 21000,
    };
    const { reference, token } = (await request(app).post('/api/public/checkout').send(order).expect(201)).body;
    await request(app)
      .put(`/api/admin/availability/${TOUR.ref}`)
      .set(auth)
      .send({ ...SCHEDULE, levels: [] })
      .expect(200);
    const view = await request(app).get(`/api/public/bookings/${reference}?t=${token}`).expect(200);
    expect(view.body).toMatchObject({ level: { id: 'comfort', en: 'Comfort', ar: 'المريح' }, totalMinor: 21000 });
  });

  it('must climb from the price list, with at most one suggested', async () => {
    const save = (levels: object[]) =>
      request(app)
        .put(`/api/admin/availability/${TOUR.ref}`)
        .set(auth)
        .send({ ...SCHEDULE, levels });
    const [first, second] = LEVELS;
    await save([{ ...first, addPerPersonMinor: 500 }]).expect(400);
    await save([{ ...first, suggested: true }, { ...second }]).expect(400);
    await save([
      { ...first },
      { ...second },
      { ...second, id: 'top', suggested: false, addPerPersonMinor: 100 },
    ]).expect(400);
    await save([{ ...first }, { ...second, id: 'essential' }]).expect(400);
    await save([{ ...first }, { ...second }]).expect(200);
  });
});
