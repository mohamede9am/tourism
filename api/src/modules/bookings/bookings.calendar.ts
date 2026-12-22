import { randomInt } from 'node:crypto';
import type { Booking, BookingSource } from './bookings.types';

export const MAX_CALENDAR_DAYS = 62;

const DAY_MS = 86_400_000;
const toTime = (day: string): number => Date.parse(`${day}T00:00:00Z`);
const toDay = (time: number): string => new Date(time).toISOString().slice(0, 10);

export const daysBetween = (from: string, to: string): number => Math.round((toTime(to) - toTime(from)) / DAY_MS) + 1;

/** Every day from `from` to `to`, both included. */
export const eachDay = (from: string, to: string): string[] =>
  Array.from({ length: Math.max(daysBetween(from, to), 0) }, (_, index) => toDay(toTime(from) + index * DAY_MS));

export interface CalendarDay {
  readonly date: string;
  readonly bookings: readonly Booking[];
  /** Guests on trips that are not cancelled. */
  readonly guests: number;
  readonly bySource: Readonly<Partial<Record<BookingSource, number>>>;
}

const coversDay = (booking: Booking, day: string): boolean =>
  booking.date <= day && day <= (booking.endDate ?? booking.date);

const summariseDay = (date: string, bookings: readonly Booking[]): CalendarDay => {
  const active = bookings.filter((booking) => booking.status !== 'cancelled');
  const bySource: Partial<Record<BookingSource, number>> = {};
  for (const booking of active) bySource[booking.source] = (bySource[booking.source] ?? 0) + 1;
  return { date, bookings, guests: active.reduce((sum, booking) => sum + booking.partySize, 0), bySource };
};

/** One entry per day of the range, empty days included. A package appears on each of its days. */
export const buildCalendar = (from: string, to: string, bookings: readonly Booking[]): CalendarDay[] =>
  eachDay(from, to).map((day) =>
    summariseDay(
      day,
      bookings.filter((booking) => coversDay(booking, day)),
    ),
  );

// No 0, O, 1, I or L: the code is read over the phone and typed into WhatsApp.
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

export const newReference = (): string =>
  `S-${Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')}`;
