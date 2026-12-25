import { createHmac } from 'node:crypto';
import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { buildApp, type AppDeps } from '../src/app';
import { messagingDeps } from '../src/messaging-app';
import type { BookingInput, OnlineDetails } from '../src/modules/bookings';
import { Templates, messagingStatus, readHenaConfig, sweep } from '../src/modules/messaging';
import { TEMPLATE_TEXTS, blanksOf } from '../src/modules/messaging/templates';
import { testDeps, TOKEN } from './deps';

const auth = { Authorization: `Bearer ${TOKEN}` };
const SECRET = `whsec_${Buffer.from('0123456789abcdef0123456789abcdef').toString('base64')}`;
const HENA_ENV = { HENA_API_KEY: 'hena_live_x', HENA_CHANNEL_ID: 'c1', HENA_WEBHOOK_SECRET: SECRET };

const template = (name: string, language: string, status = 'APPROVED') => ({
  id: `${name}-${language}`,
  name,
  language,
  status,
  parameters: {
    values: Array(blanksOf(TEMPLATE_TEXTS[name as keyof typeof TEMPLATE_TEXTS].en)).fill('body'),
    sendable_by_api: true,
  },
});
const KINDS = Object.keys(TEMPLATE_TEXTS);

/** A pretend Hena: it keeps what it was sent, and answers a repeated key as the real one does. */
const pretendHena = () => {
  const sent = new Map<string, Record<string, unknown>>();
  const state = {
    sent,
    calls: 0,
    failWith: null as { status: number; body: unknown } | null,
    templates: KINDS.flatMap((kind) => [template(kind, 'en_US'), template(kind, 'ar')]),
  };
  const fetch = async (url: string, init: RequestInit): Promise<Response> => {
    const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
    if (url.includes('/templates')) return json({ data: state.templates, next_cursor: null });
    state.calls += 1;
    if (state.failWith) return json(state.failWith.body, state.failWith.status);
    const key = (init.headers as Record<string, string>)['Idempotency-Key'] ?? '';
    if (!sent.has(key)) sent.set(key, JSON.parse(String(init.body)) as Record<string, unknown>);
    return json({ message: { id: `m-${key}`, status: 'queued' }, test: false }, 202);
  };
  return { ...state, state, fetch };
};

const BOOKING: BookingInput = {
  customerName: 'Sara',
  customerPhone: '966500000000',
  whatsapp: true,
  itemKind: 'tour',
  itemRef: 'giza',
  itemTitle: 'Giza pyramids',
  date: '2027-02-10',
  partySize: 2,
  source: 'website',
  status: 'confirmed',
  notes: '',
};
const ONLINE: OnlineDetails = {
  section: 'en',
  adults: 2,
  children: 0,
  holdExpiresAt: '2027-01-01T00:00:00.000Z',
  accessToken: 'secret-token-123',
  paymentStatus: 'paid',
};

/** Cairo is two hours ahead of UTC in February. */
const at = (time: string): Date => new Date(`${time}:00.000Z`);

describe('messages that go by themselves', () => {
  let clock: Date;
  let hena: ReturnType<typeof pretendHena>;
  let deps: AppDeps;
  let app: ReturnType<typeof buildApp>;
  let round: () => Promise<void>;

  beforeEach(() => {
    clock = new Date();
    hena = pretendHena();
    deps = testDeps({
      henaConfig: readHenaConfig(HENA_ENV),
      messagingStatus: messagingStatus(HENA_ENV),
      henaHttp: hena.fetch,
      now: () => clock,
    });
    app = buildApp(deps);
    const parts = messagingDeps(deps);
    if (!parts) throw new Error('not set up');
    const templates = new Templates(parts.hena, () => clock);
    round = () => sweep(parts, templates);
  });

  const turnOn = (kind: string, on = true) =>
    request(app).put(`/api/admin/messaging/switches/${kind}`).set(auth).send({ on }).expect(200);
  const log = async () => (await request(app).get('/api/admin/messaging/log').set(auth).expect(200)).body.items;
  const sentBodies = () => [...hena.sent.values()] as { phone: string; template: { id: string; params: string[] } }[];

  it('offers WhatsApp in the booking form only while such messages go out', async () => {
    const offered = async () => (await request(app).get('/api/public/checkout/providers').expect(200)).body.whatsapp;
    expect(await offered()).toBe(false);
    await turnOn('trip_reminder');
    expect(await offered()).toBe(true);
    await turnOn('trip_reminder', false);
    expect(await offered()).toBe(false);
  });

  it('sends nothing until a message is switched on', async () => {
    await deps.bookings.create(BOOKING, 'S-AAAAAA', { online: ONLINE });
    await round();
    expect(hena.sent.size).toBe(0);
  });

  it('confirms a booking once, in its own language, however many rounds run', async () => {
    await turnOn('booking_confirmed');
    await deps.bookings.create(BOOKING, 'S-AAAAAA', { online: ONLINE });
    await deps.bookings.create({ ...BOOKING, customerName: 'سارة' }, 'S-BBBBBB', {
      online: { ...ONLINE, section: 'ar' },
    });
    clock = new Date(Date.now() + 1000);
    await round();
    await round();
    expect(
      sentBodies()
        .map(({ template: { id } }) => id)
        .sort(),
    ).toEqual(['booking_confirmed-ar', 'booking_confirmed-en_US']);
    const english = sentBodies().find(({ template: { id } }) => id.endsWith('en_US'));
    expect(english?.phone).toBe('+966500000000');
    expect(english?.template.params).toEqual([
      'Sara',
      'Giza pyramids',
      'Wednesday, 10 February 2027',
      'S-AAAAAA',
      'http://localhost:3000/en/booking/S-AAAAAA?t=secret-token-123',
    ]);
    expect((await log()).map((item: { status: string }) => item.status)).toEqual(['accepted', 'accepted']);
  });

  it('never writes to someone who did not agree, or whose booking is a platform’s', async () => {
    await turnOn('booking_confirmed');
    await deps.bookings.create({ ...BOOKING, whatsapp: false }, 'S-AAAAAA', { online: ONLINE });
    await deps.bookings.create({ ...BOOKING, source: 'viator' }, 'S-BBBBBB', { online: ONLINE });
    clock = new Date(Date.now() + 1000);
    await round();
    expect(await log()).toEqual([]);
  });

  it('reminds the evening before, not earlier, and leaves out a trip cancelled since', async () => {
    await turnOn('trip_reminder');
    const kept = await deps.bookings.create(BOOKING, 'S-AAAAAA', { online: ONLINE });
    const dropped = await deps.bookings.create(BOOKING, 'S-BBBBBB', { online: ONLINE });
    clock = at('2027-02-09T15:59');
    await round();
    expect(await log()).toEqual([]);
    hena.state.templates = [];
    clock = at('2027-02-09T16:00');
    await round();
    await deps.bookings.settle(dropped.id, { status: 'cancelled' });
    hena.state.templates = [template('trip_reminder', 'en')];
    clock = at('2027-02-09T16:20');
    await round();
    const states = new Map(
      (await log()).map((item: { bookingId: string; status: string }) => [item.bookingId, item.status]),
    );
    expect(states.get(kept.id)).toBe('accepted');
    expect(states.get(dropped.id)).toBe('skipped');
    expect(sentBodies()[0]?.template.params).toEqual([
      'Sara',
      'Giza pyramids',
      'we will confirm it here',
      'we will confirm it here',
    ]);
  });

  it('asks for a review the day after, and tells of a cancellation only someone who had a confirmation', async () => {
    await turnOn('review_request');
    await turnOn('booking_cancelled');
    await deps.bookings.create({ ...BOOKING, endDate: '2027-02-12' }, 'S-AAAAAA', { online: ONLINE });
    const never = await deps.bookings.create(BOOKING, 'S-CCCCCC', { online: ONLINE });
    await deps.bookings.settle(never.id, { status: 'cancelled' });
    await round();
    expect(await log()).toEqual([]);
    clock = at('2027-02-13T09:30');
    await round();
    expect((await log()).map((item: { kind: string }) => item.kind)).toEqual(['review_request']);
  });

  it('tells of a cancellation when the confirmation had gone out', async () => {
    await turnOn('booking_confirmed');
    await turnOn('booking_cancelled');
    const booking = await deps.bookings.create(BOOKING, 'S-AAAAAA', { online: ONLINE });
    clock = new Date(Date.now() + 1000);
    await round();
    await deps.bookings.settle(booking.id, { status: 'cancelled' });
    await round();
    expect(sentBodies().map(({ template: { id } }) => id)).toEqual([
      'booking_confirmed-en_US',
      'booking_cancelled-en_US',
    ]);
  });

  it('tries again after passing trouble, gives up on a refusal, and lets the team retry', async () => {
    await turnOn('booking_confirmed');
    await deps.bookings.create(BOOKING, 'S-AAAAAA', { online: ONLINE });
    const start = Date.now() + 1000;
    clock = new Date(start);
    hena.state.failWith = { status: 503, body: null };
    await round();
    await round();
    expect(hena.state.calls).toBe(1);
    expect((await log())[0]).toMatchObject({ status: 'waiting', attempts: 1, error: 'http_503' });
    hena.state.failWith = { status: 409, body: { code: 'template_not_approved', retryable: false } };
    clock = new Date(start + 61_000);
    await round();
    expect((await log())[0]).toMatchObject({ status: 'failed', error: 'template_not_approved' });
    hena.state.failWith = null;
    await request(app)
      .post(`/api/admin/messaging/log/${(await log())[0].id}/retry`)
      .set(auth)
      .expect(200);
    await round();
    const [message] = await log();
    expect(message.status).toBe('accepted');
    expect(message.error).toBeUndefined();
  });

  const hook = (body: object, change: { secret?: string; timestamp?: number } = {}) => {
    const raw = JSON.stringify(body);
    const timestamp = change.timestamp ?? Math.floor(clock.getTime() / 1000);
    const key = Buffer.from((change.secret ?? SECRET).slice('whsec_'.length), 'base64');
    const signature = createHmac('sha256', key).update(`evt_1.${timestamp}.${raw}`).digest('base64');
    return request(app)
      .post('/api/webhooks/hena')
      .set({
        'Content-Type': 'application/json',
        'webhook-id': 'evt_1',
        'webhook-timestamp': String(timestamp),
        'webhook-signature': `v1,${signature}`,
      })
      .send(raw);
  };
  const news = (reference: string, status: string) => ({
    type: 'message.status_updated',
    data: { status, client_reference: reference, error_code: null, error_reason: null },
  });

  it('follows a message through Hena’s signed webhooks, forward only', async () => {
    await turnOn('booking_confirmed');
    await deps.bookings.create(BOOKING, 'S-AAAAAA', { online: ONLINE });
    clock = new Date(Date.now() + 1000);
    await round();
    const { id } = (await log())[0];
    await hook(news(id, 'read'), { secret: `whsec_${Buffer.alloc(32, 7).toString('base64')}` }).expect(401);
    await hook(news(id, 'read'), { timestamp: 1 }).expect(401);
    await hook(news(id, 'read')).expect(200);
    await hook(news(id, 'delivered')).expect(200);
    expect((await log())[0].status).toBe('read');
    await hook({ type: 'message.received', data: { text: 'hello' } }).expect(200);
  });

  it('shows how each template stands, and never a key', async () => {
    hena.state.templates = [template('trip_reminder', 'en'), template('review_request', 'ar', 'PENDING')];
    const { body, text } = await request(app).get('/api/admin/messaging').set(auth).expect(200);
    const state = (kind: string, language: string) =>
      body.templates.find(
        (item: { kind: string; language: string }) => item.kind === kind && item.language === language,
      ).state;
    expect([state('trip_reminder', 'en'), state('review_request', 'ar'), state('booking_confirmed', 'en')]).toEqual([
      'ready',
      'not_approved',
      'missing',
    ]);
    expect(body).toMatchObject({ ready: true, mode: 'live', missing: [] });
    expect(text).not.toMatch(/hena_live_x|whsec_/);
  });
});

describe('Hena’s settings', () => {
  it('names what is missing, and refuses an address that is not https', () => {
    expect(messagingStatus({}).missing).toEqual(['HENA_API_KEY', 'HENA_CHANNEL_ID', 'HENA_WEBHOOK_SECRET']);
    expect(readHenaConfig({ ...HENA_ENV, HENA_API_URL: 'http://example.com' })).toBeNull();
    expect(messagingStatus({ ...HENA_ENV, HENA_API_URL: 'http://example.com' }).missing).toEqual(['HENA_API_URL']);
    expect(readHenaConfig(HENA_ENV)?.apiUrl).toBe('https://gethena.com/api/v1');
  });

  it('gives each language the same blanks', () => {
    for (const texts of Object.values(TEMPLATE_TEXTS)) expect(blanksOf(texts.ar)).toBe(blanksOf(texts.en));
  });
});
