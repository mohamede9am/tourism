import { buildAlternates, type Translation } from './alternates';
import { absoluteUrl } from './routes';
import type { SectionCode } from './sections';

/** Google reads at most 50,000 URLs per file; staying under leaves room for the alternates' weight. */
export const MAX_URLS_PER_SITEMAP = 20_000;

export interface SitemapPage {
  readonly translations: readonly Translation[];
  /** A real content date only (updatedAt of the document). Never the build time. */
  readonly lastModified?: string | Date | null;
}

export interface SitemapEntry {
  readonly loc: string;
  readonly lastmod?: string;
  readonly alternates: Readonly<Record<string, string>>;
}

/** A made-up date teaches search engines to ignore all of them, so anything unparsable is dropped. */
export const realDate = (value: string | Date | null | undefined): string | undefined => {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};

/** One entry per published translation, each carrying the full hreflang set of its page. */
export const sitemapEntries = (
  baseUrl: string,
  pages: readonly SitemapPage[],
  enabled: readonly SectionCode[],
): SitemapEntry[] => {
  const entries: SitemapEntry[] = [];
  for (const page of pages) {
    const { languages } = buildAlternates(baseUrl, page.translations, enabled);
    const lastmod = realDate(page.lastModified);
    for (const item of page.translations) {
      if (!enabled.includes(item.section)) continue;
      entries.push({
        loc: absoluteUrl(baseUrl, item.path),
        alternates: languages,
        ...(lastmod ? { lastmod } : {}),
      });
    }
  }
  return entries;
};

export const chunkEntries = (entries: readonly SitemapEntry[], size = MAX_URLS_PER_SITEMAP): SitemapEntry[][] => {
  const chunks: SitemapEntry[][] = [];
  for (let index = 0; index < entries.length; index += size) chunks.push(entries.slice(index, index + size));
  return chunks;
};

const escapeXml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const renderUrlset = (entries: readonly SitemapEntry[]): string => {
  const urls = entries.map((entry) => {
    const links = Object.entries(entry.alternates).map(
      ([hreflang, href]) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(href)}"/>`,
    );
    const lines = [`    <loc>${escapeXml(entry.loc)}</loc>`];
    if (entry.lastmod) lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    return ['  <url>', ...lines, ...links, '  </url>'].join('\n');
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
};

export interface SitemapFile {
  /** File name without extension, e.g. `tours-en-1`. */
  readonly name: string;
  readonly lastModified?: string | Date | null;
}

export const renderSitemapIndex = (baseUrl: string, files: readonly SitemapFile[]): string => {
  const items = files.map((file) => {
    const lastmod = realDate(file.lastModified);
    const lines = [`    <loc>${escapeXml(absoluteUrl(baseUrl, `/sitemaps/${file.name}.xml`))}</loc>`];
    if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
    return ['  <sitemap>', ...lines, '  </sitemap>'].join('\n');
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...items,
    '</sitemapindex>',
    '',
  ].join('\n');
};
