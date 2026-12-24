import { addDays, cairoClock } from '../../infra/days';
import type { Booking } from '../bookings';
import type { Kind } from './messaging.types';

/** The team promised these times (docs/engineering/03-hena-integration.md), in minutes after midnight in Cairo. */
const REMIND_AFTER = 18 * 60;
const REVIEW_AFTER = 11 * 60;

/** Customers who came to us. A platform's customers are messaged by the platform, under its own rules. */
const OURS: readonly string[] = ['website', 'whatsapp', 'phone', 'other'];

/** Whether we may write to them at all: they agreed to WhatsApp, left a number, and are ours to write to. */
const reachable = ({ whatsapp, customerPhone, source }: Booking): boolean =>
  Boolean(whatsapp && customerPhone && OURS.includes(source));

interface Moment {
  readonly today: string;
  readonly minutes: number;
}

const lastDay = ({ date, endDate }: Booking): string => endDate ?? date;

/**
 * Whether a booking calls for a message at this moment, from the booking alone. The same question is asked when the
 * message is written down and again just before it goes, so a trip cancelled in between is not reminded about.
 * Confirmations, cancellations and reviews carry the customer's own page or follow from it, so they belong to bookings
 * made on the site; one the team typed gets the reminder only.
 */
const DUE: Readonly<Record<Kind, (booking: Booking, moment: Moment) => boolean>> = {
  booking_confirmed: (booking, { today }) =>
    Boolean(booking.online) && booking.status === 'confirmed' && booking.date >= today,
  trip_reminder: (booking, { today, minutes }) =>
    booking.status === 'confirmed' &&
    booking.date === addDays(today, 1) &&
    minutes >= REMIND_AFTER &&
    // Someone who booked this evening has just read all of it.
    !(
      cairoClock(new Date(booking.createdAt)).day === today &&
      cairoClock(new Date(booking.createdAt)).minutes >= REMIND_AFTER
    ),
  review_request: (booking, { today, minutes }) =>
    Boolean(booking.online) &&
    ['confirmed', 'completed'].includes(booking.status) &&
    lastDay(booking) === addDays(today, -1) &&
    minutes >= REVIEW_AFTER,
  booking_cancelled: (booking, { today }) =>
    Boolean(booking.online) && booking.status === 'cancelled' && booking.date >= today,
};

export const isDue = (kind: Kind, booking: Booking, now: Date): boolean => {
  const { day: today, minutes } = cairoClock(now);
  return reachable(booking) && DUE[kind](booking, { today, minutes });
};
