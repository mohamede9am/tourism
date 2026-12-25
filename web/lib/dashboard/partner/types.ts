import type { BookingSource, BookingStatus } from '../types';

/** The same shapes the API answers. Every amount is in US cents. */
export interface NetTier {
  readonly upTo: number;
  readonly perPersonMinor: number;
}

/** What the partner charges on top for a level or an extra, by its id on the tour's prices. */
export interface AddOn {
  readonly kind: 'level' | 'extra';
  readonly id: string;
  readonly netMinor: number;
  readonly per: 'person' | 'party';
}

export interface RateBody {
  readonly itemRef: string;
  readonly itemTitle: string;
  readonly startsOn: string;
  readonly tiers: readonly NetTier[];
  readonly childPercent: number;
  readonly addOns: readonly AddOn[];
}

export interface PartnerRate extends RateBody {
  readonly id: string;
}

export interface PayoutBody {
  readonly forMonth: string;
  readonly paidOn: string;
  readonly amountMinor: number;
  readonly note: string;
}

export interface Payout extends PayoutBody {
  readonly id: string;
  readonly voidedAt?: string;
}

export interface AccountTrip {
  readonly bookingId: string;
  readonly reference: string;
  readonly date: string;
  readonly itemRef: string;
  readonly itemTitle: string;
  readonly partySize: number;
  readonly status: BookingStatus;
  readonly source: BookingSource;
  readonly level: { readonly id: string; readonly en: string; readonly ar: string } | null;
  readonly soldMinor: number | null;
  readonly netMinor: number | null;
  /** What the platform keeps: zero for a direct sale, `null` when its share was never entered. */
  readonly commissionMinor: number | null;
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
    readonly dueMinor: number;
    readonly leftMinor: number;
    readonly incomplete: number;
  };
}
