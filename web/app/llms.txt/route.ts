import {
  DEFAULT_SECTION,
  absoluteUrl,
  buildLlmsTxt,
  pathFor,
  type LlmsGroup,
  type Route,
  type SectionCode,
} from '@siyaha/seo-core';
import { listArticles, listAttractions, listDestinations, listPackages, listTours } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { BRAND, enabledSections, siteUrl } from '@/lib/site';

export const dynamic = 'force-static';
export const revalidate = 3600;

interface Entry {
  readonly title: string;
  readonly route: Route;
  readonly note?: string;
}

const group = (section: SectionCode, title: string, entries: readonly Entry[]): LlmsGroup => ({
  title,
  links: entries.map((entry) => ({
    title: entry.title,
    url: absoluteUrl(siteUrl(), pathFor(section, entry.route)),
    ...(entry.note ? { note: entry.note } : {}),
  })),
});

const articleEntries = (section: SectionCode, kind: 'guide' | 'history'): Entry[] =>
  listArticles(section, kind).map((item) => ({
    title: item.text.title,
    route: { type: kind === 'guide' ? 'guideArticle' : 'historyArticle', slug: item.text.slug },
  }));

const groups = (section: SectionCode): LlmsGroup[] => {
  const t = dictionary(section);
  return [
    group(
      section,
      'Destinations',
      listDestinations(section).map((item) => ({
        title: item.text.title,
        route: { type: 'destination', destination: item.text.slug },
      })),
    ),
    group(
      section,
      t.tours,
      listTours(section).map((item) => ({
        title: item.text.title,
        route: { type: 'tour', slug: item.text.slug },
        note: `${item.durationHours} ${t.hours}`,
      })),
    ),
    group(
      section,
      t.packages,
      listPackages(section).map((item) => ({
        title: item.text.title,
        route: { type: 'package', slug: item.text.slug },
        note: `${item.days} ${t.days}`,
      })),
    ),
    group(
      section,
      t.attractions,
      listAttractions(section).map((item) => ({
        title: item.text.title,
        route: { type: 'attraction', slug: item.text.slug },
      })),
    ),
    group(section, t.guide, articleEntries(section, 'guide')),
    group(section, t.history, articleEntries(section, 'history')),
  ];
};

export function GET(): Response {
  const enabled = enabledSections();
  const section = enabled.includes(DEFAULT_SECTION) ? DEFAULT_SECTION : (enabled[0] ?? DEFAULT_SECTION);
  const body = buildLlmsTxt({ name: BRAND.name, summary: dictionary(section).heroText, groups: groups(section) });
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
