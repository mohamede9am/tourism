import type { Booking } from '../bookings';
import type { AccountTrip, MonthAccount, PartnerRate, Payout, TripCost } from './partner.types';

/** The price in force on the day of the trip: the latest one that had started by then. */
export const rateOn = (rates: readonly PartnerRate[], itemRef: string, date: string): PartnerRate | null =>
  rates
    .filter((rate) => rate.itemRef === itemRef && rate.startsOn <= date)
    .sort((one, other) => other.startsOn.localeCompare(one.startsOn))[0] ?? null;

type Party = Pick<Booking, 'itemRef' | 'date' | 'partySize' | 'online'>;

/** What the partner charges for a trip by the list, or null when the list does not cover it. */
export const netFor = (rates: readonly PartnerRate[], trip: Party): number | null => {
  const rate = rateOn(rates, trip.itemRef, trip.date);
  const tier = rate?.tiers.find(({ upTo }) => trip.partySize <= upTo);
  if (!rate || !tier) return null;
  // Only a booking made on the site says who is a child; one typed in by the team counts everyone as an adult.
  const children = trip.online?.children ?? 0;
  const child = Math.round((tier.perPersonMinor * rate.childPercent) / 100);
  return (trip.partySize - children) * tier.perPersonMinor + children * child;
};

const GOES_OUT: readonly Booking['status'][] = ['confirmed', 'completed'];

const sum = (values: readonly number[]): number => values.reduce((total, value) => total + value, 0);

export interface MonthFacts {
  readonly month: string;
  readonly bookings: readonly Booking[];
  readonly rates: readonly PartnerRate[];
  readonly costs: readonly TripCost[];
  readonly payouts: readonly Payout[];
}

/**
 * The account of a month: trips that start in it and are confirmed, and a cancelled one only when a cost was written
 * for it, since a partner may still charge for a car that was already sent.
 */
export const accountOf = ({ month, bookings, rates, costs, payouts }: MonthFacts): MonthAccount => {
  const byHand = new Map(costs.map((cost) => [cost.bookingId, cost]));
  const trips = bookings
    .filter(({ date }) => date.startsWith(month))
    .filter(({ id, status }) => GOES_OUT.includes(status) || (status === 'cancelled' && byHand.has(id)))
    .map((booking): AccountTrip => {
      const written = byHand.get(booking.id);
      const { id: bookingId, reference, date, itemRef, itemTitle, partySize, status } = booking;
      return {
        ...{ bookingId, reference, date, itemRef, itemTitle, partySize, status },
        // A cancelled trip brought nothing, whatever it had been sold for.
        soldMinor: status === 'cancelled' ? 0 : (booking.totalMinor ?? null),
        netMinor: written ? written.netMinor : netFor(rates, booking),
        byHand: Boolean(written),
        note: written?.note ?? '',
      };
    });
  const known = trips.filter(({ soldMinor, netMinor }) => soldMinor !== null && netMinor !== null);
  const netMinor = sum(trips.map((trip) => trip.netMinor ?? 0));
  const paidMinor = sum(payouts.filter(({ voidedAt }) => !voidedAt).map(({ amountMinor }) => amountMinor));
  return {
    month,
    trips,
    payouts,
    totals: {
      netMinor,
      paidMinor,
      dueMinor: netMinor - paidMinor,
      leftMinor: sum(known.map((trip) => (trip.soldMinor ?? 0) - (trip.netMinor ?? 0))),
      incomplete: trips.length - known.length,
    },
  };
};
