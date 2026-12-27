import { pathFor, type Route, type SectionCode, type Translation } from '@siyaha/seo-core';
import { listAudioStops } from './audio/repository';
import {
  listArticles,
  listAttractions,
  listItineraries,
  listMapThemes,
  listPackages,
  listTours,
} from './content/repository';
import { enabledSections } from './site';

/** What each index page lists. A page that is not here lists nothing and exists in every section. */
const LISTED: Partial<Record<Route['type'], (section: SectionCode) => readonly unknown[]>> = {
  toursIndex: listTours,
  packages: listPackages,
  itinerariesIndex: listItineraries,
  attractionsIndex: listAttractions,
  mapIndex: listMapThemes,
  audioIndex: listAudioStops,
  guideIndex: (section) => listArticles(section, 'guide'),
  historyIndex: (section) => listArticles(section, 'history'),
};

/**
 * An index with nothing to list is an empty page, so it does not exist: a new language opens with the pages it has,
 * and each index appears by itself, in the menu, the sitemap and hreflang, with the first page it can list.
 */
export const pageExists = (section: SectionCode, route: Route): boolean => LISTED[route.type]?.(section).length !== 0;

/** The same page in every section that has it, for hreflang and the language links. */
export const pageTranslations = (route: Route): Translation[] =>
  enabledSections()
    .filter((section) => pageExists(section, route))
    .map((section) => ({ section, path: pathFor(section, route) }));
