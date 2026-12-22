import { renderSitemapIndex } from '@siyaha/seo-core';
import { SITEMAP_NAMES, newestDate, sitemapPages } from '@/lib/sitemap-data';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';
export const revalidate = 3600;

export function GET(): Response {
  const files = SITEMAP_NAMES.flatMap((name) => {
    const pages = sitemapPages(name);
    return pages.length ? [{ name, lastModified: newestDate(pages) ?? null }] : [];
  });
  return new Response(renderSitemapIndex(siteUrl(), files), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
