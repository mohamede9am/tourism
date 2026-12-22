import { buildRobotsTxt } from '@siyaha/seo-core';
import { siteIndexable, siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export function GET(): Response {
  return new Response(buildRobotsTxt({ baseUrl: siteUrl(), indexable: siteIndexable() }), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
