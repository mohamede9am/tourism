import pino from 'pino';
import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { testDeps, TOKEN } from './deps';
import { buildApp } from '../src/app';
import { may, RULES } from '../src/modules/accounts';

const KEY = { Authorization: `Bearer ${TOKEN}` };
const PASSWORD = 'river-lamp-orchid-42';
const OTHER = 'copper-window-field-77';

let time: Date;
let app: ReturnType<typeof buildApp>;
beforeEach(() => {
  time = new Date('2027-01-01T08:00:00Z');
  app = buildApp(testDeps({ now: () => time, logger: pino({ level: 'silent' }) }));
});
const later = (minutes: number) => (time = new Date(time.getTime() + minutes * 60_000));
const as = (token: string) => ({ Authorization: `Bearer ${token}` });
const post = (path: string, body: object, token = '') => request(app).post(path).set(as(token)).send(body);

const owner = async (): Promise<string> => {
  const body = { key: TOKEN, email: 'Owner@Site.test', name: 'The Owner', password: PASSWORD };
  return (await post('/api/auth/setup', body).expect(201)).body.token as string;
};
const member = async (ownerToken: string, role: string, email = `${role}@site.test`) => {
  const made = await post('/api/admin/users', { email, name: `A ${role}`, role }, ownerToken).expect(201);
  const joined = await post('/api/auth/join', { secret: made.body.secret, password: OTHER }).expect(200);
  return { id: made.body.user.id as string, token: joined.body.token as string, secret: made.body.secret as string };
};

describe('signing in', () => {
  it('makes the first owner with the server’s key only, and never shows a hash', async () => {
    const body = { key: 'x'.repeat(40), email: 'a@b.test', name: 'Someone', password: PASSWORD };
    await post('/api/auth/setup', body).expect(401);
    const token = await owner();
    const { body: me } = await request(app).get('/api/auth/me').set(as(token)).expect(200);
    expect(me).toMatchObject({ email: 'owner@site.test', role: 'owner', status: 'active' });
    expect(JSON.stringify(me)).not.toMatch(/scrypt|passwordHash|fingerprint/);
  });

  it('refuses short and easy passwords', async () => {
    for (const password of ['short', 'password12345', 'aaaaaaaaaaaaaa', 'cairo20272027'])
      await post('/api/auth/setup', { key: TOKEN, email: 'a@b.test', name: 'Someone', password }).expect(400);
  });

  it('answers a wrong password and an unknown email alike, then makes a guesser wait', async () => {
    await owner();
    const wrong = await post('/api/auth/login', { email: 'owner@site.test', password: 'nope' }).expect(401);
    const unknown = await post('/api/auth/login', { email: 'nobody@site.test', password: 'nope' }).expect(401);
    expect(wrong.body).toEqual(unknown.body);
    for (let n = 0; n < 7; n += 1) await post('/api/auth/login', { email: 'owner@site.test', password: 'nope' });
    await post('/api/auth/login', { email: 'owner@site.test', password: PASSWORD }).expect(429);
    later(16);
    await post('/api/auth/login', { email: 'OWNER@site.test ', password: PASSWORD }).expect(200);
  });

  it('ends a session after twelve hours, on signing out, and everywhere else on a new password', async () => {
    const first = await owner();
    const login = () => post('/api/auth/login', { email: 'owner@site.test', password: PASSWORD });
    const second = (await login().expect(200)).body.token as string;
    await post('/api/auth/password', { current: 'nope', next: OTHER }, second).expect(400);
    await post('/api/auth/password', { current: PASSWORD, next: OTHER }, second).expect(204);
    await request(app).get('/api/auth/me').set(as(first)).expect(401);
    await request(app).get('/api/auth/me').set(as(second)).expect(200);
    await post('/api/auth/logout', {}, second).expect(204);
    await request(app).get('/api/admin/notes').set(as(second)).expect(401);
    const third = (await post('/api/auth/login', { email: 'owner@site.test', password: OTHER }).expect(200)).body.token;
    later(12 * 60 + 1);
    await request(app).get('/api/admin/notes').set(as(third)).expect(401);
  });
});

describe('the team', () => {
  it('lets one link set one password, for three days', async () => {
    const boss = await owner();
    const { secret, id } = await member(boss, 'editor');
    await post('/api/auth/join', { secret, password: PASSWORD }).expect(410);
    const link = await post(`/api/admin/users/${id}/link`, {}, boss).expect(200);
    // The old password works until the new link is used.
    await post('/api/auth/login', { email: 'editor@site.test', password: OTHER }).expect(200);
    later(72 * 60 + 1);
    await post('/api/auth/join', { secret: link.body.secret, password: PASSWORD }).expect(410);
    await post('/api/admin/users', { email: 'editor@site.test', name: 'Twin', role: 'sales' }, TOKEN).expect(409);
  });

  it('closes an account at once, and always keeps an owner', async () => {
    const boss = await owner();
    const { id, token } = await member(boss, 'sales');
    const patch = (who: string, body: object, by = boss) =>
      request(app).patch(`/api/admin/users/${who}`).set(as(by)).send(body);
    await patch(id, { status: 'disabled' }).expect(200);
    await request(app).get('/api/admin/leads').set(as(token)).expect(401);
    await post('/api/auth/login', { email: 'sales@site.test', password: OTHER }).expect(401);
    await post(`/api/admin/users/${id}/link`, {}, boss).expect(409);
    const { body: me } = await request(app).get('/api/auth/me').set(as(boss));
    expect((await patch(me.id, { role: 'sales' }).expect(409)).body.error.code).toBe('own_account');
    expect((await patch(me.id, { status: 'disabled' }, TOKEN).expect(409)).body.error.code).toBe('last_owner');
  });
});

describe('what each role may do', () => {
  it('keeps every role to its own work', async () => {
    const boss = await owner();
    const editor = (await member(boss, 'editor')).token;
    const sales = (await member(boss, 'sales')).token;
    const get = (path: string, token: string) => request(app).get(`/api/admin/${path}`).set(as(token));
    for (const path of [
      'content/articles',
      'media',
      'catalog/tours',
      'packages',
      'notes',
      'measure?from=2027-01-01&to=2027-01-01',
    ])
      await get(path, editor).expect(200);
    for (const path of [
      'leads',
      'bookings',
      'payments',
      'users',
      'audit',
      'settings',
      'seo/google/start',
      'availability',
      'partner/rates',
    ])
      await get(path, editor).expect(403);
    for (const path of ['leads', 'bookings', 'payments', 'availability', 'catalog/tours', 'notes'])
      await get(path, sales).expect(200);
    for (const path of ['content/articles', 'media', 'users', 'audit', 'settings', 'redirects', 'partner/rates'])
      await get(path, sales).expect(403);
    await post('/api/admin/catalog/tours', {}, sales).expect(403);
    await post('/api/admin/users', { email: 'x@y.test', name: 'Me too', role: 'owner' }, editor).expect(403);
    for (const path of ['users', 'audit', 'settings', 'leads', 'content/articles']) await get(path, boss).expect(200);
    await request(app).get('/api/admin/notes').expect(401);
    await request(app).get('/api/admin/leads').set(KEY).expect(200);
  });

  it('cannot be led round by how an address is written', async () => {
    const boss = await owner();
    const editor = (await member(boss, 'editor')).token;
    for (const path of [
      '/api/admin//users',
      '/api/admin/USERS',
      '/api/admin/users/',
      '/api/admin/notes/../users',
      '/api/admin/%75sers',
      '/api/admin/seo/Google/start',
      '/api/admin//seo//google/start',
    ]) {
      const res = await request(app).get(path).set(as(editor));
      expect([403, 404]).toContain(res.status);
    }
  });

  it('starts a new area closed to everyone but the owner', () => {
    expect(may('editor', 'read', 'something-new')).toBe(false);
    expect(may('owner', 'write', 'something-new')).toBe(true);
    expect(may('sales', 'read', 'notesque')).toBe(false);
    expect(new Set(RULES.map(({ area }) => area)).size).toBe(RULES.length);
  });
});

describe('the log of changes', () => {
  const log = async (token: string) =>
    (await request(app).get('/api/admin/audit').set(as(token)).expect(200)).body.items;

  it('names who changed what, and holds no values', async () => {
    const boss = await owner();
    const sales = (await member(boss, 'sales')).token;
    const booking = {
      customerName: 'Sara Ahmed',
      customerPhone: '+966500000000',
      itemKind: 'tour',
      itemRef: 'pyramids-gem',
      itemTitle: 'Pyramids',
      date: '2027-01-10',
      partySize: 2,
      source: 'whatsapp',
    };
    const made = await post('/api/admin/bookings', booking, sales).expect(201);
    await request(app).get('/api/admin/bookings').set(as(sales)).expect(200);
    await post('/api/admin/bookings', { ...booking, partySize: -1 }, sales).expect(400);
    const items = await log(boss);
    expect(items[0]).toMatchObject({
      actorName: 'A sales',
      area: 'bookings',
      action: 'create',
      target: made.body.reference,
    });
    expect(items[0].fields).toContain('customerPhone');
    expect(JSON.stringify(items)).not.toMatch(/Sara|966500|river-lamp|copper-window/);
    expect(items.map((item: { area: string }) => item.area)).toEqual(['bookings', 'users', 'users']);
    expect(items[2].target).toBe('setup owner@site.test');
  });
});
