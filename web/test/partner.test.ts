import { describe, expect, it } from 'vitest';
import { partnerAr } from '../lib/dashboard/partner/i18n';
import { statementCsv } from '../lib/dashboard/partner/statement';
import { marginFor, profitBy, ratesToday } from '../lib/dashboard/partner/profit';
import type { MonthAccount, PartnerRate } from '../lib/dashboard/partner/types';
import { refOf, sellables } from '../lib/dashboard/sellable';
import type { CatalogTour, TourSchedule } from '../lib/dashboard/types';

const account: MonthAccount = {
  month: '2027-01',
  payouts: [],
  totals: { netMinor: 22000, paidMinor: 5000, dueMinor: 17000, leftMinor: 8000, incomplete: 0 },
  trips: [
    {
      bookingId: 'b',
      reference: 'S-7KQ2MD',
      date: '2027-01-10',
      itemRef: 'giza',
      itemTitle: 'Giza day',
      partySize: 2,
      status: 'confirmed',
      source: 'whatsapp',
      level: null,
      soldMinor: 30000,
      netMinor: 22000,
      commissionMinor: 0,
      byHand: false,
      note: '',
    },
  ],
};

describe('the file for the partner', () => {
  it('says what they are owed, and never what the customer paid or what is left for us', () => {
    const { columns, net, paid, due } = partnerAr.partner;
    const csv = statementCsv(account, { columns, total: net, paid, due });
    expect(csv).toContain('"Giza day","2","220.00"');
    expect(csv).toContain('"الباقي عليك","","170.00"');
    expect(csv).not.toMatch(/300\.00|80\.00/);
  });
});

describe('a booking typed by hand', () => {
  const tour = { ref: 'giza', texts: { en: { title: 'Giza day' }, ar: { title: 'يوم الجيزة' } } };
  const items = sellables([tour as unknown as CatalogTour], [], 'ar');
  it('is tied to the tour it names in either language, so its prices are found', () => {
    expect(items[0]?.title).toBe('يوم الجيزة');
    expect(refOf(items, 'tour', ' giza DAY ')).toBe('giza');
    expect(refOf(items, 'tour', 'يوم الجيزة')).toBe('giza');
    expect(refOf(items, 'package', 'Giza day')).toBe('giza-day');
    expect(refOf(items, 'tour', 'Fayoum by night')).toBe('fayoum-by-night');
  });
});

describe('where the profit came from', () => {
  const [trip] = account.trips;
  const base = trip as (typeof account.trips)[number];
  const words = { locale: 'en', noLevel: 'No level', sources: { whatsapp: 'WhatsApp', viator: 'Viator' } } as never;
  const comfort = { id: 'comfort', en: 'Comfort', ar: 'المريح' };

  it('adds trips up by source, takes the platform share off, and leaves out what is not known', () => {
    const viator = { ...base, source: 'viator', commissionMinor: 6000, level: comfort } as const;
    const unknown = { ...base, netMinor: null };
    const cancelled = { ...base, status: 'cancelled', soldMinor: 0 } as const;
    const rows = profitBy([base, base, viator, unknown, cancelled], 'source', words);
    expect(rows.map(({ label, trips, leftMinor }) => [label, trips, leftMinor])).toEqual([
      ['WhatsApp', 2, 16000],
      ['Viator', 1, 2000],
    ]);
    expect(profitBy([viator], 'level', words)[0]).toMatchObject({ label: 'Comfort', guests: 2 });
  });

  it('works out what a price leaves before anyone books, and says when the partner gave none', () => {
    const levels = [
      { id: 'essential', addPerPersonMinor: 0 },
      { id: 'comfort', addPerPersonMinor: 3000 },
    ];
    const schedule = { priceTiers: [{ upTo: 2, perPersonMinor: 14500 }], levels } as unknown as TourSchedule;
    const addOns = [{ kind: 'level', id: 'comfort', netMinor: 1000, per: 'person' }];
    const rate = { tiers: [{ upTo: 2, perPersonMinor: 9000 }], addOns } as unknown as PartnerRate;
    expect(marginFor({ schedule, rate, level: 'comfort' }, 2)).toEqual({ soldMinor: 35000, netMinor: 20000 });
    expect(marginFor({ schedule, rate, level: 'essential' }, 2)?.netMinor).toBeNull();
    expect(marginFor({ schedule, rate, level: 'comfort' }, 4)?.netMinor).toBeNull();
  });

  it('uses the price that has started, not one agreed for later', () => {
    const rate = (startsOn: string) => ({ itemRef: 'giza', startsOn }) as PartnerRate;
    const found = ratesToday([rate('2027-01-01'), rate('2027-03-01'), rate('2026-06-01')], '2027-02-01');
    expect(found.map(({ startsOn }) => startsOn)).toEqual(['2027-01-01']);
  });
});
