import { timingSafeEqual } from 'node:crypto';
import { holdsPlace, type Booking } from '../bookings';
import { cairoClock } from '../../infra/days';
import type { BookingView, CheckoutDeps } from './checkout.types';
import type { Payment, PaymentEvent } from './payments.types';
import { createStripeClient } from './stripe.client';
import { paidFromSession } from './stripe.events';

type Paid = Extract<PaymentEvent, { kind: 'paid' }>;
type Refunded = Extract<PaymentEvent, { kind: 'refunded' }>;

/** What happened to an event, for the log and the tests. */
export type Outcome = 'confirmed' | 'duplicate' | 'mismatch' | 'unknown_payment' | 'expired' | 'refunded' | 'ignored';

/** Why a payment is not what was asked for, or null when it is. */
export const mismatchOf = (event: Paid, payment: Payment): string | null => {
  if (payment.provider !== event.provider) return `paid with ${event.provider}, opened with ${payment.provider}`;
  if (payment.chargeCurrency !== event.currency) return `paid in ${event.currency}, asked in ${payment.chargeCurrency}`;
  if (event.providerRef && payment.providerRef && event.providerRef !== payment.providerRef) {
    return `paid ${event.providerRef}, opened ${payment.providerRef}`;
  }
  const amounts = [event.amountMinor, event.amountAltMinor];
  return amounts.includes(payment.chargeMinor) ? null : `paid ${event.amountMinor}, asked ${payment.chargeMinor}`;
};

const applyPaid = async (deps: CheckoutDeps, event: Paid): Promise<Outcome> => {
  const payment = await deps.payments.findById(event.paymentId);
  if (!payment) return 'unknown_payment';
  const problem = mismatchOf(event, payment);
  if (problem) {
    // Money arrived that is not what was asked: nothing is confirmed until a person has looked.
    const flagged = await deps.payments.move(payment.id, ['created', 'expired'], { status: 'mismatch', note: problem });
    return flagged ? 'mismatch' : 'duplicate';
  }
  const now = deps.now();
  const booking = await deps.bookings.findById(payment.bookingId);
  const late = booking ? !holdsPlace(booking, now) : false;
  const paid = await deps.payments.move(payment.id, ['created', 'expired'], {
    status: 'paid',
    paidAt: now.toISOString(),
    ...(event.transactionId ? { transactionId: event.transactionId } : {}),
    ...(event.providerRef ? { providerRef: event.providerRef } : {}),
    ...(late ? { note: 'Paid after its hold ran out: check the day is not overbooked' } : {}),
  });
  if (!paid) return 'duplicate';
  await deps.bookings.settle(payment.bookingId, {
    status: 'confirmed',
    online: { paymentStatus: 'paid', paidAt: now.toISOString() },
  });
  return 'confirmed';
};

const applyExpired = async (deps: CheckoutDeps, paymentId: string): Promise<Outcome> => {
  const expired = await deps.payments.move(paymentId, ['created'], { status: 'expired' });
  if (!expired) return 'duplicate';
  const booking = await deps.bookings.findById(expired.bookingId);
  if (booking?.status === 'pending' && booking.online?.paymentStatus === 'unpaid') {
    await deps.bookings.settle(booking.id, { status: 'cancelled' });
  }
  return 'expired';
};

const applyRefunded = async (deps: CheckoutDeps, event: Refunded): Promise<Outcome> => {
  const byId = event.paymentId ? await deps.payments.findById(event.paymentId) : null;
  const payment = byId ?? (event.transactionId ? await deps.payments.findByTransaction(event.transactionId) : null);
  if (!payment) return 'unknown_payment';
  const refunded = await deps.payments.move(payment.id, ['paid'], { status: 'refunded' });
  if (!refunded) return 'duplicate';
  // The booking itself is left for the team to cancel or keep: a refund can be partial or a goodwill one.
  await deps.bookings.settle(payment.bookingId, { online: { paymentStatus: 'refunded' } });
  return 'refunded';
};

/** Applies what a provider said, once. The same event arriving again changes nothing. */
export const applyPaymentEvent = async (deps: CheckoutDeps, event: PaymentEvent): Promise<Outcome> => {
  if (event.kind === 'paid') return applyPaid(deps, event);
  if (event.kind === 'expired') return applyExpired(deps, event.paymentId);
  if (event.kind === 'refunded') return applyRefunded(deps, event);
  return 'ignored';
};

/**
 * Asks Stripe itself whether a waiting payment went through. The customer often lands back on the site before the
 * webhook arrives; this is what lets their page say "confirmed" straight away, and it covers a webhook that never
 * comes. Kashier's own answer has no documented shape, so a Kashier payment waits for its webhook.
 */
const reconcile = async (deps: CheckoutDeps, booking: Booking): Promise<void> => {
  const payment = await deps.payments.findByBooking(booking.id);
  const keys = deps.config.stripe;
  const waiting = payment?.status === 'created' && payment.provider === 'stripe';
  if (!payment || !waiting || !payment.providerRef || !keys) return;
  try {
    const session = await createStripeClient(keys.secretKey, deps.http).getCheckoutSession(payment.providerRef);
    await applyPaymentEvent(deps, paidFromSession(session));
  } catch (error) {
    deps.logger.warn({ err: error, reference: booking.reference }, 'Could not ask Stripe about a waiting payment');
  }
};

const sameToken = (given: string, real: string): boolean => {
  const [left, right] = [Buffer.from(given), Buffer.from(real)];
  return real.length > 0 && left.length === right.length && timingSafeEqual(left, right);
};

/** A booking that went ahead: only these can be rated afterwards. */
const HONOURED: readonly string[] = ['confirmed', 'completed'];

type OnlineView = Pick<
  BookingView,
  'adults' | 'children' | 'section' | 'guideLanguage' | 'extras' | 'level' | 'discountMinor'
>;

/** The party as the customer entered it; a booking typed in by the team only knows its size. */
const onlineView = ({ online, partySize }: Booking): OnlineView => {
  if (!online) {
    return {
      adults: partySize,
      children: 0,
      section: 'en',
      guideLanguage: null,
      extras: [],
      level: null,
      discountMinor: 0,
    };
  }
  const { adults, children, section, guideLanguage = null, extras = [], level = null, discountMinor = 0 } = online;
  return { adults, children, section, guideLanguage, extras, level, discountMinor };
};

const toView = async (deps: CheckoutDeps, booking: Booking): Promise<BookingView> => {
  const schedule = await deps.schedules.get(booking.itemRef);
  const over = booking.date < cairoClock(deps.now()).day;
  return {
    ...onlineView(booking),
    reference: booking.reference,
    status: booking.status,
    paymentStatus: booking.online?.paymentStatus ?? 'unpaid',
    tourRef: booking.itemRef,
    title: booking.itemTitle,
    date: booking.date,
    startTime: schedule?.startTime ?? null,
    totalMinor: booking.totalMinor ?? null,
    name: booking.customerName,
    pickup: booking.pickup ?? null,
    holdExpiresAt: booking.online?.holdExpiresAt ?? '',
    reviewable: over && HONOURED.includes(booking.status),
  };
};

/** The booking behind a customer's link, or null when the reference or its secret half is wrong. */
export const findOwnBooking = async (deps: CheckoutDeps, reference: string, token: string): Promise<Booking | null> => {
  const booking = await deps.bookings.findByReference(reference);
  return booking?.online && sameToken(token, booking.online.accessToken) ? booking : null;
};

export const viewBooking = async (
  deps: CheckoutDeps,
  reference: string,
  token: string,
): Promise<BookingView | null> => {
  const booking = await findOwnBooking(deps, reference, token);
  if (!booking) return null;
  if (booking.status !== 'pending' || booking.online?.paymentStatus !== 'unpaid') return toView(deps, booking);
  await reconcile(deps, booking);
  return toView(deps, (await deps.bookings.findById(booking.id)) ?? booking);
};
