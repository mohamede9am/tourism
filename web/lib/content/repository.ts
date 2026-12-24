import { pathFor, type Route, type SectionCode, type Translation } from '@siyaha/seo-core';
import { enabledSections } from '../site';
import generatedPlaces from './generated/attractions.json';
import generatedTours from './generated/tours.json';
import { CAIRO_CLIMATE_SOURCE, CAIRO_NORMALS } from './seed/climate';
import { fromCatalogue } from './dates';
import { placesWithGerman, toursWithGerman, withGerman } from './german';
import * as merged from './merge';
import * as seed from './seed';
import { GUIDES_DE } from './seed/german-guides';
import * as pagesDe from './seed/german-pages';
import { ITINERARIES_DE, PACKAGES_DE } from './seed/german-tours';
import type {
  SourceLink,
  Article,
  Attraction,
  Category,
  Destination,
  Itinerary,
  MapTheme,
  Package,
  PerSection,
  StaticPage,
  Topic,
  Tour,
} from './types';

/**
 * The only door to content. Today it reads the seed file; the API client replaces the bodies of these functions and
 * no page changes.
 */
/**
 * Tours come from the catalogue when `pnpm sync:catalog` has written them, and from the sample content otherwise.
 * The file is checked when it is written, so it is trusted here.
 */
const tours = toursWithGerman(fromCatalogue<Tour>(seed.tours, generatedTours as unknown as readonly Tour[]));

/**
 * Places come from the catalogue when it has published ones. The catalogue holds the name, summary, point and
 * sources; the long text of a place page stays in the site's own content and is joined on by id.
 */
const withLongText = (place: Attraction): Attraction => {
  const sample = seed.attractions.find((item) => item.id === place.id);
  if (!sample) return place;
  const t = Object.fromEntries(
    Object.entries(place.t).map(([section, text]) => {
      const own = sample.t[section as SectionCode];
      if (!own) return [section, text];
      const long = {
        body: own.body,
        facts: own.facts,
        faq: own.faq,
        ...(own.sections ? { sections: own.sections } : {}),
      };
      return [section, { ...text, ...long }];
    }),
  );
  const extra = {
    ...(sample.verified ? { verified: sample.verified } : {}),
    ...(sample.partOf ? { partOf: sample.partOf } : {}),
    ...(sample.holds ? { holds: sample.holds } : {}),
  };
  return { ...place, t, ...extra };
};
const attractions = placesWithGerman(
  fromCatalogue<Attraction>(seed.attractions, (generatedPlaces as unknown as readonly Attraction[]).map(withLongText)),
);

const { series } = seed;
const articles: readonly Article[] = withGerman(merged.articles, GUIDES_DE);
const packages: readonly Package[] = withGerman(merged.packages, PACKAGES_DE);
const itineraries: readonly Itinerary[] = withGerman(seed.itineraries, ITINERARIES_DE);
const destinations: readonly Destination[] = withGerman(seed.destinations, pagesDe.DESTINATIONS_DE);
const categories: readonly Category[] = withGerman(seed.categories, pagesDe.CATEGORIES_DE);
const mapThemes: readonly MapTheme[] = withGerman(seed.mapThemes, pagesDe.MAP_THEMES_DE);
const topics: readonly Topic[] = withGerman(seed.topics, pagesDe.TOPICS_DE);
const staticPages: readonly StaticPage[] = withGerman(seed.staticPages, pagesDe.STATIC_PAGES_DE);

type WithText<T extends { t: PerSection<unknown> }> = T & { text: NonNullable<T['t'][SectionCode]> };

const inSection = <T extends { t: PerSection<unknown> }>(items: readonly T[], section: SectionCode): WithText<T>[] =>
  items.flatMap((item) => {
    const text = item.t[section];
    return text ? [{ ...item, text } as WithText<T>] : [];
  });

const bySlug = <T extends { t: PerSection<{ slug: string }> }>(
  items: readonly T[],
  section: SectionCode,
  slug: string,
): WithText<T> | null =>
  inSection(items, section).find((item) => (item.text as { slug: string }).slug === slug) ?? null;

/** Next gives route params percent-encoded; Arabic slugs are stored decoded. */
export const decodeSlug = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

/** Every published version of one entity, as paths, for hreflang and the section switcher. */
export const translationsOf = <T>(
  t: PerSection<T>,
  route: (text: T, section: SectionCode) => Route | null,
): Translation[] =>
  enabledSections().flatMap((section) => {
    const text = t[section];
    const target = text ? route(text, section) : null;
    return target ? [{ section, path: pathFor(section, target) }] : [];
  });

export const listDestinations = (section: SectionCode) => inSection(destinations, section);
export const findDestination = (section: SectionCode, slug: string) => bySlug(destinations, section, slug);
export const destinationById = (id: string): Destination | undefined => destinations.find((item) => item.id === id);

export const listCategories = (section: SectionCode, destinationId: string) =>
  inSection(categories, section).filter((item) => item.destinationId === destinationId);
export const findCategory = (section: SectionCode, destinationId: string, slug: string) => {
  const match = bySlug(categories, section, slug);
  return match && match.destinationId === destinationId ? match : null;
};

export const listTours = (section: SectionCode, filter: { destinationId?: string; categoryId?: string } = {}) =>
  inSection(tours, section).filter(
    (tour) =>
      (!filter.destinationId || tour.destinationId === filter.destinationId) &&
      (!filter.categoryId || tour.categoryIds.includes(filter.categoryId)),
  );
export const findTour = (section: SectionCode, slug: string) => bySlug(tours, section, slug);
export const tourById = (section: SectionCode, id: string) =>
  inSection(tours, section).find((tour) => tour.id === id) ?? null;

export const listPackages = (section: SectionCode) => inSection(packages, section);
export const findPackage = (section: SectionCode, slug: string) => bySlug(packages, section, slug);

export const listAttractions = (section: SectionCode, filter: { themeId?: string } = {}) =>
  inSection(attractions, section).filter((item) => !filter.themeId || item.themeIds.includes(filter.themeId));
export const attractionById = (section: SectionCode, id: string) =>
  inSection(attractions, section).find((item) => item.id === id) ?? null;

export const listMapThemes = (section: SectionCode) => inSection(mapThemes, section);
export const findMapTheme = (section: SectionCode, slug: string) => bySlug(mapThemes, section, slug);

export const listItineraries = (section: SectionCode) => inSection(itineraries, section);

/** Cairo's average low and high for each month, January first, with the source they come from. */
export const cairoClimate = (): { normals: typeof CAIRO_NORMALS; source: SourceLink } => ({
  normals: CAIRO_NORMALS,
  source: CAIRO_CLIMATE_SOURCE,
});
export const findItinerary = (section: SectionCode, slug: string) => bySlug(itineraries, section, slug);

export const staticPage = (section: SectionCode, id: StaticPage['id']) =>
  inSection(staticPages, section).find((page) => page.id === id) ?? null;
export const findAttraction = (section: SectionCode, slug: string) => bySlug(attractions, section, slug);

export const listArticles = (section: SectionCode, kind: Article['kind']) =>
  inSection(articles, section).filter((item) => item.kind === kind);
export const findArticle = (section: SectionCode, kind: Article['kind'], slug: string) => {
  const match = bySlug(articles, section, slug);
  return match && match.kind === kind ? match : null;
};

/**
 * The series an article is part of, with its parts in order: the page that introduces the series, then each story.
 * Nothing is returned for an article outside a series, or in a language the series has no name in.
 */
export const seriesOf = (section: SectionCode, article: Pick<Article, 'series'>) => {
  const id = article.series?.id;
  const name = series.find((item) => item.id === id)?.t[section]?.name;
  if (!id || !name) return undefined;
  const parts = inSection(articles, section)
    .filter((item) => item.series?.id === id)
    .sort((a, b) => (a.series?.part ?? 0) - (b.series?.part ?? 0));
  return { name, parts };
};

/** Articles of either kind about any of these places, history first. One article appears once. */
export const articlesAbout = (section: SectionCode, attractionIds: readonly string[]) =>
  inSection(articles, section)
    .filter((item) => item.attractionIds.some((id) => attractionIds.includes(id)))
    .sort((a, b) => Number(b.kind === 'history') - Number(a.kind === 'history'));

/** These places, in the order given, leaving out any not written in this section. */
/** The tours that go to a place: those that list it, the site it stands on, or a place that stands inside it. */
export const toursVisiting = (section: SectionCode, place: Pick<Attraction, 'id' | 'partOf' | 'holds'>) => {
  const reached = new Set([place.id, ...(place.partOf ? [place.partOf] : []), ...(place.holds ?? [])]);
  return listTours(section).filter((tour) => tour.attractionIds.some((id) => reached.has(id)));
};

/** The single monuments that stand on a site, and the places it holds. */
export const partsOf = (section: SectionCode, place: Pick<Attraction, 'id' | 'holds'>) =>
  inSection(attractions, section).filter((item) => item.partOf === place.id || place.holds?.includes(item.id));

export const attractionsById = (section: SectionCode, ids: readonly string[]) =>
  ids.flatMap((id) => attractionById(section, id) ?? []);

/** Topics of one kind that have at least one article in this section. */
export const listTopics = (section: SectionCode, kind: Article['kind']) => {
  const used = new Set(listArticles(section, kind).flatMap((item) => item.topicIds));
  return inSection(topics, section).filter((item) => item.kind === kind && used.has(item.id));
};
export const findTopic = (section: SectionCode, kind: Article['kind'], slug: string) =>
  listTopics(section, kind).find((item) => item.text.slug === slug) ?? null;
export const articlesInTopic = (section: SectionCode, topic: Topic) =>
  listArticles(section, topic.kind).filter((item) => item.topicIds.includes(topic.id));

/** Raw lists for the sitemap, which needs every section at once. */
export const allContent = (): {
  destinations: readonly Destination[];
  categories: readonly Category[];
  tours: readonly Tour[];
  attractions: readonly Attraction[];
  articles: readonly Article[];
  packages: readonly Package[];
  mapThemes: readonly MapTheme[];
  topics: readonly Topic[];
  itineraries: readonly Itinerary[];
} => ({ destinations, categories, tours, attractions, articles, packages, mapThemes, topics, itineraries });

export const destinationSlug = (destinationId: string, section: SectionCode): string | null =>
  destinationById(destinationId)?.t[section]?.slug ?? null;
