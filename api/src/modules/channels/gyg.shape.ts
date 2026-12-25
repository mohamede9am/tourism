import type { Party } from '../availability';
import type { Booking } from '../bookings';
import type { PriceStep, Slot } from './calendar';
import type { Refusal } from './channels.types';
import type { GygBooking, GygItem } from './gyg.schema';
import type { Buyer } from './reservations';

/** A refusal in GetYourGuide's words. They answer every expected case with HTTP 200 and a code in the body. */
export class GygError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly more: object = {},
  ) {
    super(message);
  }
}

/** Which refusal each of their calls may answer: a booking and a reservation are told apart by the call. */
const CODES: Readonly<Record<Refusal, string>> = {
  unknown_product: 'INVALID_PRODUCT',
  no_place: 'NO_AVAILABILITY',
  party_too_large: 'INVALID_PARTICIPANTS_CONFIGURATION',
  needs_adult: 'INVALID_PARTICIPANTS_CONFIGURATION',
  unknown_reservation: 'INVALID_RESERVATION',
  already_cancelled: 'BOOKING_ALREADY_CANCELED',
  in_past: 'BOOKING_IN_PAST',
};

export const gygRefusal = (refusal: Refusal, max?: number): GygError => {
  const more = max === undefined ? {} : { participantsConfiguration: { min: 1, max } };
  return new GygError(CODES[refusal], refusal.replace(/_/g, ' '), more);
};

const KNOWN = ['ADULT', 'CHILD'];

export const partyOf = (items: readonly GygItem[]): Party => {
  const other = items.find(({ category }) => !KNOWN.includes(category));
  if (other) {
    throw new GygError('INVALID_TICKET_CATEGORY', 'Only ADULT and CHILD are sold', { ticketCategory: other.category });
  }
  const count = (wanted: string) =>
    items.filter(({ category }) => category === wanted).reduce((sum, item) => sum + item.count, 0);
  return { adults: count('ADULT'), children: count('CHILD') };
};

const tiers = (steps: readonly PriceStep[]) =>
  steps.map(({ from, to, minor }) => ({ lowerBound: from, upperBound: to, price: minor }));

export const slotView = (productId: string, slot: Slot): object => ({
  productId,
  dateTime: slot.startsAt,
  vacancies: slot.places,
  cutoffSeconds: slot.cutoffSeconds,
  currency: 'USD',
  tieredPricesByCategory: {
    retailPrices: [
      { category: 'ADULT', tiers: tiers(slot.adult) },
      { category: 'CHILD', tiers: tiers(slot.child) },
    ],
  },
});

const paidBy = ({ currency, bookingItems }: GygBooking): number | undefined => {
  if (currency !== 'USD' || bookingItems.some(({ retailPrice }) => retailPrice === undefined)) return undefined;
  return bookingItems.reduce((sum, { count, retailPrice = 0 }) => sum + count * retailPrice, 0);
};

export const buyerOf = (data: GygBooking): Buyer => {
  const [first] = data.travelers;
  return {
    name: `${first?.firstName ?? ''} ${first?.lastName ?? ''}`,
    email: first?.email,
    phone: first?.phoneNumber,
    language: data.language ?? undefined,
    pickup: data.travelerHotel ?? undefined,
    notes: [data.comment ?? ''],
    paidMinor: paidBy(data),
  };
};

/** One ticket for the whole party: the guide meets them by name, so nobody needs a code each. */
export const bookedView = ({ reference }: Booking): object => ({
  bookingReference: reference,
  tickets: [{ category: 'COLLECTIVE', ticketCode: reference, ticketCodeType: 'QR_CODE' }],
});
