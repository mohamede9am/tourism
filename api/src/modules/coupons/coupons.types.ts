import { z } from 'zod';
import { isoDay } from '../bookings';

/** Read out loud and typed by hand, so capitals and digits only. */
export const couponCode = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9]{3,24}$/, 'Use 3 to 24 letters and digits');

const fields = z.object({
  code: couponCode,
  /** Who brings the bookings: a creator, a hotel, a campaign. The report is read by this name. */
  source: z.string().trim().min(2).max(80),
  kind: z.enum(['percent', 'amount']),
  /** Per cent off, or US cents off. */
  value: z.number().int().min(1).max(1_000_000),
  /** The last day it can be used, in Cairo. Absent: until it is switched off. */
  endsOn: isoDay.optional(),
  /** Bookings it can be used for. Absent: any number. */
  maxUses: z.number().int().min(1).max(100_000).optional(),
  /** Tours it is for. Empty: all of them. */
  tourRefs: z.array(z.string().max(80)).max(50).default([]),
  active: z.boolean().default(true),
});

const percentFits = ({ kind, value }: { kind: string; value: number }): boolean => kind !== 'percent' || value <= 90;

export const couponInput = fields.refine(percentFits, { message: 'At most 90 per cent', path: ['value'] });
export type CouponInput = z.infer<typeof couponInput>;

/** The code itself never changes once made: bookings carry it. */
export const couponChange = fields.omit({ code: true }).refine(percentFits, {
  message: 'At most 90 per cent',
  path: ['value'],
});
export type CouponChange = z.infer<typeof couponChange>;

export interface Coupon extends CouponInput {
  readonly createdAt: string;
}

export class CodeTaken extends Error {}

export interface CouponsRepository {
  create(input: CouponInput): Promise<Coupon>;
  /** Replaces everything but the code: a field left out is taken off. */
  replace(code: string, change: CouponChange): Promise<Coupon | null>;
  find(code: string): Promise<Coupon | null>;
  list(): Promise<Coupon[]>;
}
