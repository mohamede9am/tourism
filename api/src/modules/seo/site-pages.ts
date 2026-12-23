import type { FetchLike } from './google-auth';

const MAX_PAGES = 2000;
const TIMEOUT_MS = 20_000;

const locsOf = (xml: string): string[] =>
  [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((match) => (match[1] ?? '').replace(/&amp;/g, '&'));

/**
 * The address to read a page at: always our own site, whatever host the sitemap names. The sitemap of a test copy
 * can name the real domain, and nothing written in a file may send the server to another host.
 */
export const onSite = (url: string, siteUrl: string): string => {
  const { pathname } = new URL(url, siteUrl);
  return new URL(pathname, siteUrl).href;
};

export const fetchText = async (doFetch: FetchLike, url: string): Promise<string> => {
  const response = await doFetch(url, {
    headers: { 'user-agent': 'SiteAudit/1.0' },
    redirect: 'manual',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
};

/** Every page the site tells search engines about, as the sitemap writes it. */
export const sitemapUrls = async (doFetch: FetchLike, siteUrl: string): Promise<string[]> => {
  const index = await fetchText(doFetch, onSite('/sitemap.xml', siteUrl));
  if (!index.includes('<sitemapindex')) return [...new Set(locsOf(index))].slice(0, MAX_PAGES);
  const parts = await Promise.all(locsOf(index).map((url) => fetchText(doFetch, onSite(url, siteUrl))));
  return [...new Set(parts.flatMap(locsOf))].slice(0, MAX_PAGES);
};
