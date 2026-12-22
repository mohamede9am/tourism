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
  readonly itemTitle: string;
  readonly date: string;
  readonly endDate?: string;
  readonly partySize: number;
  readonly source: BookingSource;
  readonly status: BookingStatus;
  readonly totalMinor?: number;
  readonly pickup?: string;
  readonly notes: string;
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
