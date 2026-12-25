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
  /** The customer agreed to hear about this booking on WhatsApp. Nobody is written to without it. */
  whatsapp: z.boolean().optional(),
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

export const PAYMENT_STATES = ['unpaid', 'paid', 'refunded'] as const;
export type PaymentState = (typeof PAYMENT_STATES)[number];

/** An extra as it was sold: its words and price stay what the customer paid, whatever the tour offers later. */
export interface BookedExtra {
  readonly id: string;
  readonly en: string;
  readonly ar: string;
  readonly totalMinor: number;
}

/** The level a tour was sold at, in the words it had then. */
export interface BookedLevel {
  readonly id: string;
  readonly en: string;
  readonly ar: string;
}

/** What a booking that arrived by itself from a platform carries on top of the booking itself. */
export interface ChannelDetails {
  readonly adults: number;
  readonly children: number;
  readonly level?: BookedLevel;
  readonly guideLanguage?: string;
  /** Until when a place the platform holds, but has not sold yet, is kept. */
  readonly holdExpiresAt?: string;
  /** What the platform keeps of the sale, as it was when the booking came. */
  readonly commissionPercent?: number;
}

/** What a booking may be made with, beyond what a person can type. */
export interface BookingOrigin {
  readonly online?: OnlineDetails;
  readonly channel?: ChannelDetails;
}

/** What a booking made on the website carries on top of the booking itself. One typed in by the team has none. */
export interface OnlineDetails {
  /** The section the visitor booked in: the language of the messages they get. */
  readonly section: string;
  readonly adults: number;
  readonly children: number;
  readonly guideLanguage?: string;
  readonly extras?: readonly BookedExtra[];
  readonly level?: BookedLevel;
  /** The discount code used, and what it took off in US cents. */
  readonly code?: string;
  readonly discountMinor?: number;
  /** Until when an unpaid booking keeps its place. After that the day is offered to others again. */
  readonly holdExpiresAt: string;
  /** The secret half of the customer's link to their booking. Never listed and never logged. */
  readonly accessToken: string;
  readonly paymentStatus: PaymentState;
  readonly paidAt?: string;
}

/** A change the booking flow makes by itself: a payment arrived, a hold ran out. */
export interface BookingChange {
  readonly status?: BookingStatus;
  readonly online?: Partial<OnlineDetails>;
  readonly channel?: Partial<ChannelDetails>;
}

export interface Booking extends BookingInput {
  readonly online?: OnlineDetails;
  readonly channel?: ChannelDetails;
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

/** What a discount code brought: bookings that were paid for, never ones left halfway. */
export interface CodeResult {
  readonly bookings: number;
  readonly guests: number;
  readonly totalMinor: number;
  readonly discountMinor: number;
}

export interface BookingsRepository {
  /** Bookings holding a place with this code right now: paid ones, and ones still inside their hold. */
  holdingCode(code: string, now: Date): Promise<number>;
  byCode(): Promise<ReadonlyMap<string, CodeResult>>;
  /** Bookings started on the site since then, whatever came of them. Newest first. */
  startedOnline(since: Date): Promise<Booking[]>;
  /** Runs work for one key at a time, so counting the places of a day and taking one cannot be interleaved. */
  inTurn<T>(key: string, work: () => Promise<T>): Promise<T>;
  create(input: BookingInput, reference: string, origin?: BookingOrigin): Promise<Booking>;
  findByReference(reference: string): Promise<Booking | null>;
  /** The booking a platform knows by its own number: the latest one, and one still standing before a cancelled one. */
  findByExternal(source: BookingSource, externalReference: string): Promise<Booking | null>;
  /** Bookings of one tour or package whose days touch the range, oldest booking first. */
  forItem(itemRef: string, from: string, to: string): Promise<Booking[]>;
  settle(id: string, change: BookingChange): Promise<Booking | null>;
  list(filter: BookingFilter, page: PageQuery): Promise<Page<Booking>>;
  findById(id: string): Promise<Booking | null>;
  /** Bookings made or changed since then, whatever changed. */
  changedSince(since: Date): Promise<Booking[]>;
  update(id: string, patch: BookingPatch): Promise<Booking | null>;
  /** Bookings whose days touch the range, earliest first. Cancelled ones included: the calendar greys them. */
  between(from: string, to: string): Promise<Booking[]>;
}

/** Whether a booking keeps its place on the day: confirmed, or waiting with a hold that has not run out. */
export const holdsPlace = (booking: Booking, now: Date): boolean => {
  if (booking.status === 'cancelled') return false;
  if (booking.status === 'pending' && booking.channel?.holdExpiresAt) {
    return Date.parse(booking.channel.holdExpiresAt) > now.getTime();
  }
  if (booking.status !== 'pending' || !booking.online) return true;
  return booking.online.paymentStatus === 'paid' || Date.parse(booking.online.holdExpiresAt) > now.getTime();
};

/**
 * People who began to pay and stopped, from the bookings made on the site, newest first. One line for each person,
 * about their last try; nobody who paid in the end, and nobody who is still inside their hold.
 */
export const leftHalfway = (newestFirst: readonly Booking[], now: Date): Booking[] => {
  const whoIs = ({ customerEmail, customerPhone, id }: Booking) => customerEmail?.toLowerCase() ?? customerPhone ?? id;
  const settled = new Set(newestFirst.filter((item) => holdsPlace(item, now)).map(whoIs));
  return newestFirst.filter((item) => {
    const who = whoIs(item);
    if (settled.has(who) || item.online?.paymentStatus !== 'unpaid') return false;
    settled.add(who);
    return true;
  });
};

/** A booking as the dashboard may see it: everything but the customer's secret link. */
export const withoutToken = (booking: Booking): Booking => {
  if (!booking.online) return booking;
  const { accessToken: _hidden, ...online } = booking.online;
  void _hidden;
  return { ...booking, online: { ...online, accessToken: '' } };
};
