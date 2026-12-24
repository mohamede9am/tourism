import mongoose from 'mongoose';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app';
import { buildIndexes } from '../src/db/mongo';
import { testDeps, testStores, TOKEN } from './deps';

const auth = { Authorization: `Bearer ${TOKEN}` };

/** What only a real database can show. The rest of the suite runs on it too when `TEST_MONGO_URL` is set. */
describe.runIf(process.env.TEST_MONGO_URL)('on a real MongoDB', () => {
  it('builds every index it declares, and building again changes nothing', async () => {
    await buildIndexes();
    for (const name of mongoose.modelNames()) {
      const model = mongoose.model(name);
      const built = (await model.collection.indexes()).map((index) => index.name).filter((index) => index !== '_id_');
      const declared = model.schema.indexes().map(([, options]) => options.name);
      expect([name, built.sort()]).toEqual([name, declared.sort()]);
    }
  });

  it('keeps what one server wrote for the next one', async () => {
    const first = buildApp(testDeps());
    const note = { title: 'Ask the partner about Alexandria', body: 'Prices for four', category: 'general' };
    const made = await request(first).post('/api/admin/notes').set(auth).send(note).expect(201);
    const second = buildApp(testDeps());
    const read = await request(second).get('/api/admin/notes').set(auth).expect(200);
    expect(read.body.items).toEqual([made.body]);
  });

  it('shows every record once across pages, even when all share a date', async () => {
    const { bookings } = testStores();
    const booking = {
      customerName: 'Guest',
      itemKind: 'tour',
      itemRef: 'giza',
      itemTitle: 'Giza',
      date: '2027-02-01',
      partySize: 2,
      source: 'whatsapp',
      status: 'confirmed',
      notes: '',
    } as const;
    await Promise.all(Array.from({ length: 60 }, (_, n) => bookings.create(booking, `R-${n}`)));
    const pages = await Promise.all([1, 2, 3, 4, 5, 6].map((page) => bookings.list({}, { page, limit: 10 })));
    expect(new Set(pages.flatMap(({ items }) => items.map(({ reference }) => reference))).size).toBe(60);
  });

  it('answers the lists people wait for from an index, not by reading a whole collection', async () => {
    const plan = async (name: string, where: object, sort: Record<string, 1 | -1>) =>
      JSON.stringify(await mongoose.model(name).find(where).sort(sort).limit(20).explain('queryPlanner'));
    const newest = { createdAt: -1, _id: -1 } as const;
    const plans = await Promise.all([
      plan('Booking', { status: 'confirmed' }, { date: -1, _id: -1 }),
      plan('Booking', { itemRef: 'giza', date: { $lte: '2027-02-01' }, lastDay: { $gte: '2027-02-01' } }, {}),
      plan('Lead', { status: 'new' }, newest),
      plan('Payment', {}, newest),
      plan('AuditEntry', {}, { at: -1, _id: -1 }),
      plan('Article', { slugKeys: 'en:cairo-citadel' }, {}),
    ]);
    for (const text of plans) expect(text).not.toMatch(/"COLLSCAN"|"stage":"SORT"/);
  });
});
