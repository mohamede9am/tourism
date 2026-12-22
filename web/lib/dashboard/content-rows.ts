import { pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { allContent } from '@/lib/content/repository';
import { enabledSections } from '@/lib/site';

export type ContentKind = 'history' | 'guide' | 'itinerary';

/** One published piece of content as the dashboard lists it: where it lives in each language and what it is tied to. */
export interface ContentRow {
  readonly id: string;
  readonly kind: ContentKind;
  readonly titles: Readonly<Partial<Record<SectionCode, string>>>;
  readonly paths: Readonly<Partial<Record<SectionCode, string>>>;
  readonly topics: Readonly<Partial<Record<SectionCode, string>>>;
  readonly tours: Readonly<Partial<Record<SectionCode, string>>>;
  /** Null where the kind lists no sources (an itinerary). */
  readonly sources: number | null;
}

type Texts<T> = Readonly<Partial<Record<SectionCode, T>>>;

const perSection = <T>(texts: Texts<T>, pick: (text: T, section: SectionCode) => string | undefined) =>
  Object.fromEntries(
    enabledSections().flatMap((section) => {
      const text = texts[section];
      const value = text ? pick(text, section) : undefined;
      return value ? [[section, value]] : [];
    }),
  ) as Partial<Record<SectionCode, string>>;

/** Everything the public site publishes as reading or planning content, newest kinds last. Read-only. */
export const contentRows = (): ContentRow[] => {
  const content = allContent();
  const tourTitles = (ids: readonly string[]) =>
    perSection(
      Object.fromEntries(enabledSections().map((section) => [section, section])) as Texts<SectionCode>,
      (section) =>
        ids
          .map((id) => content.tours.find((tour) => tour.id === id)?.t[section]?.title)
          .filter(Boolean)
          .join(' · ') || undefined,
    );
  const articles = content.articles.map((item): ContentRow => {
    const route = (slug: string): Route =>
      item.kind === 'guide' ? { type: 'guideArticle', slug } : { type: 'historyArticle', slug };
    const topic = content.topics.find((entry) => entry.kind === item.kind && item.topicIds.includes(entry.id));
    return {
      id: item.id,
      kind: item.kind,
      titles: perSection(item.t, (text) => text.title),
      paths: perSection(item.t, (text, section) => pathFor(section, route(text.slug))),
      topics: topic ? perSection(topic.t, (text) => text.name) : {},
      tours: tourTitles([item.primaryTourId]),
      sources: Math.min(...Object.values(item.t).map((text) => text?.sources.length ?? 0)),
    };
  });
  const plans = content.itineraries.map((item): ContentRow => ({
    id: item.id,
    kind: 'itinerary',
    titles: perSection(item.t, (text) => text.title),
    paths: perSection(item.t, (text, section) => pathFor(section, { type: 'itinerary', slug: text.slug })),
    topics: {},
    tours: tourTitles(item.dayTourIds),
    sources: null,
  }));
  return [...articles, ...plans];
};
