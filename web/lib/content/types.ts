import type { SectionCode } from '@siyaha/seo-core';

/** One value per section. A missing key means that section has no published version. */
export type PerSection<T> = Partial<Record<SectionCode, T>>;

export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

export interface Destination {
  readonly id: string;
  readonly updatedAt: string;
  readonly t: PerSection<{ slug: string; name: string; title: string; intro: string }>;
}

export interface Category {
  readonly id: string;
  readonly destinationId: string;
  readonly updatedAt: string;
  readonly t: PerSection<{ slug: string; name: string; title: string; intro: string }>;
}

export type StopKind = 'pickup' | 'visit' | 'meal' | 'dropoff';

export interface ItineraryStop {
  /** Local start time as HH:MM. Approximate until the booking is confirmed. */
  readonly time?: string;
  /** Time spent at the stop, in minutes. */
  readonly minutes?: number;
  readonly kind?: StopKind;
  /** The attraction visited here. It gives the stop its link and its point on the route map. */
  readonly attractionId?: string;
  readonly name: string;
  readonly description: string;
}

export interface SourceLink {
  readonly label: string;
  /** The label in Arabic, when it has been written. The English one is shown until then. */
  readonly labelAr?: string;
  readonly url: string;
}

/** A themed map: a named set of attractions shown together. */
export interface MapTheme {
  readonly id: string;
  readonly updatedAt: string;
  readonly t: PerSection<{ slug: string; name: string; title: string; intro: string }>;
}

/** A suggested plan for a stay: one existing tour per day, in order. It adds no price and no schedule of its own. */
export interface Itinerary {
  readonly id: string;
  readonly updatedAt: string;
  readonly dayTourIds: readonly string[];
  readonly t: PerSection<{ slug: string; name: string; title: string; intro: string }>;
}

/** A page that is the same kind of thing in every section: about, contact, questions. */
export interface StaticPage {
  readonly id: 'about' | 'contact' | 'faq' | 'privacy';
  readonly updatedAt: string;
  readonly t: PerSection<{
    name: string;
    title: string;
    description: string;
    paragraphs: readonly string[];
    faq: readonly FaqEntry[];
  }>;
}

export interface TourText {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  /** A search-result description of at most 160 characters, for when the summary is longer than that. */
  readonly metaDescription?: string;
  readonly highlights: readonly string[];
  readonly itinerary: readonly ItineraryStop[];
  readonly included: readonly string[];
  readonly excluded: readonly string[];
  readonly pickup: string;
  readonly faq: readonly FaqEntry[];
}

export interface Tour {
  readonly id: string;
  readonly destinationId: string;
  readonly categoryIds: readonly string[];
  readonly attractionIds: readonly string[];
  readonly durationHours: number;
  /** BCP 47 codes of the languages a guide is available in. */
  readonly guideLanguages: readonly string[];
  /** Lowest price in US cents. Absent until the partner's net rate sets a real price. */
  readonly fromPriceMinor?: number;
  readonly updatedAt: string;
  readonly t: PerSection<TourText>;
}

export interface AttractionFact {
  readonly label: string;
  readonly value: string;
}

export interface Attraction {
  readonly id: string;
  readonly destinationId: string;
  /** The larger site this monument stands on, when it is one part of a place the tours visit. */
  readonly partOf?: string;
  /** Places that stand inside this one or on top of it. A tour that visits any of them passes through this place. */
  readonly holds?: readonly string[];
  readonly latitude?: number;
  readonly longitude?: number;
  /** Themed maps this place appears on. */
  readonly themeIds: readonly string[];
  /** Where the description comes from. Shown on the page. */
  readonly sources: PerSection<readonly SourceLink[]>;
  /** When opening hours were last read, and who publishes them. Shown on the page. */
  readonly verified?: {
    readonly at: string;
    readonly source: string;
    readonly sourceAr?: string;
    readonly sourceDe?: string;
  };
  readonly updatedAt: string;
  readonly t: PerSection<{
    slug: string;
    name: string;
    title: string;
    summary: string;
    body: readonly string[];
    facts: readonly AttractionFact[];
    /** What to see, tickets and hours, how to visit: each under its own heading, with figures where they help. */
    sections?: readonly ArticleSection[];
    faq: readonly FaqEntry[];
  }>;
}

/** A figure inside an article. Every number in one must be covered by the article's sources. */
export type Infographic =
  | {
      readonly type: 'timeline';
      readonly title: string;
      readonly items: readonly { label: string; period: string; note?: string }[];
    }
  | {
      readonly type: 'bars';
      readonly title: string;
      readonly unit: string;
      readonly items: readonly { label: string; value: number }[];
    }
  | { readonly type: 'stats'; readonly title: string; readonly items: readonly { value: string; label: string }[] }
  | { readonly type: 'steps'; readonly title: string; readonly items: readonly { title: string; text: string }[] }
  | {
      /** Pyramid outlines drawn to scale by height. */
      readonly type: 'silhouettes';
      readonly title: string;
      readonly unit: string;
      readonly items: readonly { label: string; value: number }[];
    }
  | {
      /** The seven days with their hours; `late` marks the days that differ. */
      readonly type: 'week';
      readonly title: string;
      readonly caption?: string;
      readonly items: readonly { day: string; hours: string; late?: boolean; note?: string }[];
    }
  | {
      /** A low and a high for each month, drawn as twelve bars on one scale: temperatures through the year. */
      readonly type: 'months';
      readonly title: string;
      readonly unit: string;
      readonly caption?: string;
      readonly items: readonly { label: string; low: number; high: number }[];
    }
  | {
      /**
       * A few places drawn where they are, to scale, with lines between them. Each line shows the straight-line
       * distance, worked out from the coordinates. East is on the right in every language.
       */
      readonly type: 'map';
      readonly title: string;
      readonly caption?: string;
      readonly items: readonly { label: string; lat: number; lng: number; note?: string }[];
      /** Lines between places, by their position in `items`. */
      readonly routes: readonly { from: number; to: number; label?: string }[];
    }
  | {
      readonly type: 'table';
      readonly title: string;
      readonly columns: readonly string[];
      /** One row per line; the first cell names the row. */
      readonly rows: readonly (readonly string[])[];
    };

export interface ArticleSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly figures?: readonly Infographic[];
}

export type HotelTier = 'comfort' | 'pyramidsView' | 'deluxe' | 'luxury';

export interface Package {
  readonly id: string;
  readonly destinationId: string;
  readonly days: number;
  readonly nights: number;
  /** Tours this package is built from, in order. */
  readonly tourIds: readonly string[];
  /** The tour run on each day, in day order; null for a day without one (arrival, departure, free day). */
  readonly dayTourIds: readonly (string | null)[];
  /** Hotel tiers offered, each with its lowest price per person in US cents once a real price exists. */
  readonly tiers: readonly { readonly tier: HotelTier; readonly fromPriceMinor?: number }[];
  readonly updatedAt: string;
  readonly t: PerSection<{
    slug: string;
    title: string;
    summary: string;
    /** A search-result description of at most 160 characters, for when the summary is longer than that. */
    metaDescription?: string;
    itinerary: readonly { title: string; description: string }[];
    included: readonly string[];
    excluded: readonly string[];
    faq: readonly FaqEntry[];
  }>;
}

export interface Article {
  readonly id: string;
  readonly kind: 'guide' | 'history';
  /** Topics this article is filed under. */
  readonly topicIds: readonly string[];
  /** The places this article is about. They link the article to their pages, and their pages to it. */
  readonly attractionIds: readonly string[];
  /** The tour this article sells. Required: an article without one is not published. */
  readonly primaryTourId: string;
  /** A named writer. Left out when the editorial team wrote the article, which is then credited to the brand. */
  readonly author?: string;
  /** The series this article is part of and its place in it. Part 0 is the page that introduces the series. */
  readonly series?: { readonly id: string; readonly part: number };
  readonly publishedAt: string;
  readonly updatedAt: string;
  readonly t: PerSection<{
    slug: string;
    title: string;
    description: string;
    /** The direct answer shown first, in about 50 words. */
    answer: string;
    sections: readonly ArticleSection[];
    sources: readonly { label: string; url: string }[];
    faq: readonly FaqEntry[];
  }>;
}

/** Articles meant to be read in order, such as the battles of the Prophet one by one. */
export interface Series {
  readonly id: string;
  readonly t: PerSection<{ name: string }>;
}

/** A subject that groups articles of one kind, with its own page. */
export interface Topic {
  readonly id: string;
  readonly kind: Article['kind'];
  readonly updatedAt: string;
  readonly t: PerSection<{ slug: string; name: string; title: string; intro: string }>;
}
