import { renderUrlset, sitemapEntries } from '@siyaha/seo-core';
import { SITEMAP_NAMES, isSitemapName, sitemapPages } from '@/lib/sitemap-data';
import { enabledSections, siteUrl } from '@/lib/site';

export const dynamic = 'force-static';
export const revalidate = 3600;

export const generateStaticParams = () => SITEMAP_NAMES.map((name) => ({ name: `${name}.xml` }));

export async function GET(_request: Request, context: { params: Promise<{ name: string }> }): Promise<Response> {
  const name = (await context.params).name.replace(/\.xml$/, '');
  if (!isSitemapName(name)) return new Response('Not found', { status: 404 });
  const entries = sitemapEntries(siteUrl(), sitemapPages(name), enabledSections());
  return new Response(renderUrlset(entries), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
