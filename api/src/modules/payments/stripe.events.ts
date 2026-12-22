import { currencyOf, minorOf, need, parseJson, text } from './events';
import { ignored, type PaymentEvent } from './payments.types';
import { record } from './provider-http';

/**
 * Stripe webhooks: `{ id, type, livemode, data.object }`. Amounts are integers in minor units; currencies are lower
 * case. A completed Checkout Session is read again from Stripe's API before it counts, and an event from test mode
 * never changes anything while the key is live, nor the reverse.
 */
export interface StripeEventDeps {
  getCheckoutSession(id: string): Promise<Record<string, unknown>>;
  /** True when the Stripe secret key is a live key. */
  readonly liveMode: boolean;
}

const PAID_TYPES = ['checkout.session.completed', 'checkout.session.async_payment_succeeded'];

/** What a session says once it is read from Stripe itself: paid in full, or not yet. */
export const paidFromSession = (session: Record<string, unknown>): PaymentEvent => {
  if (session['mode'] !== 'payment') return ignored('not a one-off payment');
  if (session['payment_status'] !== 'paid') return ignored(`session ${String(session['payment_status'])}`);
  const intent = text(session['payment_intent']) ?? text(record(session['payment_intent'])['id']);
  return {
    kind: 'paid',
    provider: 'stripe',
    paymentId: need(session['client_reference_id'], 'client_reference_id'),
    amountMinor: minorOf(session['amount_total'], 'amount_total'),
    currency: currencyOf(session['currency']),
    providerRef: need(session['id'], 'session id'),
    ...(intent ? { transactionId: intent } : {}),
  };
};

export async function stripeEvents(body: string, deps: StripeEventDeps): Promise<PaymentEvent> {
  const envelope = parseJson(body);
  const type = need(envelope['type'], 'event type');
  if (envelope['livemode'] !== deps.liveMode) return ignored('an event from the other mode than the key');
  const object = record(record(envelope['data'])['object']);

  if (PAID_TYPES.includes(type)) {
    return paidFromSession(await deps.getCheckoutSession(need(object['id'], 'session id')));
  }
  if (type === 'checkout.session.expired') {
    return { kind: 'expired', provider: 'stripe', paymentId: need(object['client_reference_id'], 'reference') };
  }
  if (type === 'charge.refunded') {
    return { kind: 'refunded', provider: 'stripe', transactionId: need(object['payment_intent'], 'payment_intent') };
  }
  return ignored(`stripe ${type}`);
}
