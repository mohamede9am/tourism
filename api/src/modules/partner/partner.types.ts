import { z } from 'zod';
import { isoDay, type BookedLevel, type Booking, type BookingSource } from '../bookings';

const cents = z.number().int().min(0).max(100_000_000);

/** One step of the partner's price list: a party of up to this many people costs this much a person, in US cents. */
const netTier = z.object({ upTo: z.number().int().min(1).max(50), perPersonMinor: cents.min(1) });
export type NetTier = z.infer<typeof netTier>;

/** What the partner charges on top for a level of the tour or for an extra, by the id it has on the tour's prices. */
const addOn = z.object({
  kind: z.enum(['level', 'extra']),
  id: z.string().trim().min(1).max(40),
  netMinor: cents,
  per: z.enum(['person', 'party']),
});
export type AddOn = z.infer<typeof addOn>;

/**
 * What the partner charges us for a tour or a package from a day onwards. A new price is a new entry with its own
 * day, so trips that went out before it keep the price they were agreed at.
 */
export const rateInput = z.object({
  itemRef: z.string().trim().min(1).max(80),
  itemTitle: z.string().trim().min(1).max(200),
  startsOn: isoDay,
  tiers: z
    .array(netTier)
    .min(1)
    .max(8)
    .refine((tiers) => tiers.every((tier, at) => at === 0 || tier.upTo > (tiers[at - 1]?.upTo ?? 0)), {
      message: 'Each step must cover a larger party',
    }),
  /** What the partner charges for a child, as a percentage of an adult. */
  childPercent: z.number().int().min(0).max(100).default(100),
  addOns: z.array(addOn).max(12).default([]),
});
export type RateInput = z.infer<typeof rateInput>;
export interface PartnerRate extends RateInput {
  readonly id: string;
}

/** The cost of one trip when it is not the list's: a discount, an extra stop, a fee for a late cancellation. */
export const costInput = z.object({ netMinor: cents, note: z.string().trim().max(300).default('') });
export type CostInput = z.infer<typeof costInput>;
export interface TripCost extends CostInput {
  readonly bookingId: string;
}

export const isoMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM');

/** Money handed to the partner, for the trips of a month. */
export const payoutInput = z.object({
  forMonth: isoMonth,
  paidOn: isoDay,
  amountMinor: cents.min(1),
  /** How it was sent and its receipt number, never an account number. */
  note: z.string().trim().max(200).default(''),
});
export type PayoutInput = z.infer<typeof payoutInput>;
export interface Payout extends PayoutInput {
  readonly id: string;
  /** A wrong entry is crossed out, never erased. */
  readonly voidedAt?: string;
}

/** One trip on the month's account. `null` is a number nobody has entered yet, and is shown as missing. */
export interface AccountTrip {
  readonly bookingId: string;
  readonly reference: string;
  readonly date: string;
  readonly itemRef: string;
  readonly itemTitle: string;
  readonly partySize: number;
  readonly status: Booking['status'];
  readonly source: BookingSource;
  readonly level: BookedLevel | null;
  readonly soldMinor: number | null;
  readonly netMinor: number | null;
  /** What the platform keeps of the sale: zero for a direct one, `null` when its share was never entered. */
  readonly commissionMinor: number | null;
  /** The cost was written for this trip by hand. */
  readonly byHand: boolean;
  readonly note: string;
}

export interface MonthAccount {
  readonly month: string;
  readonly trips: readonly AccountTrip[];
  readonly payouts: readonly Payout[];
  readonly totals: {
    readonly netMinor: number;
    readonly paidMinor: number;
    /** What is still owed to the partner. Below zero when more was paid than is owed. */
    readonly dueMinor: number;
    /** Sold less the partner's cost and the platform's share, where all are known. Payment fees stay in. */
    readonly leftMinor: number;
    /** Trips whose cost, selling price or platform share is missing. */
    readonly incomplete: number;
  };
}

export interface PartnerRepository {
  rates(): Promise<PartnerRate[]>;
  /** The price of one item from one day: saving the same day again corrects it. */
  saveRate(input: RateInput): Promise<PartnerRate>;
  removeRate(id: string): Promise<boolean>;
  costs(bookingIds: readonly string[]): Promise<TripCost[]>;
  saveCost(cost: TripCost): Promise<void>;
  removeCost(bookingId: string): Promise<void>;
  payouts(forMonth: string): Promise<Payout[]>;
  addPayout(input: PayoutInput): Promise<Payout>;
  voidPayout(id: string, at: Date): Promise<Payout | null>;
}
