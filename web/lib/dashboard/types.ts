/** Shapes the dashboard reads from the admin API. The API validates; these only describe. */
export const NOTE_CATEGORIES = [
  'general',
  'seo',
  'content',
  'partners',
  'pricing',
  'integrations',
  'bookings',
  'ideas',
] as const;
export type NoteCategory = (typeof NOTE_CATEGORIES)[number];

export interface Note {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly category: NoteCategory;
  readonly tags: readonly string[];
  readonly pinned: boolean;
  readonly shareWithAssistant: boolean;
  readonly updatedAt: string;
}

export const CHANNELS = ['viator', 'booking', 'getyourguide', 'expedia'] as const;
export type Channel = (typeof CHANNELS)[number];
export const LISTING_STATUSES = ['draft', 'submitted', 'live', 'paused', 'rejected'] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];

export interface Listing {
  readonly id: string;
  readonly channel: Channel;
  readonly itemRef: string;
  readonly title: string;
  readonly status: ListingStatus;
  readonly url?: string;
  readonly externalId?: string;
  readonly commissionPercent?: number;
  /** Sells straight from our calendar. */
  readonly connected: boolean;
  readonly notes: string;
  readonly updatedAt: string;
}

export type ChannelSummary = Readonly<Record<Channel, Readonly<Record<ListingStatus, number>>>>;

export const BOOKING_SOURCES = [
  'website',
  'whatsapp',
  'phone',
  'viator',
  'booking',
  'getyourguide',
  'expedia',
  'other',
] as const;
export type BookingSource = (typeof BOOKING_SOURCES)[number];
export const BOOKING_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export interface Booking {
  readonly id: string;
  readonly reference: string;
  readonly customerName: string;
  readonly customerPhone?: string;
  readonly itemKind: 'tour' | 'package';
  readonly itemRef: string;
  readonly itemTitle: string;
  readonly date: string;
  readonly endDate?: string;
  readonly partySize: number;
  readonly source: BookingSource;
  readonly status: BookingStatus;
  readonly totalMinor?: number;
  readonly pickup?: string;
  readonly notes: string;
  /** On a booking a platform made by itself. */
  readonly channel?: {
    readonly adults: number;
    readonly children: number;
    readonly guideLanguage?: string;
    readonly level?: { readonly en: string; readonly ar: string };
    readonly holdExpiresAt?: string;
  };
  /** Only on a booking made on the site. */
  readonly online?: {
    readonly section: string;
    readonly adults: number;
    readonly children: number;
    readonly guideLanguage?: string;
    readonly paymentStatus: 'unpaid' | 'paid' | 'refunded';
    readonly holdExpiresAt: string;
    readonly extras?: readonly { readonly en: string; readonly ar: string }[];
    readonly level?: { readonly en: string; readonly ar: string };
  };
}

export interface CalendarDay {
  readonly date: string;
  readonly bookings: readonly Booking[];
  readonly guests: number;
  readonly bySource: Readonly<Partial<Record<BookingSource, number>>>;
}

export interface Page<T> {
  readonly items: readonly T[];
  readonly total: number;
}

export interface KnowledgeSection {
  readonly key: string;
  readonly title: string;
  readonly items: readonly { title: string; text: string }[];
}

/** One colour per booking source, so the calendar reads at a glance. Tailwind classes, not hex. */
export const SOURCE_DOT: Readonly<Record<BookingSource, string>> = {
  website: 'bg-primary',
  whatsapp: 'bg-whatsapp',
  phone: 'bg-ink',
  viator: 'bg-gold',
  booking: 'bg-sky-600',
  getyourguide: 'bg-orange-500',
  expedia: 'bg-violet-600',
  other: 'bg-muted',
};

export const TOUR_SECTIONS = ['en', 'ar'] as const;
export type TourSection = (typeof TOUR_SECTIONS)[number];
export const TOUR_STATUSES = ['draft', 'published'] as const;
export type TourStatus = (typeof TOUR_STATUSES)[number];

export interface TourStop {
  readonly time?: string;
  readonly minutes?: number;
  readonly kind: 'pickup' | 'visit' | 'meal' | 'dropoff';
  readonly attractionId?: string;
  readonly name: string;
  readonly description: string;
}

export interface TourText {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly metaDescription?: string;
  readonly highlights: readonly string[];
  readonly itinerary: readonly TourStop[];
  readonly included: readonly string[];
  readonly excluded: readonly string[];
  readonly pickup: string;
  readonly faq: readonly { question: string; answer: string }[];
}

export interface CatalogTour {
  readonly id: string;
  readonly ref: string;
  readonly status: TourStatus;
  readonly durationHours: number;
  readonly guideLanguages: readonly string[];
  /** US cents. Absent until a real price is entered. */
  readonly fromPriceMinor?: number;
  readonly texts: Readonly<Partial<Record<string, TourText>>>;
  readonly updatedAt: string;
}

export interface PlaceText {
  readonly slug: string;
  readonly name: string;
  readonly title: string;
  readonly summary: string;
}

export interface CatalogPlace {
  readonly id: string;
  readonly ref: string;
  readonly status: TourStatus;
  readonly latitude?: number;
  readonly longitude?: number;
  readonly themeIds: readonly string[];
  readonly sources: readonly { label: string; labelAr?: string; url: string }[];
  readonly texts: Readonly<Partial<Record<string, PlaceText>>>;
}

export const LEAD_STATUSES = ['new', 'answered', 'booked', 'lost'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

/** A visitor's request, recorded before WhatsApp opened. It holds no name and no phone number. */
export interface Lead {
  readonly id: string;
  readonly code: string;
  readonly kind: 'tour' | 'package' | 'plan';
  readonly section: string;
  readonly subject?: string;
  readonly pageRef: string;
  readonly date?: string;
  readonly days?: number;
  readonly adults: number;
  readonly children: number;
  readonly interests: readonly string[];
  readonly guideLanguage?: string;
  readonly notes: string;
  readonly status: LeadStatus;
  readonly staffNote: string;
  readonly createdAt: string;
}

/** One step of a tour's price list: a party of up to this many people pays this much per adult, in US cents. */
export interface PriceTier {
  readonly upTo: number;
  readonly perPersonMinor: number;
}

export interface ScheduleException {
  readonly date: string;
  readonly closed: boolean;
  readonly parties?: number;
  readonly pricePercent?: number;
}

export interface DayTag {
  readonly weekdays: readonly number[];
  readonly en: string;
  readonly ar: string;
}

/** Something a visitor can add while booking, in US cents. */
export interface ScheduleExtra {
  readonly id: string;
  readonly en: string;
  readonly ar: string;
  readonly priceMinor: number;
  readonly per: 'person' | 'party';
}

/** A way to take the tour, over the price list. The first is the list itself. */
export interface ScheduleLevel {
  readonly id: string;
  readonly en: string;
  readonly ar: string;
  readonly includesEn: readonly string[];
  readonly includesAr: readonly string[];
  readonly addPerPersonMinor: number;
  readonly suggested: boolean;
}

/** When a tour runs and what it costs. The same shape the API saves. */
export interface TourSchedule {
  readonly enabled: boolean;
  readonly weekdays: readonly number[];
  readonly partiesPerDay: number;
  readonly maxPartySize: number;
  readonly cutoffHours: number;
  readonly horizonDays: number;
  readonly startTime: string;
  readonly priceTiers: readonly PriceTier[];
  readonly childPercent: number;
  readonly dayTags: readonly DayTag[];
  readonly exceptions: readonly ScheduleException[];
  readonly extras: readonly ScheduleExtra[];
  readonly levels: readonly ScheduleLevel[];
}

export interface ScheduleDay {
  readonly date: string;
  readonly state: string;
  readonly parties: number;
  readonly taken: number;
}

export const PAYMENT_STATUSES = ['created', 'paid', 'expired', 'failed', 'refunded', 'mismatch'] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export interface Payment {
  readonly id: string;
  readonly bookingReference: string;
  readonly provider: 'stripe' | 'kashier';
  readonly status: PaymentStatus;
  readonly amountMinor: number;
  readonly chargeMinor: number;
  readonly chargeCurrency: 'USD' | 'EGP';
  readonly note?: string;
  readonly createdAt: string;
}

export interface ProviderStatus {
  readonly provider: 'stripe' | 'kashier';
  readonly usable: boolean;
  readonly missing: readonly string[];
  readonly mode: 'sandbox' | 'live' | null;
  readonly chargeCurrency: 'USD' | 'EGP';
}

export const REVIEW_STATUSES = ['pending', 'published', 'hidden'] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export interface AdminReview {
  readonly id: string;
  readonly tourRef: string;
  readonly rating: number;
  readonly text: string;
  readonly authorName: string;
  readonly language: string;
  readonly tripDate?: string;
  readonly source: 'verified' | 'imported';
  readonly sourceName?: string;
  readonly sourceUrl?: string;
  readonly bookingReference?: string;
  readonly status: ReviewStatus;
  readonly reply: string;
  readonly createdAt: string;
}

/** A question a visitor asked the site's assistant, counted across everyone who asked it. */
export interface VisitorQuestion {
  readonly id: string;
  readonly section: string;
  readonly question: string;
  readonly answered: boolean;
  readonly mode: 'model' | 'search';
  readonly topPath?: string;
  readonly count: number;
  readonly firstAskedAt: string;
  readonly lastAskedAt: string;
}
