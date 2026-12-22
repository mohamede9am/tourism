import { describe, expect, it } from 'vitest';
import { llmsGroups } from '../lib/llms';
import { SITEMAP_NAMES, sitemapPages } from '../lib/sitemap-data';

const sitemapPaths = (): string[] =>
  SITEMAP_NAMES.flatMap((name) => sitemapPages(name)).flatMap((page) => page.translations.map((item) => item.path));

describe('sitemaps', () => {
  const paths = sitemapPaths();

  it.each(['/en/map', '/en/plan-your-trip', '/en/legal/privacy', '/en/faq', '/ar/map'])('lists %s', (path) => {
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
