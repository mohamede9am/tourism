import { describe, expect, it } from 'vitest';
import { normalize, search, type SearchEntry } from '../lib/search';
import { searchIndex } from '../lib/search-index';

const entry = (title: string, note = ''): SearchEntry => ({ kind: 'article', title, note, path: `/x/${title}` });

describe('search text', () => {
  it('folds the letters Arabic writers swap and drops vowel marks', () => {
    expect(normalize('الأَهْرَامَات')).toBe(normalize('الاهرامات'));
    expect(normalize('القلعة')).toBe(normalize('القلعه'));
    expect(normalize('مصطفى')).toBe(normalize('مصطفي'));
    expect(normalize('إسلامية')).toBe(normalize('اسلاميه'));
    expect(normalize('القلعة')).toBe(normalize('قلعة'));
    expect(normalize('الأقصر والقاهرة')).toBe('اقصر والقاهره');
  });

  it('ignores case, accents and apostrophes in Latin text', () => {
    expect(normalize('  Khufu’s   BOATS ')).toBe('khufus boats');
    expect(normalize('Café')).toBe('cafe');
  });
});

describe('search', () => {
  const entries = [entry('The Citadel of Cairo'), entry('Three mosques', 'Close to the Citadel'), entry('The Sphinx')];

  it('needs every word and puts title matches first', () => {
    expect(search(entries, 'citadel').map((hit) => hit.title)).toEqual(['The Citadel of Cairo', 'Three mosques']);
    expect(search(entries, 'citadel cairo').map((hit) => hit.title)).toEqual(['The Citadel of Cairo']);
    expect(search(entries, 'luxor')).toEqual([]);
  });

  it('also matches the extra text, behind title matches', () => {
    const withText = [...entries, { ...entry('Old Kingdom'), text: 'Where is the citadel?' }];
    expect(search(withText, 'citadel').map((hit) => hit.title)).toEqual([
      'The Citadel of Cairo',
      'Three mosques',
      'Old Kingdom',
    ]);
  });

  it('returns nothing for an empty query', () => {
    expect(search(entries, '   ')).toEqual([]);
  });
});

describe('search index', () => {
  it.each(['en', 'ar'] as const)('covers tours, places, plans and articles in %s, each once', (section) => {
    const index = searchIndex(section);
    expect(new Set(index.map((item) => item.kind))).toEqual(
      new Set(['tour', 'package', 'itinerary', 'attraction', 'article']),
    );
    expect(new Set(index.map((item) => item.path)).size).toBe(index.length);
    expect(index.every((item) => item.path.startsWith(`/${section}/`))).toBe(true);
  });

  it('finds the Citadel article however the word is spelled', () => {
    expect(search(searchIndex('ar'), 'القلعه').some((hit) => hit.kind === 'article')).toBe(true);
    expect(search(searchIndex('en'), 'tutankhamun').some((hit) => hit.kind === 'article')).toBe(true);
  });
});
