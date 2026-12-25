import { describe, expect, it } from 'vitest';
import { partnerAr } from '../lib/dashboard/partner/i18n';
import { statementCsv } from '../lib/dashboard/partner/statement';
import type { MonthAccount } from '../lib/dashboard/partner/types';
import { refOf, sellables } from '../lib/dashboard/sellable';
import type { CatalogTour } from '../lib/dashboard/types';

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
      soldMinor: 30000,
      netMinor: 22000,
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
