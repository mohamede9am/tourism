import { describe, expect, it } from 'vitest';
import { pricePerPerson } from '../lib/booking/party-price';
import { counted, wordsAt } from '../lib/count';

const halfway = (text: string): string | null => {
  const number = counted(text);
  return number && wordsAt(number, 0.5);
};

describe('a number that runs up to its value', () => {
  it('keeps its words, its decimals and its thousands', () => {
    expect(halfway('73.5 م')).toBe('36.8 م');
    expect(halfway('About 200')).toBe('About 100');
    expect(halfway('20,000')).toBe('10,000');
    for (const text of ['0.0 mm', '1,300', 'نحو 500 ميل', '2,000+', '54 cm']) {
      const number = counted(text);
      expect(number && wordsAt(number, 1)).toBe(text);
    }
  });

  it('leaves alone a year, a range, a word and a decimal comma', () => {
    for (const text of ['1997', '641', '1356–1363', '26 or 27', 'Hundreds', '73,5 m']) {
      expect(counted(text)).toBeNull();
    }
  });
});

describe('the price by size of party', () => {
  const tour = {
    priceTiers: [
      { upTo: 1, perPersonMinor: 19000 },
      { upTo: 3, perPersonMinor: 14500 },
    ],
  };
  it('takes the step that covers the party, the last one for a larger party, and adds the level', () => {
    const comfort = {
      ...{ id: 'comfort', en: 'Comfort', ar: '', includesEn: [], includesAr: [] },
      ...{ addPerPersonMinor: 3000, suggested: true },
    };
    expect(pricePerPerson(tour, 1)).toBe(19000);
    expect(pricePerPerson(tour, 5)).toBe(14500);
    expect(pricePerPerson(tour, 2, comfort)).toBe(17500);
    expect(pricePerPerson({ priceTiers: [] }, 2)).toBeNull();
  });
});
