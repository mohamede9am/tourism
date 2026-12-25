import type { BookingSource } from '../bookings';
import type { Channel } from '../integrations';

/** What a platform is refused, in our own words. Each protocol turns it into its own code. */
export const REFUSALS = [
  'unknown_product',
  'no_place',
  'party_too_large',
  'needs_adult',
  'unknown_reservation',
  'already_cancelled',
  'in_past',
] as const;
export type Refusal = (typeof REFUSALS)[number];

export class ChannelRefusal extends Error {
  constructor(
    readonly refusal: Refusal,
    /** The largest party the tour takes, when that is what was wrong. */
    readonly max?: number,
  ) {
    super(refusal);
  }
}

/** One call between us and a platform. It never holds a customer's name, number or address. */
export interface ChannelCall {
  readonly id: string;
  readonly at: string;
  readonly channel: Channel;
  /** `in`: the platform asked us. `out`: we told the platform. */
  readonly direction: 'in' | 'out';
  readonly call: string;
  readonly ok: boolean;
  /** Why it was refused or failed, as a short code. */
  readonly code?: string;
  readonly product?: string;
  /** Our own booking reference, when the call was about one. */
  readonly reference?: string;
  readonly ms: number;
}
export type NewChannelCall = Omit<ChannelCall, 'id'>;

export interface CallCount {
  readonly channel: Channel;
  readonly ok: number;
  readonly failed: number;
  readonly lastAt: string;
}

/** The free places we last told a platform about, by date. */
export type SentDays = Readonly<Record<string, number>>;

export interface ChannelsStore {
  log(entry: NewChannelCall): Promise<void>;
  /** The newest first. */
  recent(limit: number): Promise<ChannelCall[]>;
  counts(since: Date): Promise<CallCount[]>;
  sent(channel: Channel, product: string): Promise<SentDays>;
  saveSent(key: { channel: Channel; product: string }, days: SentDays): Promise<void>;
  /** The days a person closed by hand on a platform that is not connected, as `listingId|date`. */
  closedByHand(): Promise<ReadonlySet<string>>;
  markClosed(listingId: string, date: string): Promise<void>;
  unmarkClosed(listingId: string, date: string): Promise<void>;
}

/** Every platform is also a source a booking can have come from. */
export const sourceOf = (channel: Channel): BookingSource => channel;
