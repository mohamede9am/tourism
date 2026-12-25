import type { Booking } from '../bookings';
import { CHANNELS, type Channel, type Listing } from '../integrations';
import type { AccountTrip, AddOn, MonthAccount, PartnerRate, Payout, TripCost } from './partner.types';

/** The price in force on the day of the trip: the latest one that had started by then. */
export const rateOn = (rates: readonly PartnerRate[], itemRef: string, date: string): PartnerRate | null =>
  rates
    .filter((rate) => rate.itemRef === itemRef && rate.startsOn <= date)
    .sort((one, other) => other.startsOn.localeCompare(one.startsOn))[0] ?? null;

type Party = Pick<Booking, 'itemRef' | 'date' | 'partySize' | 'online' | 'channel'>;

/** What was sold on top of the tour itself, or null when the partner's price for one of them was never entered. */
const addOnsFor = (list: readonly AddOn[], { online, channel, partySize }: Party): number | null => {
  const level = online?.level ?? channel?.level;
  const sold = [
    ...(level ? [{ kind: 'level', id: level.id }] : []),
    ...(online?.extras ?? []).map(({ id }) => ({ kind: 'extra', id })),
  ];
  const prices = sold.map(({ kind, id }) => list.find((item) => item.kind === kind && item.id === id));
  return prices.reduce<number | null>((total, price) => {
    if (total === null || !price) return null;
    return total + price.netMinor * (price.per === 'person' ? partySize : 1);
  }, 0);
};

/** What the partner charges for a trip by the list, or null when the list does not cover it. */
export const netFor = (rates: readonly PartnerRate[], trip: Party): number | null => {
  const rate = rateOn(rates, trip.itemRef, trip.date);
  const tier = rate?.tiers.find(({ upTo }) => trip.partySize <= upTo);
  const addOns = rate ? addOnsFor(rate.addOns, trip) : null;
  if (!rate || !tier || addOns === null) return null;
  // Only a booking that came by itself says who is a child; one typed in by the team counts everyone as an adult.
  const children = trip.online?.children ?? trip.channel?.children ?? 0;
  const child = Math.round((tier.perPersonMinor * rate.childPercent) / 100);
  return (trip.partySize - children) * tier.perPersonMinor + children * child + addOns;
};

/** The platform's share of a sale, by what it was when the booking came, or by what the listing says today. */
export const commissionFor = (listings: readonly Listing[], booking: Booking): number | null => {
  if (!(CHANNELS as readonly string[]).includes(booking.source)) return 0;
  const listing = listings.find(
    (item) => item.channel === (booking.source as Channel) && item.itemRef === booking.itemRef,
  );
  const percent = booking.channel?.commissionPercent ?? listing?.commissionPercent;
  return percent === undefined ? null : Math.round(((booking.totalMinor ?? 0) * percent) / 100);
};

const GOES_OUT: readonly Booking['status'][] = ['confirmed', 'completed'];

const sum = (values: readonly number[]): number => values.reduce((total, value) => total + value, 0);

export interface MonthFacts {
  readonly month: string;
  readonly bookings: readonly Booking[];
  readonly rates: readonly PartnerRate[];
  readonly costs: readonly TripCost[];
  readonly payouts: readonly Payout[];
  readonly listings: readonly Listing[];
}

/** One trip as the account shows it. A cancelled one brought nothing, whatever it had been sold for. */
const tripOf = (booking: Booking, { rates, listings }: MonthFacts, written: TripCost | undefined): AccountTrip => {
  const { id: bookingId, reference, date, itemRef, itemTitle, partySize, status, source } = booking;
  const facts = { bookingId, reference, date, itemRef, itemTitle, partySize, status, source };
  const level = booking.online?.level ?? booking.channel?.level ?? null;
  const cost = written
    ? { netMinor: written.netMinor, byHand: true, note: written.note }
    : { netMinor: netFor(rates, booking), byHand: false, note: '' };
  if (status === 'cancelled') return { ...facts, level, ...cost, soldMinor: 0, commissionMinor: 0 };
  const soldMinor = booking.totalMinor ?? null;
  return { ...facts, level, ...cost, soldMinor, commissionMinor: commissionFor(listings, booking) };
};

/** What a trip leaves us, or null while one of its numbers is missing. */
const leftOf = ({ soldMinor, netMinor, commissionMinor }: AccountTrip): number | null =>
  soldMinor === null || netMinor === null || commissionMinor === null ? null : soldMinor - netMinor - commissionMinor;

/**
 * The account of a month: trips that start in it and are confirmed, and a cancelled one only when a cost was written
 * for it, since a partner may still charge for a car that was already sent.
 */
export const accountOf = (facts: MonthFacts): MonthAccount => {
  const { month, bookings, costs, payouts } = facts;
  const byHand = new Map(costs.map((cost) => [cost.bookingId, cost]));
  const trips = bookings
    .filter(({ date }) => date.startsWith(month))
    .filter(({ id, status }) => GOES_OUT.includes(status) || (status === 'cancelled' && byHand.has(id)))
    .map((booking) => tripOf(booking, facts, byHand.get(booking.id)));
  const known = trips.map(leftOf).filter((left) => left !== null);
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
      leftMinor: sum(known),
      incomplete: trips.length - known.length,
    },
  };
};
