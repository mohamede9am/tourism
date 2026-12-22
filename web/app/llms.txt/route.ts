import { DEFAULT_SECTION, buildLlmsTxt } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { llmsGroups } from '@/lib/llms';
import { BRAND, enabledSections } from '@/lib/site';

export const dynamic = 'force-static';
export const revalidate = 3600;

export function GET(): Response {
  const enabled = enabledSections();
  const section = enabled.includes(DEFAULT_SECTION) ? DEFAULT_SECTION : (enabled[0] ?? DEFAULT_SECTION);
  const body = buildLlmsTxt({ name: BRAND.name, summary: dictionary(section).heroText, groups: llmsGroups(section) });
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
