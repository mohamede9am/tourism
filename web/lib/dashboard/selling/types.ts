export interface CouponResults {
  readonly bookings: number;
  readonly guests: number;
  readonly totalMinor: number;
  readonly discountMinor: number;
}

/** A discount code and what it brought. The same shape the API answers. */
export interface Coupon {
  readonly code: string;
  readonly source: string;
  readonly kind: 'percent' | 'amount';
  readonly value: number;
  readonly endsOn?: string;
  readonly maxUses?: number;
  readonly tourRefs: readonly string[];
  readonly active: boolean;
  readonly results: CouponResults;
}

export type CouponBody = Omit<Coupon, 'results'>;
