import { pathFor, type Route, type SitemapPage } from '@siyaha/seo-core';
import { audioTranslations } from './audio/repository';
import { audioStops } from './content/seed/audio';
import { allContent, destinationSlug, listTopics, translationsOf } from './content/repository';
import { allReviews } from './content/reviews';
import { pageTranslations } from './section-pages';
import { enabledSections } from './site';

export const SITEMAP_NAMES = ['pages', 'tours', 'packages', 'attractions', 'guide', 'history'] as const;
export type SitemapName = (typeof SITEMAP_NAMES)[number];

export const isSitemapName = (value: string): value is SitemapName =>
  (SITEMAP_NAMES as readonly string[]).includes(value);

/** The home page, the index of each area and the fixed pages, each in the sections that have it. */
const FIXED: readonly Route[] = [
  { type: 'home' },
  { type: 'toursIndex' },
  { type: 'packages' },
  { type: 'attractionsIndex' },
  { type: 'guideIndex' },
  { type: 'historyIndex' },
  { type: 'mapIndex' },
  { type: 'itinerariesIndex' },
  { type: 'audioIndex' },
  { type: 'planYourTrip' },
  { type: 'static', page: 'about' },
  { type: 'static', page: 'contact' },
  { type: 'static', page: 'faq' },
  { type: 'legal', slug: 'privacy' },
];

/** Home, indexes, destinations, categories and maps. */
const generalPages = (content: ReturnType<typeof allContent>): SitemapPage[] => {
  return [
    // The reviews page is listed once it has a review to show.
    ...[...FIXED, ...(allReviews().length > 0 ? [{ type: 'reviews' } as const] : [])].map((route) => ({
      translations: pageTranslations(route),
    })),
    ...content.destinations.map((item) => ({
      translations: translationsOf(item.t, (text) => ({ type: 'destination', destination: text.slug })),
      lastModified: item.updatedAt,
    })),
    ...content.mapThemes.map((item) => ({
      translations: translationsOf(item.t, (text) => ({ type: 'mapTheme', slug: text.slug })),
      lastModified: item.updatedAt,
    })),
    ...content.itineraries.map((item) => ({
      translations: translationsOf(item.t, (text) => ({ type: 'itinerary', slug: text.slug })),
      lastModified: item.updatedAt,
    })),
    ...audioStops.map(({ id, updatedAt }) => ({ translations: audioTranslations(id), lastModified: updatedAt })),
    ...content.categories.map((item) => ({
      translations: translationsOf(item.t, (text, section) => {
        const parent = destinationSlug(item.destinationId, section);
        return parent ? { type: 'category', destination: parent, category: text.slug } : null;
      }),
      lastModified: item.updatedAt,
    })),
  ];
};

type ArticleKind = 'guide' | 'history';

const articlePages = (content: ReturnType<typeof allContent>, kind: ArticleKind): SitemapPage[] =>
  content.articles
    .filter((item) => item.kind === kind)
    .map((item) => ({
      translations: translationsOf(item.t, (text) =>
        kind === 'guide' ? { type: 'guideArticle', slug: text.slug } : { type: 'historyArticle', slug: text.slug },
      ),
      lastModified: item.updatedAt,
    }));

/** A topic is listed only in the sections where it has an article. */
const topicPages = (kind: ArticleKind): SitemapPage[] => {
  const bySection = enabledSections().map((section) => ({ section, topics: listTopics(section, kind) }));
  const ids = [...new Set(bySection.flatMap((entry) => entry.topics.map((topic) => topic.id)))];
  return ids.map((id) => ({
    translations: bySection.flatMap(({ section, topics }) => {
      const topic = topics.find((item) => item.id === id);
      if (!topic) return [];
      const route: Route =
        kind === 'guide'
          ? { type: 'guideTopic', topic: topic.text.slug }
          : { type: 'historyTopic', topic: topic.text.slug };
      return [{ section, path: pathFor(section, route) }];
    }),
  }));
};

/** Every indexable page of one type, with all its published translations. Booking pages never appear here. */
export const sitemapPages = (name: SitemapName): SitemapPage[] => {
  const content = allContent();
  switch (name) {
    case 'pages':
      return generalPages(content);
    case 'tours':
      return content.tours.map((item) => ({
        translations: translationsOf(item.t, (text) => ({ type: 'tour', slug: text.slug })),
        lastModified: item.updatedAt,
      }));
    case 'packages':
      return content.packages.map((item) => ({
        translations: translationsOf(item.t, (text) => ({ type: 'package', slug: text.slug })),
        lastModified: item.updatedAt,
      }));
    case 'attractions':
      return content.attractions.map((item) => ({
        translations: translationsOf(item.t, (text) => ({ type: 'attraction', slug: text.slug })),
        lastModified: item.updatedAt,
      }));
    case 'guide':
    case 'history':
      return [...topicPages(name), ...articlePages(content, name)];
  }
};

/** The newest real content date in a sitemap file, for the index. */
export const newestDate = (pages: readonly SitemapPage[]): string | undefined =>
  pages
    .map((page) => (page.lastModified ? new Date(page.lastModified).toISOString() : ''))
    .filter(Boolean)
    .sort()
    .at(-1);
