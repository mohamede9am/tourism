import type { Coupon } from './coupons.types';

/** The least a booking can cost after a discount: payment companies refuse a charge under half a dollar. */
export const LEAST_CHARGE_MINOR = 100;

export interface Asked {
  readonly tourRef: string;
  /** Today in Cairo. */
  readonly today: string;
  /** Bookings that hold a place with this code, paid or waiting to be. */
  readonly used: number;
}

/** Why a code does nothing here. One word for the visitor covers all of them, so codes cannot be fished for. */
export const accepts = (coupon: Coupon | null, { tourRef, today, used }: Asked): coupon is Coupon => {
  if (!coupon?.active) return false;
  if (coupon.endsOn && coupon.endsOn < today) return false;
  if (coupon.tourRefs.length > 0 && !coupon.tourRefs.includes(tourRef)) return false;
  return coupon.maxUses === undefined || used < coupon.maxUses;
};

/** What comes off the tour's own price, in whole US cents. Extras are never discounted: they are paid on to others. */
export const discountOn = (coupon: Coupon, tourMinor: number): number => {
  const off = coupon.kind === 'percent' ? Math.round((tourMinor * coupon.value) / 100) : coupon.value;
  return Math.max(Math.min(off, tourMinor - LEAST_CHARGE_MINOR), 0);
};
