import { buildIndexNowPayload, submitIndexNow } from '@siyaha/seo-core';
import type { SeoDeps } from './google-connect';
import { SearchConsoleError, type SearchConsole } from './search-console';
import type { IndexRecord } from './seo.types';
import { sitemapUrls } from './site-pages';

/** Google allows 2,000 page checks a day; one run stays well under it. */
const MAX_PER_RUN = 300;
const RECHECK_INDEXED_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;

const text = (value: unknown): string => (typeof value === 'string' ? value : '');

/**
 * Which pages to ask about: the ones never checked, then the ones not indexed, then indexed ones last checked over a
 * week ago; the oldest check first inside each group.
 */
export const pagesToCheck = (urls: readonly string[], known: readonly IndexRecord[], now: number): string[] => {
  const records = new Map(known.map((record) => [record.url, record]));
  const rank = (url: string): number => {
    const record = records.get(url);
    if (!record) return 0;
    if (record.verdict !== 'PASS') return 1;
    return Date.parse(record.checkedAt) < now - RECHECK_INDEXED_DAYS * DAY ? 2 : 3;
  };
  return urls
    .map((url) => ({ url, rank: rank(url), at: records.get(url)?.checkedAt ?? '' }))
    .filter((item) => item.rank < 3)
    .sort((a, b) => a.rank - b.rank || a.at.localeCompare(b.at))
    .slice(0, MAX_PER_RUN)
    .map((item) => item.url);
};

const inspect = async (google: SearchConsole, url: string, now: Date): Promise<IndexRecord> => {
  const status = await google.inspect(url);
  return {
    url,
    verdict: text(status['verdict']) || 'UNKNOWN',
    coverage: text(status['coverageState']),
    lastCrawl: text(status['lastCrawlTime']) || null,
    checkedAt: now.toISOString(),
  };
};

/** Asks Google which pages are indexed. What was learnt before the quota ran out is kept. */
export const checkIndex = async (deps: SeoDeps, google: SearchConsole): Promise<void> => {
  const urls = await sitemapUrls(deps.fetch, deps.config.siteUrl);
  const known = (await deps.store.read('index'))?.pages ?? [];
  // A page that left the sitemap leaves the report with it.
  const records = new Map(known.filter((item) => urls.includes(item.url)).map((item) => [item.url, item]));
  const save = () => deps.store.write('index', { at: deps.now().toISOString(), pages: [...records.values()] });
  try {
    for (const url of pagesToCheck(urls, known, deps.now().getTime()))
      records.set(url, await inspect(google, url, deps.now()));
  } catch (error) {
    if (!(error instanceof SearchConsoleError) || records.size === 0) throw error;
    await save();
    throw error;
  }
  await save();
};

/** Tells Google the sitemap changed, and Bing and Yandex which pages did (IndexNow). */
export const announce = async (deps: SeoDeps, google: SearchConsole | null) => {
  const urls = await sitemapUrls(deps.fetch, deps.config.siteUrl);
  if (google) await google.submitSitemap(`${deps.config.siteUrl}/sitemap.xml`);
  const payload = deps.config.indexNowKey
    ? buildIndexNowPayload(deps.config.siteUrl, deps.config.indexNowKey, urls)
    : null;
  return { google: google !== null, indexNow: payload !== null && (await submitIndexNow(deps.fetch, payload)) };
};
