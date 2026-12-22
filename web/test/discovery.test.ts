import { describe, expect, it } from 'vitest';
import { allContent, listItineraries, tourById } from '../lib/content/repository';
import type { SourceLink } from '../lib/content/types';
import { contentRows } from '../lib/dashboard/content-rows';
import { llmsGroups } from '../lib/llms';
import { SITEMAP_NAMES, sitemapPages } from '../lib/sitemap-data';

const sitemapPaths = (): string[] =>
  SITEMAP_NAMES.flatMap((name) => sitemapPages(name)).flatMap((page) => page.translations.map((item) => item.path));

describe('sitemaps', () => {
  const paths = sitemapPaths();

  it.each([
    '/en/itineraries',
    '/en/itineraries/two-days-in-cairo',
    '/en/map',
    '/en/plan-your-trip',
    '/en/legal/privacy',
    '/en/faq',
    '/ar/map',
  ])('lists %s', (path) => {
    expect(paths).toContain(path);
  });

  it('lists map themes and history topics', () => {
    expect(paths.some((path) => path.startsWith('/en/map/'))).toBe(true);
    expect(paths.some((path) => path.startsWith('/en/history/topics/'))).toBe(true);
  });

  it('never lists a page twice', () => {
    expect(new Set(paths).size).toBe(paths.length);
  });
});

describe('llms.txt', () => {
  const urls = llmsGroups('en').flatMap((group) => group.links.map((link) => link.url));

  it('links the map, the planner and the topic pages', () => {
    expect(urls.some((url) => url.endsWith('/en/map'))).toBe(true);
    expect(urls.some((url) => url.endsWith('/en/plan-your-trip'))).toBe(true);
    expect(urls.some((url) => url.includes('/en/history/topics/'))).toBe(true);
  });

  it('has no empty group and no repeated link', () => {
    expect(llmsGroups('en').every((group) => group.links.length > 0)).toBe(true);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('only links pages that are in a sitemap', () => {
    const known = new Set(sitemapPaths());
    const missing = urls.map((url) => new URL(url).pathname).filter((path) => !known.has(path));
    expect(missing).toEqual([]);
  });
});

describe('itineraries', () => {
  it.each(['en', 'ar'] as const)('only use tours that exist in %s, one per day', (section) => {
    for (const itinerary of listItineraries(section)) {
      expect(itinerary.dayTourIds.length).toBeGreaterThan(0);
      expect(new Set(itinerary.dayTourIds).size).toBe(itinerary.dayTourIds.length);
      expect(itinerary.dayTourIds.map((id) => tourById(section, id)?.id)).toEqual([...itinerary.dayTourIds]);
    }
  });
});

describe('dashboard content list', () => {
  const rows = contentRows();

  it('lists every article and itinerary once, each with a public page', () => {
    expect(new Set(rows.map((row) => `${row.kind}:${row.id}`)).size).toBe(rows.length);
    expect(rows.every((row) => Object.keys(row.paths).length > 0)).toBe(true);
    expect(rows.some((row) => row.kind === 'itinerary')).toBe(true);
  });

  it('counts sources for articles only, and no article is without one', () => {
    expect(rows.filter((row) => row.kind === 'itinerary').every((row) => row.sources === null)).toBe(true);
    expect(rows.filter((row) => row.kind !== 'itinerary').every((row) => (row.sources ?? 0) > 0)).toBe(true);
  });
});

describe('source labels', () => {
  it('every source shown on an Arabic page has an Arabic label', () => {
    const content = allContent();
    const sources: SourceLink[] = [
      ...content.articles.flatMap((item) => item.t.ar?.sources ?? []),
      ...content.attractions.flatMap((item) => item.sources.ar ?? []),
    ];
    const missing = [...new Set(sources.filter((source) => !source.labelAr).map((source) => source.label))];
    expect(missing).toEqual([]);
  });
});
