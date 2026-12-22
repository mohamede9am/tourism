import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';

/** How the customer reached us. The calendar shows it on every booking. */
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

/** A calendar day as written, with no time zone: the trip happens on that date in Cairo. */
export const isoDay = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD')
  .refine((value) => !Number.isNaN(Date.parse(`${value}T00:00:00Z`)), 'Not a real date');

const fields = z.object({
  customerName: z.string().trim().min(1).max(120),
  /** International form, digits only after an optional plus. */
  customerPhone: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{6,14}$/, 'Use the international form')
    .optional(),
  customerEmail: z.string().trim().email().max(200).optional(),
  itemKind: z.enum(['tour', 'package']),
  itemRef: z.string().trim().min(1).max(80),
  itemTitle: z.string().trim().min(1).max(200),
  date: isoDay,
  /** Last day of a package. Absent for a day tour. */
  endDate: isoDay.optional(),
  partySize: z.number().int().min(1).max(50),
  source: z.enum(BOOKING_SOURCES),
  status: z.enum(BOOKING_STATUSES).default('pending'),
  /** Total in US cents. */
  totalMinor: z.number().int().min(0).optional(),
  /** The platform's own booking number when the booking came from one. */
  externalReference: z.string().trim().max(80).optional(),
  pickup: z.string().trim().max(300).optional(),
  notes: z.string().trim().max(2000).default(''),
});

const endsAfterStart = (value: { date?: string | undefined; endDate?: string | undefined }): boolean =>
  !value.date || !value.endDate || value.endDate >= value.date;

export const bookingInput = fields.refine(endsAfterStart, { message: 'endDate is before date', path: ['endDate'] });
export type BookingInput = z.infer<typeof bookingInput>;
export const bookingPatch = fields
  .partial()
  .refine(endsAfterStart, { message: 'endDate is before date', path: ['endDate'] });
export type BookingPatch = z.infer<typeof bookingPatch>;

export interface Booking extends BookingInput {
  readonly id: string;
  /** Short code the customer and the team quote, e.g. S-7KQ2MD. */
  readonly reference: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface BookingFilter {
  readonly status?: BookingStatus | undefined;
  readonly source?: BookingSource | undefined;
}

export interface BookingsRepository {
  create(input: BookingInput, reference: string): Promise<Booking>;
  list(filter: BookingFilter, page: PageQuery): Promise<Page<Booking>>;
  findById(id: string): Promise<Booking | null>;
  update(id: string, patch: BookingPatch): Promise<Booking | null>;
  /** Bookings whose days touch the range, earliest first. Cancelled ones included: the calendar greys them. */
  between(from: string, to: string): Promise<Booking[]>;
}
