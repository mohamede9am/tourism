import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';

/** Booking platforms we publish on. Adding one is one word here; nothing else changes. */
export const CHANNELS = ['viator', 'booking', 'getyourguide', 'expedia'] as const;
export type Channel = (typeof CHANNELS)[number];

/** Where one of our tours stands on one platform. */
export const LISTING_STATUSES = ['draft', 'submitted', 'live', 'paused', 'rejected'] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];

export const listingInput = z.object({
  channel: z.enum(CHANNELS),
  /** Our own tour or package id. */
  itemRef: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(200),
  /** The platform's id for the listing, once it has one. */
  externalId: z.string().trim().max(80).optional(),
  url: z.string().url().max(500).optional(),
  status: z.enum(LISTING_STATUSES).default('draft'),
  /** What the platform keeps from each sale, as a percentage. */
  commissionPercent: z.number().min(0).max(60).optional(),
  /** When someone last looked at the listing on the platform. */
  lastCheckedAt: z.string().datetime().optional(),
  /** The platform sells this tour straight from our calendar. Off until someone turns it on. */
  connected: z.boolean().default(false),
  notes: z.string().trim().max(2000).default(''),
});
export type ListingInput = z.infer<typeof listingInput>;
export const listingPatch = listingInput.partial();
export type ListingPatch = z.infer<typeof listingPatch>;

export interface Listing extends ListingInput {
  readonly id: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface ListingFilter {
  readonly channel?: Channel | undefined;
  readonly status?: ListingStatus | undefined;
}

export type ChannelSummary = Readonly<Record<Channel, Readonly<Record<ListingStatus, number>>>>;

export interface ListingsRepository {
  create(input: ListingInput): Promise<Listing>;
  list(filter: ListingFilter, page: PageQuery): Promise<Page<Listing>>;
  findById(id: string): Promise<Listing | null>;
  update(id: string, patch: ListingPatch): Promise<Listing | null>;
  remove(id: string): Promise<boolean>;
  /** Every listing's channel and status, for the summary. */
  /** Every listing at once, for the work that goes on by itself. */
  all(): Promise<Listing[]>;
  statuses(): Promise<{ channel: Channel; status: ListingStatus }[]>;
}

/** Listings per platform and status, with every cell present so the dashboard needs no null checks. */
export const summarise = (rows: readonly { channel: Channel; status: ListingStatus }[]): ChannelSummary => {
  const empty = () =>
    Object.fromEntries(LISTING_STATUSES.map((status) => [status, 0])) as Record<ListingStatus, number>;
  const summary = Object.fromEntries(CHANNELS.map((channel) => [channel, empty()])) as Record<
    Channel,
    Record<ListingStatus, number>
  >;
  for (const row of rows) summary[row.channel][row.status] += 1;
  return summary;
};
