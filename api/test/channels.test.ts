import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { buildApp, type AppDeps } from '../src/app';
import { channelDeps } from '../src/channels-app';
import { channelRound, connectionStatuses, readChannelsConfig } from '../src/modules/channels';
import { testDeps, TOKEN } from './deps';
import { TOUR, openTour } from './shop-setup';

const auth = { Authorization: `Bearer ${TOKEN}` };
const VIATOR_KEY = 'viator-key-that-is-long-enough-00';
const EXPEDIA_KEY = 'expedia-key-that-is-long-enough-0';
const ENV = {
  GYG_INBOUND_USER: 'gyg',
  GYG_INBOUND_PASSWORD: 'inbound',
  GYG_OUTBOUND_USER: 'us',
  GYG_OUTBOUND_PASSWORD: 'outbound',
  OCTO_KEY_VIATOR: VIATOR_KEY,
  OCTO_KEY_EXPEDIA: EXPEDIA_KEY,
};
const PRODUCT = `${TOUR.ref}~comfort`;
const START = '2027-01-10T08:00:00+02:00';

const clock = { now: new Date('2027-01-01T08:00:00Z') };
let deps: AppDeps;
let app: ReturnType<typeof buildApp>;

beforeEach(() => {
  clock.now = new Date('2027-01-01T08:00:00Z');
  deps = testDeps({
    now: () => clock.now,
    channelsConfig: readChannelsConfig(ENV),
    channelStatuses: connectionStatuses(ENV),
  });
  app = buildApp(deps);
});

const later = (minutes: number) => {
  clock.now = new Date(clock.now.getTime() + minutes * 60_000);
};
const admin = (path: string) => request(app).get(`/api/admin${path}`).set(auth).expect(200);

const gyg = async (call: string, data?: object) => {
  const url = `/api/channels/gyg/1/${call}`;
  const sent = data ? request(app).post(url).send({ data }) : request(app).get(url);
  return (await sent.auth('gyg', 'inbound').expect(200)).body;
};
const vacancies = async (id = PRODUCT, day = '2027-01-10') => {
  const query = new URLSearchParams({
    productId: id,
    fromDateTime: `${day}T00:00:00+02:00`,
    toDateTime: `${day}T23:59:59+02:00`,
  });
  return gyg(`get-availabilities/?${query}`);
};
const ITEMS = [
  { category: 'ADULT', count: 2, retailPrice: 10500 },
  { category: 'CHILD', count: 1, retailPrice: 5250 },
];
const reserve = (reference = 'GYG1', change: object = {}) =>
  gyg('reserve/', {
    ...{ productId: PRODUCT, dateTime: START, bookingItems: ITEMS, gygBookingReference: reference },
    ...change,
  });
const book = (reservationReference: string, change: object = {}) =>
  gyg('book/', {
    ...{ productId: PRODUCT, reservationReference, gygBookingReference: 'GYG1', currency: 'USD', dateTime: START },
    bookingItems: ITEMS,
    travelers: [{ firstName: 'Anna', lastName: 'Keller', email: 'anna@example.com', phoneNumber: '+49 151 2345678' }],
    comment: '\n',
    language: 'de',
    travelerHotel: 'A hotel in Giza',
    ...change,
  });

describe('GetYourGuide selling from our calendar', () => {
  beforeEach(async () => {
    await openTour(app, { listing: { channel: 'getyourguide', commissionPercent: 30 } });
  });

  it('is asked for its password, and answers in their form', async () => {
    const wrong = await request(app).get('/api/channels/gyg/1/get-availabilities/').auth('gyg', 'guess').expect(200);
    expect(wrong.body).toMatchObject({ errorCode: 'AUTHORIZATION_FAILURE' });
    expect(await gyg('get-availabilities/?productId=x')).toMatchObject({ errorCode: 'VALIDATION_FAILURE' });
    expect(await vacancies('no-such-tour')).toMatchObject({ errorCode: 'INVALID_PRODUCT' });
    // A tour with levels is sold at one of them, never at "whichever".
    expect(await vacancies(TOUR.ref)).toMatchObject({ errorCode: 'INVALID_PRODUCT' });
  });

  it('shows the day with its places and a price for each size of party', async () => {
    const { data } = await vacancies();
    expect(data.availabilities).toHaveLength(1);
    expect(data.availabilities[0]).toMatchObject({
      dateTime: START,
      vacancies: 6,
      cutoffSeconds: 43200,
      currency: 'USD',
    });
    const [adult, child] = data.availabilities[0].tieredPricesByCategory.retailPrices;
    expect(adult.tiers).toEqual([
      { lowerBound: 1, upperBound: 1, price: 14000 },
      { lowerBound: 2, upperBound: 3, price: 10500 },
      { lowerBound: 4, upperBound: null, price: 8000 },
    ]);
    // One child is already the second person.
    expect(child.tiers[0]).toEqual({ lowerBound: 1, upperBound: 2, price: 5250 });
  });

  it('keeps a place while the customer pays, and closes the day on the site too', async () => {
    const { data } = await reserve();
    expect(data.reservationExpiration).toBe('2027-01-01T09:00:00.000Z');
    expect((await vacancies()).data.availabilities[0].vacancies).toBe(0);
    const site = await request(app).get(`/api/public/availability/${TOUR.ref}?from=2027-01-10&count=1`);
    expect(site.body.days[0].state).toBe('full');
    expect(await reserve('GYG2')).toMatchObject({ errorCode: 'NO_AVAILABILITY' });
    // Asked again for the same sale, the same place is kept.
    expect((await reserve()).data.reservationReference).toBe(data.reservationReference);
    // The same customer with one person fewer is not stopped by their own hold.
    const fewer = await reserve('GYG1', { bookingItems: [{ category: 'ADULT', count: 2 }] });
    expect(fewer.data.reservationReference).not.toBe(data.reservationReference);
    later(61);
    expect((await vacancies()).data.availabilities[0].vacancies).toBe(6);
  });

  it('becomes a confirmed booking with the customer, the level and what they paid', async () => {
    const { data } = await reserve();
    const booked = await book(data.reservationReference);
    expect(booked.data.tickets).toEqual([
      { category: 'COLLECTIVE', ticketCode: data.reservationReference, ticketCodeType: 'QR_CODE' },
    ]);
    // They try again after a slow answer: the same booking, not a second one.
    expect(await book(data.reservationReference)).toEqual(booked);
    const { items, total } = (await admin('/bookings')).body;
    expect(total).toBe(1);
    expect(items[0]).toMatchObject({
      ...{ customerName: 'Anna Keller', customerPhone: '+491512345678', source: 'getyourguide', status: 'confirmed' },
      ...{ partySize: 3, totalMinor: 26250, externalReference: 'GYG1', pickup: 'A hotel in Giza', notes: '' },
      channel: { adults: 2, children: 1, level: { id: 'comfort' }, guideLanguage: 'de', commissionPercent: 30 },
    });
  });

  it('refuses a booking whose hold ran out or that belongs to another sale', async () => {
    const { data } = await reserve();
    expect(await book(data.reservationReference, { gygBookingReference: 'GYG9' })).toMatchObject({
      errorCode: 'INVALID_RESERVATION',
    });
    later(61);
    expect(await book(data.reservationReference)).toMatchObject({ errorCode: 'INVALID_RESERVATION' });
  });

  it('cancels, says so when it was cancelled before, and lets a paid sale be changed on its own day', async () => {
    const { data } = await reserve();
    await book(data.reservationReference);
    const changed = await reserve('GYG1', { bookingItems: [{ category: 'ADULT', count: 4 }] });
    expect(changed.data.reservationReference).toBeTruthy();
    const old = { bookingReference: data.reservationReference, gygBookingReference: 'GYG1', productId: PRODUCT };
    expect(await gyg('cancel-booking/', old)).toEqual({ data: {} });
    expect(await gyg('cancel-booking/', old)).toMatchObject({ errorCode: 'BOOKING_ALREADY_CANCELED' });
    expect(await gyg('cancel-booking/', { ...old, bookingReference: 'S-NOBODY' })).toMatchObject({
      errorCode: 'INVALID_BOOKING',
    });
    const mine = { gygBookingReference: 'GYG1', reservationReference: changed.data.reservationReference };
    expect(await gyg('cancel-reservation/', mine)).toEqual({ data: {} });
    expect((await vacancies()).data.availabilities[0].vacancies).toBe(6);
  });

  it('says what is wrong with a party it cannot take', async () => {
    const tooMany = await reserve('GYG1', { bookingItems: [{ category: 'ADULT', count: 7 }] });
    expect(tooMany).toMatchObject({
      errorCode: 'INVALID_PARTICIPANTS_CONFIGURATION',
      participantsConfiguration: { min: 1, max: 6 },
    });
    const senior = await reserve('GYG1', { bookingItems: [{ category: 'SENIOR', count: 1 }] });
    expect(senior).toMatchObject({ errorCode: 'INVALID_TICKET_CATEGORY' });
  });

  it('writes every call down without the customer in it', async () => {
    const { data } = await reserve();
    await book(data.reservationReference);
    const { items } = (await admin('/channels/log')).body;
    expect(items.map((item: { call: string }) => item.call).sort()).toEqual(['book', 'reserve']);
    expect(JSON.stringify(items)).not.toMatch(/Anna|Keller|example\.com|2345678|Giza/);
    const status = (await admin('/channels')).body.items.find(
      (item: { channel: string }) => item.channel === 'getyourguide',
    );
    expect(status).toMatchObject({ ready: true, missing: [], connected: 1, day: { ok: 2, failed: 0 } });
  });
});

describe('telling GetYourGuide that a day changed', () => {
  const calls: { data: { productId: string; availabilities: { dateTime: string; vacancies: number }[] } }[] = [];
  let answer = 202;
  const http = async (_url: string, init: RequestInit) => {
    calls.push(JSON.parse(String(init.body)));
    return new Response('{}', { status: answer });
  };
  const round = () => channelRound({ ...channelDeps(deps), config: deps.channelsConfig }, http);

  beforeEach(async () => {
    calls.length = 0;
    answer = 202;
    await openTour(app, { schedule: { levels: [] }, listing: { channel: 'getyourguide' } });
  });

  it('sends only the days that changed, whoever changed them, and again when it failed', async () => {
    await round();
    expect(calls).toHaveLength(1);
    await round();
    expect(calls).toHaveLength(1);
    await request(app)
      .post('/api/admin/bookings')
      .set(auth)
      .send({
        ...{ customerName: 'Sara', itemKind: 'tour', itemRef: TOUR.ref, itemTitle: 'Pyramids', date: '2027-01-10' },
        ...{ partySize: 2, source: 'whatsapp', status: 'confirmed' },
      })
      .expect(201);
    answer = 500;
    await round();
    answer = 202;
    await round();
    await round();
    expect(calls).toHaveLength(3);
    expect(calls[2]?.data).toEqual({
      productId: TOUR.ref,
      availabilities: [{ dateTime: START, vacancies: 0 }],
    });
  });
});

describe('any booking system over OCTO', () => {
  const octo = (
    method: 'get' | 'post',
    path: string,
    { body, key = VIATOR_KEY }: { body?: object; key?: string } = {},
  ) => {
    const call = request(app)[method](`/api/channels/octo${path}`).set('Authorization', `Bearer ${key}`);
    return body ? call.send(body) : call;
  };
  const RESERVE = {
    ...{
      uuid: '7df49d62-57ce-4a50-8568-00e8d4d1aeaf',
      productId: TOUR.ref,
      optionId: 'comfort',
      availabilityId: START,
    },
    unitItems: [{ unitId: 'adult' }, { unitId: 'adult' }, { unitId: 'child' }],
  };
  const ONE = `/bookings/${RESERVE.uuid}`;

  beforeEach(async () => {
    await openTour(app, { listing: { channel: 'viator' } });
  });

  it('opens only the tours connected to the platform the key belongs to', async () => {
    await octo('get', '/products', { key: 'a-key-nobody-was-ever-given-000' }).expect(401);
    expect((await octo('get', '/products', { key: EXPEDIA_KEY }).expect(200)).body).toEqual([]);
    const [tour] = (await octo('get', '/products').expect(200)).body;
    expect(tour).toMatchObject({ id: TOUR.ref, timeZone: 'Africa/Cairo', availabilityType: 'START_TIME' });
    expect(tour.options.map((item: { id: string; default: boolean }) => [item.id, item.default])).toEqual([
      ['essential', false],
      ['comfort', true],
    ]);
  });

  it('prices the party asked about', async () => {
    const body = {
      ...{ productId: TOUR.ref, optionId: 'comfort', localDateStart: '2027-01-10', localDateEnd: '2027-01-11' },
      units: [
        { id: 'adult', quantity: 2 },
        { id: 'child', quantity: 1 },
      ],
    };
    const [day] = (await octo('post', '/availability', { body }).expect(200)).body;
    expect(day).toMatchObject({
      id: START,
      available: true,
      vacancies: 6,
      pricing: { retail: 26250, currency: 'USD' },
    });
    expect((await octo('post', '/availability/calendar', { body }).expect(200)).body).toHaveLength(2);
  });

  it('holds, confirms once however often it is asked, and cancels', async () => {
    expect((await octo('post', '/bookings', { body: RESERVE }).expect(200)).body).toMatchObject({ status: 'ON_HOLD' });
    const contact = { contact: { fullName: 'John Smith', emailAddress: 'john@example.com' } };
    const done = (await octo('post', `${ONE}/confirm`, { body: contact }).expect(200)).body;
    expect(done).toMatchObject({
      status: 'CONFIRMED',
      contact: { fullName: 'John Smith' },
      pricing: { retail: 26250 },
    });
    expect((await octo('post', '/bookings', { body: RESERVE }).expect(200)).body).toMatchObject({
      id: done.id,
      status: 'CONFIRMED',
    });
    expect((await admin('/bookings')).body.total).toBe(1);
    // Another platform's key does not open this booking.
    await octo('get', ONE, { key: EXPEDIA_KEY }).expect(400);
    expect((await octo('post', `${ONE}/cancel`, { body: {} }).expect(200)).body.status).toBe('CANCELLED');
    expect((await octo('post', `${ONE}/cancel`, { body: {} }).expect(200)).body.status).toBe('CANCELLED');
  });

  it('gives the last place of a day to one of two platforms asking at once', async () => {
    const other = { itemRef: TOUR.ref, title: 'Pyramids', status: 'live', connected: true, channel: 'getyourguide' };
    await request(app).post('/api/admin/integrations/listings').set(auth).send(other).expect(201);
    const [one, two] = await Promise.all([octo('post', '/bookings', { body: RESERVE }), reserve()]);
    const won = [one.status === 200, 'data' in two];
    expect(won.filter(Boolean)).toHaveLength(1);
  });
});

describe('a platform that is not connected', () => {
  it('gives the team the days to close there, and to open again after a cancellation', async () => {
    const listingId = await openTour(app, { listing: { channel: 'viator', connected: false } });
    const tasks = async () => (await admin('/channels/by-hand')).body.items;
    expect(await tasks()).toEqual([]);
    const booking = await deps.bookings.create(
      {
        ...{ customerName: 'Sara', itemKind: 'tour', itemRef: TOUR.ref, itemTitle: 'Pyramids', date: '2027-01-10' },
        ...{ partySize: 2, source: 'whatsapp', status: 'confirmed', notes: '' },
      },
      'S-AAAAAA',
    );
    const task = { listingId, date: '2027-01-10' };
    expect(await tasks()).toMatchObject([{ ...task, action: 'close' }]);
    const done = (action: string) =>
      request(app)
        .post('/api/admin/channels/by-hand/done')
        .set(auth)
        .send({ ...task, action })
        .expect(204);
    await done('close');
    expect(await tasks()).toEqual([]);
    await deps.bookings.settle(booking.id, { status: 'cancelled' });
    expect(await tasks()).toMatchObject([{ ...task, action: 'open' }]);
    await done('open');
    expect(await tasks()).toEqual([]);
  });
});
