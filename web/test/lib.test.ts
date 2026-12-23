import { describe, expect, it } from 'vitest';
import { distanceKm, hasPoint, nearest, roughKm } from '../lib/geo';
import { clampDescription, titleFor } from '../lib/seo';
import { NO_CHOICE, fits, fromQuery, matches, sorted, toQuery } from '../lib/tour-filter';
import { pageReference, whatsappLink } from '../lib/whatsapp';

const giza = { id: 'giza', latitude: 29.9773, longitude: 31.1325 };
const sphinx = { id: 'sphinx', latitude: 29.9753, longitude: 31.1376 };
const citadel = { id: 'citadel', latitude: 30.0299, longitude: 31.2611 };
const unplaced: { id: string; latitude?: number; longitude?: number } = { id: 'somewhere' };

describe('geo', () => {
  it('measures distance symmetrically and gives zero for the same point', () => {
    expect(distanceKm(giza, giza)).toBe(0);
    expect(distanceKm(giza, citadel)).toBeCloseTo(distanceKm(citadel, giza), 9);
    expect(distanceKm(giza, sphinx)).toBeLessThan(1);
    expect(distanceKm(giza, citadel)).toBeGreaterThan(10);
  });

  it('quotes a distance no finer than a straight line allows', () => {
    expect(roughKm(0.02)).toBe(0.1);
    expect(roughKm(2.34)).toBe(2.3);
    expect(roughKm(13.6)).toBe(14);
    expect(roughKm(123)).toBe(120);
    expect(roughKm(284)).toBe(280);
  });

  it('orders the nearest places first, skipping the place itself and places without a point', () => {
    const all = [citadel, unplaced, giza, sphinx];
    expect(nearest(giza, all, 5).map((place) => place.id)).toEqual(['sphinx', 'citadel']);
    expect(nearest(giza, all, 1).map((place) => place.id)).toEqual(['sphinx']);
    expect(nearest(unplaced, all, 3)).toEqual([]);
  });

  it('knows which items carry a point', () => {
    expect(hasPoint(giza)).toBe(true);
    expect(hasPoint(unplaced)).toBe(false);
    expect(hasPoint({ latitude: 30 })).toBe(false);
  });
});

describe('tour filter', () => {
  const halfDayMuseum = { hours: 4, categoryIds: ['museums'] };
  const fullDayPyramids = { hours: 8, categoryIds: ['pyramids', 'museums'] };

  it('matches everything when nothing is chosen', () => {
    expect(fits(halfDayMuseum, 'all', 'all')).toBe(true);
  });

  it('filters by type and by length together', () => {
    expect(fits(fullDayPyramids, 'pyramids', 'all')).toBe(true);
    expect(fits(halfDayMuseum, 'pyramids', 'all')).toBe(false);
    expect(fits(halfDayMuseum, 'museums', 'half')).toBe(true);
    expect(fits(fullDayPyramids, 'museums', 'half')).toBe(false);
    expect(fits(fullDayPyramids, 'museums', 'full')).toBe(true);
  });

  it('counts exactly five hours as a half day', () => {
    expect(fits({ hours: 5, categoryIds: [] }, 'all', 'half')).toBe(true);
    expect(fits({ hours: 6, categoryIds: [] }, 'all', 'half')).toBe(false);
  });
  describe('tour choice: guide language, order and shared links', () => {
    const giza = { hours: 8, categoryIds: ['pyramids'], guideLanguages: ['en', 'ar', 'de'], priceMinor: 9500 };
    const museum = { hours: 4, categoryIds: ['museums'], guideLanguages: ['en'], priceMinor: 6000 };
    const alexandria = { hours: 11, categoryIds: ['day-trips'], guideLanguages: ['en', 'ar'] };
    const all = [giza, museum, alexandria];

    it('keeps only the tours guided in the language picked', () => {
      expect(all.filter((tour) => matches(tour, { ...NO_CHOICE, language: 'ar' }))).toEqual([giza, alexandria]);
      expect(all.filter((tour) => matches(tour, { ...NO_CHOICE, language: 'de', length: 'half' }))).toEqual([]);
      expect(all.filter((tour) => matches(tour, NO_CHOICE))).toEqual(all);
    });

    it('orders by length or price, and puts a tour with no price last instead of first', () => {
      expect(sorted(all, 'ours')).toEqual(all);
      expect(sorted(all, 'short')).toEqual([museum, giza, alexandria]);
      expect(sorted(all, 'long')).toEqual([alexandria, giza, museum]);
      expect(sorted(all, 'price')).toEqual([museum, giza, alexandria]);
      expect(all).toEqual([giza, museum, alexandria]);
    });

    it('writes a choice into a link and reads it back, ignoring what the page does not offer', () => {
      const allowed = { categories: ['pyramids', 'museums'], languages: ['en', 'ar'] };
      const choice = { category: 'museums', length: 'half', language: 'ar', sort: 'price' } as const;
      expect(toQuery(NO_CHOICE)).toBe('');
      expect(toQuery(choice)).toBe('?type=museums&length=half&guide=ar&sort=price');
      expect(fromQuery(toQuery(choice), allowed)).toEqual(choice);
      expect(fromQuery('?type=<script>&length=week&guide=xx&sort=best', allowed)).toEqual(NO_CHOICE);
      expect(fromQuery('', allowed)).toEqual(NO_CHOICE);
    });
  });
});

describe('whatsapp', () => {
  it('gives the same short reference for the same page, including Arabic paths', () => {
    expect(pageReference('/en/tours/a')).toBe(pageReference('/en/tours/a'));
    expect(pageReference('/en/tours/a')).not.toBe(pageReference('/en/tours/b'));
    expect(pageReference('/ar/tours/جولة')).toMatch(/^P-[0-9A-Z]{7}$/);
  });

  it('builds no link without a number and an encoded one with it', () => {
    const message = { greeting: 'Hello', subject: 'Tour & more', path: '/en/tours/a' };
    expect(whatsappLink('', message)).toBeNull();
    expect(whatsappLink('201000000000', message)).toContain(
      'https://wa.me/201000000000?text=Hello%20Tour%20%26%20more',
    );
  });
});

describe('page metadata', () => {
  it('leaves a short description alone and tidies its spaces', () => {
    expect(clampDescription('  A short   line. ')).toBe('A short line.');
  });

  it('cuts a long description at a whole word, within 160 characters, and marks the cut', () => {
    const long = Array.from({ length: 60 }, (_, index) => `word${index}`).join(' ');
    const cut = clampDescription(long);
    expect(Array.from(cut).length).toBeLessThanOrEqual(160);
    expect(cut.endsWith('…')).toBe(true);
    expect(long.startsWith(cut.slice(0, -1))).toBe(true);
    expect(long[cut.length - 1]).toBe(' ');
  });

  it('ends on a whole sentence when one fits, instead of cutting mid-sentence', () => {
    const first = 'The three great pyramids on the Giza plateau, west of Cairo, built for three kings of one family.';
    const text = `${first} ${'And then a much longer second sentence that would not fit in the space. '.repeat(3)}`;
    expect(clampDescription(text)).toBe(first);
  });

  it('counts Arabic by characters and does not leave a trailing comma before the mark', () => {
    const long = `${'كلمة، '.repeat(40)}نهاية`;
    const cut = clampDescription(long);
    expect(Array.from(cut).length).toBeLessThanOrEqual(160);
    expect(cut).toMatch(/كلمة…$/);
  });

  it('adds the brand to a title only while the whole fits', () => {
    expect(titleFor('Cairo tours')).toBe('Cairo tours');
    const long = 'Egyptian Museum and Civilization Museum private tour in Cairo';
    expect(titleFor(long)).toEqual({ absolute: long });
  });
});
