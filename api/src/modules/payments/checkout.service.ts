import { randomBytes } from 'node:crypto';
import {
  contextFor,
  isOpen,
  partiesOn,
  partySize,
  stateOf,
  totalFor,
  type DayState,
  type TourSchedule,
} from '../availability';
import { holdsPlace, newReference, type Booking } from '../bookings';
import type { Tour } from '../catalog';
import { HttpError } from '../../infra/http';
import { chargeFor, openPage, titleOf } from './checkout.pages';
import { HOLD_MINUTES, type CheckoutDeps, type CheckoutRequest, type CheckoutStarted } from './checkout.types';
import { usableProviders } from './payments.config';
import { PaymentProviderError } from './provider-http';

/** Why a day cannot be booked, as a code the site translates. Null for a day that can. */
const refusalOf = (state: DayState): HttpError | null => {
  if (isOpen(state)) return null;
  if (state === 'full') return new HttpError(409, 'sold_out', 'That day is fully booked');
  if (state === 'too_late') return new HttpError(409, 'too_late', 'That day can no longer be booked online');
  return new HttpError(409, 'day_closed', 'The tour does not run on that day');
};

interface Offer {
  readonly tour: Tour;
  readonly schedule: TourSchedule;
  readonly totalMinor: number;
}

const notBookable = (): HttpError => new HttpError(409, 'not_bookable', 'This tour is not booked online');

/** Checks the request against the tour, its schedule, the day and the price, and answers what it would cost. */
const quote = async (deps: CheckoutDeps, request: CheckoutRequest): Promise<Offer> => {
  const [tour, schedule] = await Promise.all([
    deps.tours.findPublishedByRef(request.tourRef),
    deps.schedules.get(request.tourRef),
  ]);
  if (!tour || !schedule?.enabled) throw notBookable();
  if (partySize(request) > schedule.maxPartySize) {
    throw new HttpError(409, 'party_too_large', `Online booking takes up to ${schedule.maxPartySize} people`);
  }
  const state = stateOf(await contextFor(deps, schedule, [request.date]), request.date);
  const refusal = refusalOf(state);
  if (refusal) throw refusal;
  const totalMinor = totalFor(schedule, request, request.date);
  if (totalMinor === null) throw notBookable();
  if (totalMinor !== request.expectedTotalMinor) {
    throw new HttpError(409, 'price_changed', 'The price changed. Check the new total and try again.');
  }
  return { tour, schedule, totalMinor };
};

/**
 * Holds a place for the party. Two visitors can ask for the last place at the same moment, so the booking is written
 * first and its turn checked afterwards: the bookings of the day are read back oldest first, and one that falls
 * beyond what the day can take gives its place up. Whoever asked first keeps it.
 */
const reserve = async (deps: CheckoutDeps, request: CheckoutRequest, offer: Offer): Promise<Booking> => {
  const now = deps.now();
  const booking = await deps.bookings.create(
    {
      customerName: request.name,
      customerPhone: request.phone,
      customerEmail: request.email,
      itemKind: 'tour',
      itemRef: request.tourRef,
      itemTitle: titleOf(offer.tour, request.section),
      date: request.date,
      partySize: partySize(request),
      source: 'website',
      status: 'pending',
      totalMinor: offer.totalMinor,
      ...(request.pickup ? { pickup: request.pickup } : {}),
      notes: request.notes,
    },
    newReference(),
    {
      section: request.section,
      adults: request.adults,
      children: request.children,
      ...(request.guideLanguage ? { guideLanguage: request.guideLanguage } : {}),
      holdExpiresAt: new Date(now.getTime() + HOLD_MINUTES * 60_000).toISOString(),
      accessToken: randomBytes(18).toString('base64url'),
      paymentStatus: 'unpaid',
    },
  );
  const holders = (await deps.bookings.forItem(request.tourRef, request.date, request.date)).filter((item) =>
    holdsPlace(item, now),
  );
  const turn = holders.findIndex((item) => item.id === booking.id);
  if (turn >= 0 && turn < partiesOn(offer.schedule, request.date)) return booking;
  await deps.bookings.settle(booking.id, { status: 'cancelled' });
  throw new HttpError(409, 'sold_out', 'That day is fully booked');
};

/** Books the day, opens the provider's payment page and answers where to send the customer. */
export const startCheckout = async (deps: CheckoutDeps, request: CheckoutRequest): Promise<CheckoutStarted> => {
  if (!usableProviders(deps.config).includes(request.provider)) {
    throw new HttpError(409, 'provider_unavailable', 'That way of paying is not available');
  }
  const offer = await quote(deps, request);
  const booking = await reserve(deps, request, offer);
  const payment = await deps.payments.create({
    bookingId: booking.id,
    bookingReference: booking.reference,
    ...chargeFor(deps, request, offer.totalMinor),
  });
  try {
    const title = titleOf(offer.tour, request.section);
    const page = await openPage(deps, { payment, booking, request, title });
    await deps.payments.move(payment.id, ['created'], { providerRef: page.providerRef });
    return { reference: booking.reference, token: booking.online?.accessToken ?? '', url: page.url };
  } catch (error) {
    // No page, no payment: the place goes back at once instead of waiting for the hold to run out.
    await deps.bookings.settle(booking.id, { status: 'cancelled' });
    const note = error instanceof Error ? error.message.slice(0, 200) : 'unknown error';
    await deps.payments.move(payment.id, ['created'], { status: 'failed', note });
    if (!(error instanceof PaymentProviderError)) throw error;
    deps.logger.error({ provider: error.provider, code: error.code }, 'Payment page could not be opened');
    throw new HttpError(502, 'payment_unavailable', 'The payment page could not be opened. Try again shortly.');
  }
};
