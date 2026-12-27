export type JsonLd = Readonly<Record<string, unknown>>;

const CONTEXT = 'https://schema.org';

/** Minor units to the decimal string schema.org expects. Our currencies all have two decimals. */
export const priceFromMinor = (minor: number): string => {
  if (!Number.isInteger(minor) || minor < 0) throw new Error('Price must be a non-negative integer in minor units');
  return (minor / 100).toFixed(2);
};

export interface Crumb {
  readonly name: string;
  readonly url: string;
}

export const breadcrumbList = (crumbs: readonly Crumb[]): JsonLd => ({
  '@context': CONTEXT,
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: crumb.url,
  })),
});

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

/** Null when there is nothing to mark up: an empty FAQPage is an error in validators. */
export const faqPage = (items: readonly FaqItem[]): JsonLd | null =>
  items.length
    ? {
        '@context': CONTEXT,
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }
    : null;

export interface WebSiteInput {
  readonly name: string;
  readonly url: string;
  readonly language: string;
  readonly organizationId: string;
}

/** The site itself, for the home page: it gives search engines the site name and ties it to the organisation. */
export const webSite = (input: WebSiteInput): JsonLd => ({
  '@context': CONTEXT,
  '@type': 'WebSite',
  '@id': `${input.url}#website`,
  name: input.name,
  url: input.url,
  inLanguage: input.language,
  publisher: { '@id': input.organizationId },
});

export interface OrganizationInput {
  /** One identifier for the organisation on every page, so other data can point at it. */
  readonly id?: string;
  readonly name: string;
  readonly url: string;
  readonly logoUrl: string;
  readonly sameAs?: readonly string[];
  readonly phone?: string;
  readonly languages?: readonly string[];
}

export const travelAgency = (input: OrganizationInput): JsonLd => ({
  '@context': CONTEXT,
  '@type': 'TravelAgency',
  '@id': input.id ?? `${input.url}#organization`,
  name: input.name,
  url: input.url,
  logo: input.logoUrl,
  ...(input.sameAs?.length ? { sameAs: input.sameAs } : {}),
  ...(input.phone
    ? {
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: input.phone,
          contactType: 'customer service',
          ...(input.languages?.length ? { availableLanguage: input.languages } : {}),
        },
      }
    : {}),
});

export interface RatingInput {
  /** Average of real, published reviews. */
  readonly value: number;
  readonly count: number;
}

/** A rating is emitted only when real reviews exist. An invented or empty rating is never written. */
const aggregateRating = (rating: RatingInput | undefined): JsonLd | undefined =>
  rating && rating.count > 0 && rating.value >= 1 && rating.value <= 5
    ? { '@type': 'AggregateRating', ratingValue: Number(rating.value.toFixed(1)), reviewCount: rating.count }
    : undefined;

export interface TourInput {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly images: readonly string[];
  /** Lowest price for the default party size and tier, in minor units. Left out until a real price is set. */
  readonly fromPriceMinor?: number;
  readonly currency: string;
  readonly organizationId: string;
  readonly rating?: RatingInput;
  /** Stops in visiting order. */
  readonly itinerary?: readonly { readonly name: string; readonly description?: string }[];
  readonly availableLanguages?: readonly string[];
}

/**
 * A tour as linked nodes: `TouristTrip` with the itinerary, and, once it has a real price, `Product` with its offer
 * (what search engines read for price and rating).
 */
export const tourGraph = (input: TourInput): JsonLd => {
  const rating = aggregateRating(input.rating);
  const images = input.images.length ? { image: input.images } : {};
  const trip: JsonLd = {
    '@type': 'TouristTrip',
    '@id': `${input.url}#trip`,
    name: input.name,
    description: input.description,
    url: input.url,
    ...images,
    provider: { '@id': input.organizationId },
    ...(input.availableLanguages?.length ? { availableLanguage: input.availableLanguages } : {}),
    ...(input.itinerary?.length
      ? {
          itinerary: {
            '@type': 'ItemList',
            itemListElement: input.itinerary.map((stop, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'TouristAttraction',
                name: stop.name,
                ...(stop.description ? { description: stop.description } : {}),
              },
            })),
          },
        }
      : {}),
  };
  // A Product with neither an offer nor a rating is invalid for search engines, and a placeholder price is worse
  // than none: the Product node appears only once a real price is set.
  if (input.fromPriceMinor === undefined) return { '@context': CONTEXT, '@graph': [trip] };
  const product: JsonLd = {
    '@type': 'Product',
    '@id': `${input.url}#product`,
    name: input.name,
    description: input.description,
    url: input.url,
    ...images,
    brand: { '@id': input.organizationId },
    offers: {
      '@type': 'Offer',
      url: input.url,
      price: priceFromMinor(input.fromPriceMinor),
      priceCurrency: input.currency,
      availability: 'https://schema.org/InStock',
      seller: { '@id': input.organizationId },
    },
    ...(rating ? { aggregateRating: rating } : {}),
  };
  return { '@context': CONTEXT, '@graph': [product, trip] };
};

export interface AttractionInput {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly images: readonly string[];
  readonly latitude?: number;
  readonly longitude?: number;
  /** schema.org opening hours text, e.g. `Mo-Su 09:00-18:00`. Only when verified. */
  readonly openingHours?: readonly string[];
  readonly isAccessibleForFree?: boolean;
}

export const touristAttraction = (input: AttractionInput): JsonLd => ({
  '@context': CONTEXT,
  '@type': 'TouristAttraction',
  name: input.name,
  description: input.description,
  url: input.url,
  image: input.images,
  ...(input.latitude !== undefined && input.longitude !== undefined
    ? { geo: { '@type': 'GeoCoordinates', latitude: input.latitude, longitude: input.longitude } }
    : {}),
  ...(input.openingHours?.length ? { openingHours: input.openingHours } : {}),
  ...(input.isAccessibleForFree !== undefined ? { isAccessibleForFree: input.isAccessibleForFree } : {}),
});

export interface ListEntry {
  readonly name: string;
  readonly url: string;
}

/** An ordered list of pages, for index and map pages. Null when there is nothing to list. */
export const itemList = (name: string, entries: readonly ListEntry[]): JsonLd | null =>
  entries.length === 0
    ? null
    : {
        '@context': CONTEXT,
        '@type': 'ItemList',
        name,
        numberOfItems: entries.length,
        itemListElement: entries.map((entry, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: entry.name,
          url: entry.url,
        })),
      };

export interface TripInput {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly organizationId: string;
  /** The days in order: each is a page of ours (a tour). No price is stated here: a plan has none of its own. */
  readonly days: readonly ListEntry[];
}

/** A suggested multi-day plan. Null when it has no days. */
export const touristTrip = (input: TripInput): JsonLd | null =>
  input.days.length === 0
    ? null
    : {
        '@context': CONTEXT,
        '@type': 'TouristTrip',
        name: input.name,
        description: input.description,
        url: input.url,
        provider: { '@id': input.organizationId },
        itinerary: {
          '@type': 'ItemList',
          numberOfItems: input.days.length,
          itemListElement: input.days.map((day, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: day.name,
            url: day.url,
          })),
        },
      };

export interface ArticleInput {
  readonly headline: string;
  readonly description: string;
  readonly url: string;
  readonly image?: string;
  readonly language: string;
  readonly publishedAt: string;
  readonly modifiedAt?: string;
  /** A named person. Left out when the organisation itself is the author. */
  readonly authorName?: string;
  readonly authorUrl?: string;
  readonly organizationId: string;
  /** The sources the article lists on the page. */
  readonly citations?: readonly { name: string; url: string }[];
}

export const article = (input: ArticleInput): JsonLd => ({
  '@context': CONTEXT,
  '@type': 'Article',
  headline: input.headline,
  description: input.description,
  mainEntityOfPage: input.url,
  inLanguage: input.language,
  datePublished: input.publishedAt,
  dateModified: input.modifiedAt ?? input.publishedAt,
  ...(input.image ? { image: input.image } : {}),
  author: input.authorName
    ? { '@type': 'Person', name: input.authorName, ...(input.authorUrl ? { url: input.authorUrl } : {}) }
    : { '@id': input.organizationId },
  publisher: { '@id': input.organizationId },
  ...(input.citations?.length
    ? { citation: input.citations.map((item) => ({ '@type': 'CreativeWork', name: item.name, url: item.url })) }
    : {}),
});

export interface AudioInput {
  readonly name: string;
  readonly description: string;
  /** The page the recording is played on. */
  readonly url: string;
  readonly contentUrl: string;
  readonly seconds: number;
  readonly language: string;
  readonly uploadedAt: string;
  readonly transcript: string;
  readonly organizationId: string;
}

/** A recording with everything it says. Free to hear, so it says so. */
export const audioObject = (input: AudioInput): JsonLd => ({
  '@context': CONTEXT,
  '@type': 'AudioObject',
  name: input.name,
  description: input.description,
  url: input.url,
  contentUrl: input.contentUrl,
  encodingFormat: 'audio/mpeg',
  duration: `PT${Math.floor(input.seconds / 60)}M${Math.round(input.seconds % 60)}S`,
  inLanguage: input.language,
  uploadDate: input.uploadedAt,
  transcript: input.transcript,
  isAccessibleForFree: true,
  publisher: { '@id': input.organizationId },
});

/** Safe to place inside a script tag: `<` can never close the tag early. */
export const serializeJsonLd = (data: JsonLd): string => JSON.stringify(data).replace(/</g, '\\u003c');
