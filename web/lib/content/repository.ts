import { pathFor, type Route, type SectionCode, type Translation } from '@siyaha/seo-core';
import { enabledSections } from '../site';
import { articles, attractions, categories, destinations, mapThemes, packages, staticPages, tours } from './seed';
import type {
  Article,
  Attraction,
  Category,
  Destination,
  MapTheme,
  Package,
  PerSection,
  StaticPage,
  Tour,
} from './types';

/**
 * The only door to content. Today it reads the seed file; the API client replaces the bodies of these functions and
 * no page changes.
 */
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

export const staticPage = (section: SectionCode, id: StaticPage['id']) =>
  inSection(staticPages, section).find((page) => page.id === id) ?? null;
export const findAttraction = (section: SectionCode, slug: string) => bySlug(attractions, section, slug);

export const listArticles = (section: SectionCode, kind: Article['kind']) =>
  inSection(articles, section).filter((item) => item.kind === kind);
export const findArticle = (section: SectionCode, kind: Article['kind'], slug: string) => {
  const match = bySlug(articles, section, slug);
  return match && match.kind === kind ? match : null;
};

/** Raw lists for the sitemap, which needs every section at once. */
export const allContent = (): {
  destinations: readonly Destination[];
  categories: readonly Category[];
  tours: readonly Tour[];
  attractions: readonly Attraction[];
  articles: readonly Article[];
  packages: readonly Package[];
  mapThemes: readonly MapTheme[];
} => ({ destinations, categories, tours, attractions, articles, packages, mapThemes });

export const destinationSlug = (destinationId: string, section: SectionCode): string | null =>
  destinationById(destinationId)?.t[section]?.slug ?? null;
