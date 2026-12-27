import { isSectionCode, type SectionCode } from './sections';
import { isValidSlug } from './slug';

/** First segments that belong to the site itself; a destination can never take one of these as its slug. */
export const RESERVED_SEGMENTS = [
  'tours',
  'packages',
  'attractions',
  'guide',
  'guides',
  'history',
  'map',
  'itineraries',
  'audio-guide',
  'search',
  'reviews',
  'plan-your-trip',
  'about',
  'contact',
  'faq',
  'legal',
  'booking',
  'api',
  'dashboard',
] as const;

export const isReservedSegment = (segment: string): boolean =>
  (RESERVED_SEGMENTS as readonly string[]).includes(segment) || isSectionCode(segment);

export type Route =
  | { type: 'home' }
  | { type: 'destination'; destination: string }
  | { type: 'category'; destination: string; category: string }
  | { type: 'toursIndex' }
  | { type: 'tour'; slug: string }
  | { type: 'packages' }
  | { type: 'package'; slug: string }
  | { type: 'attractionsIndex' }
  | { type: 'attraction'; slug: string }
  | { type: 'guideIndex' }
  | { type: 'guideArticle'; slug: string }
  | { type: 'guideTopic'; topic: string }
  | { type: 'historyIndex' }
  | { type: 'historyArticle'; slug: string }
  | { type: 'historyTopic'; topic: string }
  | { type: 'mapIndex' }
  | { type: 'mapTheme'; slug: string }
  | { type: 'itinerariesIndex' }
  | { type: 'itinerary'; slug: string }
  | { type: 'audioIndex' }
  | { type: 'audioStop'; slug: string }
  | { type: 'guideProfile'; slug: string }
  | { type: 'reviews' }
  | { type: 'planYourTrip' }
  | { type: 'search' }
  | { type: 'static'; page: 'about' | 'contact' | 'faq' }
  | { type: 'legal'; slug: string }
  | { type: 'booking'; reference: string };

export type RouteType = Route['type'];

/** Page types that must never be indexed or listed in a sitemap. */
export const NOINDEX_ROUTE_TYPES: readonly RouteType[] = ['booking', 'search'];

const slug = (value: string, label: string): string => {
  if (!isValidSlug(value)) throw new Error(`Invalid ${label} slug: "${value}"`);
  return value;
};

const destinationSlug = (value: string): string => {
  const checked = slug(value, 'destination');
  if (isReservedSegment(checked)) throw new Error(`"${checked}" is reserved and cannot be a destination`);
  return checked;
};

const bookingReference = (reference: string): string => {
  if (!/^[A-Z0-9-]{4,32}$/.test(reference)) throw new Error('Invalid booking reference');
  return reference;
};

/** One builder per page type. A new page type is one new line here and one in `Route`. */
const TAILS: { readonly [K in RouteType]: (route: Extract<Route, { type: K }>) => string } = {
  home: () => '',
  destination: (route) => `/${destinationSlug(route.destination)}`,
  category: (route) => `/${destinationSlug(route.destination)}/${slug(route.category, 'category')}`,
  toursIndex: () => '/tours',
  tour: (route) => `/tours/${slug(route.slug, 'tour')}`,
  packages: () => '/packages',
  package: (route) => `/packages/${slug(route.slug, 'package')}`,
  attractionsIndex: () => '/attractions',
  attraction: (route) => `/attractions/${slug(route.slug, 'attraction')}`,
  guideIndex: () => '/guide',
  guideArticle: (route) => `/guide/${slug(route.slug, 'article')}`,
  guideTopic: (route) => `/guide/topics/${slug(route.topic, 'topic')}`,
  historyIndex: () => '/history',
  historyArticle: (route) => `/history/${slug(route.slug, 'article')}`,
  historyTopic: (route) => `/history/topics/${slug(route.topic, 'topic')}`,
  mapIndex: () => '/map',
  mapTheme: (route) => `/map/${slug(route.slug, 'map')}`,
  itinerariesIndex: () => '/itineraries',
  itinerary: (route) => `/itineraries/${slug(route.slug, 'itinerary')}`,
  audioIndex: () => '/audio-guide',
  audioStop: (route) => `/audio-guide/${slug(route.slug, 'audio stop')}`,
  guideProfile: (route) => `/guides/${slug(route.slug, 'guide')}`,
  reviews: () => '/reviews',
  planYourTrip: () => '/plan-your-trip',
  search: () => '/search',
  static: (route) => `/${route.page}`,
  legal: (route) => `/legal/${slug(route.slug, 'legal page')}`,
  booking: (route) => `/booking/${bookingReference(route.reference)}`,
};

const tail = <K extends RouteType>(route: Extract<Route, { type: K }>): string => TAILS[route.type as K](route);

/** The only place a public path is built. No trailing slash, lower case, one section prefix. */
export const pathFor = (section: SectionCode, route: Route): string => `/${section}${tail(route)}`;

/** Absolute URL with non-ASCII path segments percent-encoded, as sitemaps and hreflang need. */
export const absoluteUrl = (baseUrl: string, path: string): string => {
  const base = baseUrl.replace(/\/+$/, '');
  if (!path.startsWith('/')) throw new Error(`Path must start with "/": "${path}"`);
  return `${base}${encodeURI(path)}`;
};

/** The section a path belongs to, or null when it carries none. */
export const sectionOfPath = (pathname: string): SectionCode | null => {
  const first = pathname.split('/')[1] ?? '';
  return isSectionCode(first) ? first : null;
};
