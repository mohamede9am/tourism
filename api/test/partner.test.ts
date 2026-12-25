import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { buildApp } from '../src/app';
import type { Booking } from '../src/modules/bookings';
import { netFor } from '../src/modules/partner/partner.rules';
import { testDeps, TOKEN } from './deps';

const auth = { Authorization: `Bearer ${TOKEN}` };

let app: ReturnType<typeof buildApp>;
beforeEach(() => {
  app = buildApp(testDeps());
});

const admin = (method: 'get' | 'post' | 'put' | 'delete', path: string, body?: object) => {
  const call = request(app)[method](`/api/admin${path}`).set(auth);
  return body ? call.send(body) : call;
};

const RATE = {
  itemRef: 'pyramids-gem',
  itemTitle: 'Pyramids and Grand Egyptian Museum',
  startsOn: '2027-01-01',
  tiers: [
    { upTo: 1, perPersonMinor: 16000 },
    { upTo: 3, perPersonMinor: 11000 },
  ],
};

const book = async (change: object = {}): Promise<Booking> => {
  const body = {
    customerName: 'Sara Ahmed',
    itemKind: 'tour',
    itemRef: RATE.itemRef,
    itemTitle: RATE.itemTitle,
    date: '2027-01-10',
    partySize: 2,
    source: 'whatsapp',
    status: 'confirmed',
    totalMinor: 30000,
    ...change,
  };
  return (await admin('post', '/bookings', body).expect(201)).body;
};

const month = async (name = '2027-01') => (await admin('get', `/partner/months/${name}`).expect(200)).body;

describe('what the partner is owed', () => {
  beforeEach(async () => {
    await admin('put', '/partner/rates', RATE).expect(200);
  });

  it('is the price for a party that size, less what was paid', async () => {
    await book();
    await admin('post', '/partner/payouts', { forMonth: '2027-01', paidOn: '2027-01-20', amountMinor: 5000 }).expect(
      201,
    );
    const account = await month();
    expect(account.trips[0]).toMatchObject({ soldMinor: 30000, netMinor: 22000, byHand: false });
    expect(account.totals).toEqual({
      netMinor: 22000,
      paidMinor: 5000,
      dueMinor: 17000,
      leftMinor: 8000,
      incomplete: 0,
    });
    expect((await month('2027-02')).trips).toEqual([]);
  });

  it('counts only trips that go out', async () => {
    await book({ status: 'pending' });
    const gone = await book({ status: 'cancelled' });
    expect((await month()).trips).toEqual([]);
    // The partner still charged for the car that was sent.
    await admin('put', `/partner/costs/${gone.id}`, { netMinor: 3000, note: 'Late cancellation' }).expect(204);
    const account = await month();
    expect(account.trips[0]).toMatchObject({ soldMinor: 0, netMinor: 3000, note: 'Late cancellation' });
    expect(account.totals.leftMinor).toBe(-3000);
  });

  it('says when a number is missing instead of counting it as nothing', async () => {
    await book({ itemRef: 'alexandria' });
    await book({ partySize: 9 });
    await book({ totalMinor: undefined });
    const { trips, totals } = await month();
    expect(trips.map(({ netMinor }: { netMinor: number | null }) => netMinor)).toEqual([null, null, 22000]);
    expect(totals).toMatchObject({ incomplete: 3, leftMinor: 0, netMinor: 22000 });
  });

  it('keeps the old price for trips before a new one starts', async () => {
    await admin('put', '/partner/rates', {
      ...RATE,
      startsOn: '2027-01-15',
      tiers: [{ upTo: 8, perPersonMinor: 12500 }],
    }).expect(200);
    await book();
    await book({ date: '2027-01-15' });
    expect((await month()).trips.map((trip: { netMinor: number }) => trip.netMinor)).toEqual([22000, 25000]);
  });

  it('lets a trip have its own cost, and go back to the list', async () => {
    const { id } = await book();
    await admin('put', `/partner/costs/${id}`, { netMinor: 20000, note: 'Discount' }).expect(204);
    expect((await month()).trips[0]).toMatchObject({ netMinor: 20000, byHand: true });
    await admin('delete', `/partner/costs/${id}`).expect(204);
    expect((await month()).trips[0]).toMatchObject({ netMinor: 22000, byHand: false });
    await admin('put', '/partner/costs/nothing', { netMinor: 1 }).expect(404);
  });

  it('crosses out a wrong payment and keeps it in sight', async () => {
    const payout = { forMonth: '2027-01', paidOn: '2027-01-20', amountMinor: 9900 };
    const { body } = await admin('post', '/partner/payouts', payout).expect(201);
    await admin('post', `/partner/payouts/${body.id}/void`).expect(200);
    const account = await month();
    expect(account.totals.paidMinor).toBe(0);
    expect(account.payouts[0].voidedAt).toBeTruthy();
  });

  it('corrects a price saved again for the same day, and refuses a list that is out of order', async () => {
    await admin('put', '/partner/rates', { ...RATE, tiers: [{ upTo: 8, perPersonMinor: 9000 }] }).expect(200);
    const { items } = (await admin('get', '/partner/rates').expect(200)).body;
    expect(items).toHaveLength(1);
    await admin('put', '/partner/rates', { ...RATE, tiers: [...RATE.tiers].reverse() }).expect(400);
    await admin('delete', `/partner/rates/${items[0].id}`).expect(204);
    await admin('get', '/partner/months/2027-13').expect(400);
  });

  it('charges a child the share the partner agreed to', () => {
    const rate = { ...RATE, id: 'r', childPercent: 50, addOns: [] };
    const online = { children: 1 } as Booking['online'];
    const trip = { itemRef: RATE.itemRef, date: '2027-01-10', partySize: 3 };
    expect(netFor([rate], online ? { ...trip, online } : trip)).toBe(27500);
  });

  it('adds what the partner charges for the level and the extras, and says when one was never entered', () => {
    const addOns = [
      { kind: 'level', id: 'comfort', netMinor: 1500, per: 'person' },
      { kind: 'extra', id: 'photographer', netMinor: 6000, per: 'party' },
    ] as const;
    const rate = { ...RATE, id: 'r', childPercent: 100, addOns: [...addOns] };
    const sold = (level: string, extras: string[]) =>
      netFor([rate], {
        ...{ itemRef: RATE.itemRef, date: '2027-01-10', partySize: 2 },
        online: { children: 0, level: { id: level }, extras: extras.map((id) => ({ id })) } as unknown as NonNullable<
          Booking['online']
        >,
      });
    expect(sold('comfort', ['photographer'])).toBe(22000 + 3000 + 6000);
    expect(sold('everything', [])).toBeNull();
    expect(sold('comfort', ['airport'])).toBeNull();
  });
});

describe('what a platform keeps', () => {
  it('comes off what is left, and is asked for when nobody entered it', async () => {
    await admin('put', '/partner/rates', RATE).expect(200);
    await book({ source: 'viator' });
    expect((await month()).totals).toMatchObject({ leftMinor: 0, incomplete: 1 });
    const listing = { channel: 'viator', itemRef: RATE.itemRef, title: RATE.itemTitle, commissionPercent: 20 };
    await admin('post', '/integrations/listings', listing).expect(201);
    const account = await month();
    expect(account.trips[0]).toMatchObject({ source: 'viator', commissionMinor: 6000 });
    expect(account.totals).toMatchObject({ leftMinor: 30000 - 22000 - 6000, incomplete: 0 });
  });
});
