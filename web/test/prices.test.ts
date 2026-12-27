import { describe, expect, it } from 'vitest';
import { pricePerPerson } from '../lib/booking/party-price';
import { priceListOf } from '../lib/booking/price-list';
import { sellingPrices } from '../lib/content/seed/prices';
import { tours } from '../lib/content/seed/tours';

const lists = Object.entries(sellingPrices);

describe('the selling prices', () => {
  it('cover every tour of the site and nothing else', () => {
    expect(lists.map(([id]) => id).sort()).toEqual(tours.map(({ id }) => id).sort());
  });

  it('fall for each person as the party grows, and never make a larger party cheaper in all', () => {
    for (const [, prices] of lists) {
      const totals = Array.from({ length: prices.maxPartySize }, (_, at) => pricePerPerson(prices, at + 1) ?? 0);
      totals.forEach((each, at) => {
        const before = totals[at - 1];
        if (before === undefined) return;
        expect(each).toBeLessThanOrEqual(before);
        expect(each * (at + 1)).toBeGreaterThan(before * at);
      });
    }
  });

  it('climb by level from the list itself, and say what each level has in every language', () => {
    for (const [, { levels }] of lists) {
      expect(levels[0]?.addPerPersonMinor).toBe(0);
      expect(levels.filter(({ suggested }) => suggested)).toHaveLength(1);
      levels.forEach((level, at) => {
        expect(level.addPerPersonMinor).toBeGreaterThanOrEqual(levels[at - 1]?.addPerPersonMinor ?? 0);
        expect(level.includesAr).toHaveLength(level.includesEn.length);
        expect(level.includesDe).toHaveLength(level.includesEn.length);
      });
    }
  });

  it('are shown before online booking opens, in the words of the page', () => {
    const english = priceListOf('en', 'pyramids-gem');
    expect(english).toMatchObject({ online: false, fromMinor: 10900 });
    expect(english?.levels?.[1]?.en).toBe('Comfort');
    expect(priceListOf('de', 'pyramids-gem')?.levels?.[1]?.en).toBe('Komfort');
    expect(priceListOf('en', 'no-such-tour')).toBeUndefined();
  });
});
