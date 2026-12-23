import { describe, expect, it } from 'vitest';
import { allContent, seriesOf } from '../lib/content/repository';
import { series } from '../lib/content/seed';

const { articles } = allContent();
const inSeries = articles.filter((item) => item.series);

describe('series of articles', () => {
  it('every article in a series names a series that exists', () => {
    const known = new Set(series.map((item) => item.id));
    expect(inSeries.filter((item) => !known.has(item.series!.id)).map((item) => item.id)).toEqual([]);
  });

  it('no two articles hold the same place in a series', () => {
    const places = inSeries.map((item) => `${item.series!.id}:${item.series!.part}`);
    expect(places).toEqual([...new Set(places)]);
  });

  it('lists the parts in order, the page that introduces the series first, in each language', () => {
    for (const section of ['en', 'ar'] as const) {
      const found = seriesOf(section, { series: { id: 'prophets-battles', part: 1 } });
      expect(found?.name).toBeTruthy();
      const parts = found?.parts.map((part) => part.series?.part) ?? [];
      expect(parts[0]).toBe(0);
      expect(parts).toEqual([...parts].sort((a, b) => (a ?? 0) - (b ?? 0)));
      expect(found?.parts.map((part) => part.id)).toContain('battle-of-uhud');
    }
  });

  it('gives nothing for an article outside a series', () => {
    expect(seriesOf('en', {})).toBeUndefined();
  });
});
