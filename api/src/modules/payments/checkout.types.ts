import type { Logger } from 'pino';
import { z } from 'zod';
import type { SchedulesRepository } from '../availability';
import { isoDay, type BookedExtra, type BookedLevel, type BookingsRepository } from '../bookings';
import type { ToursRepository } from '../catalog';
import { couponCode, type CouponsRepository } from '../coupons';
import type { PaymentsConfig } from './payments.config';
import { PAYMENT_PROVIDERS, type PaymentsRepository } from './payments.types';
import type { ProviderHttpDeps } from './provider-http';

/** Everything the booking flow needs from outside. Tests pass in-memory stores and a pretend provider. */
export interface CheckoutDeps {
  readonly tours: ToursRepository;
  readonly schedules: SchedulesRepository;
  readonly bookings: BookingsRepository;
  readonly payments: PaymentsRepository;
  readonly coupons: CouponsRepository;
  readonly config: PaymentsConfig;
  readonly http: ProviderHttpDeps;
  /** Whether messages about a booking really go out on WhatsApp now, so the form never promises one that will not. */
  readonly writesOnWhatsapp: () => Promise<boolean>;
  readonly now: () => Date;
  readonly logger: Logger;
}

export const SECTIONS = ['en', 'ar', 'de', 'ru', 'eg'] as const;

/** What has a price: the tour, the day, who is going, what they add and the code they type. */
export const quoteBody = z.object({
  tourRef: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(80),
  date: isoDay,
  adults: z.number().int().min(1).max(50),
  children: z.number().int().min(0).max(20).default(0),
  extras: z
    .array(z.string().max(40))
    .max(8)
    .refine((ids) => new Set(ids).size === ids.length, 'An extra is chosen twice')
    .default([]),
  code: couponCode.optional(),
  level: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(40)
    .optional(),
});
export type QuoteRequest = z.infer<typeof quoteBody>;

/** What a visitor sends to book and pay. The price is worked out here; `expectedTotalMinor` is only what they saw. */
export const checkoutBody = quoteBody.extend({
  section: z.enum(SECTIONS),
  guideLanguage: z
    .string()
    .regex(/^[a-z]{2}$/)
    .optional(),
  provider: z.enum(PAYMENT_PROVIDERS),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{6,14}$/, 'Use the international form'),
  /** The visitor ticked the box to hear about this booking on WhatsApp. */
  whatsapp: z.boolean().default(false),
  pickup: z.string().trim().max(300).optional(),
  notes: z.string().trim().max(1000).default(''),
  /** The total the visitor was shown, in US cents. A price that changed meanwhile is refused, not charged. */
  expectedTotalMinor: z.number().int().min(1),
});
export type CheckoutRequest = z.infer<typeof checkoutBody>;

export interface CheckoutStarted {
  readonly reference: string;
  /** The secret half of the customer's link to the booking. */
  readonly token: string;
  /** The provider's payment page. */
  readonly url: string;
}

/** How long an unpaid booking keeps its place, and how long the payment page stays open inside that. */
export const HOLD_MINUTES = 40;
export const PAGE_MINUTES = 35;

/** A booking as its customer sees it through their link. No email, no phone, nothing about other bookings. */
export interface BookingView {
  readonly reference: string;
  readonly status: string;
  readonly paymentStatus: string;
  readonly tourRef: string;
  readonly title: string;
  readonly date: string;
  readonly startTime: string | null;
  readonly adults: number;
  readonly children: number;
  readonly totalMinor: number | null;
  readonly extras: readonly BookedExtra[];
  readonly level: BookedLevel | null;
  readonly discountMinor: number;
  readonly name: string;
  readonly section: string;
  readonly guideLanguage: string | null;
  readonly pickup: string | null;
  readonly holdExpiresAt: string;
  /** The trip is over and the booking was honoured, so the customer may rate it. */
  readonly reviewable: boolean;
}
