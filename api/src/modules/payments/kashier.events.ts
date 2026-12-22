import { currencyOf, minorFromMajor, need, parseJson } from './events';
import { KASHIER_ORDER_PREFIX } from './kashier.client';
import { PaymentEventError, ignored, type PaymentEvent } from './payments.types';
import { record } from './provider-http';

/**
 * Kashier webhooks (developers.kashier.io/docs/webhooks/payloads): `{ event, data }` with `data.status` SUCCESS,
 * FAILURE or PENDING. Events: pay, authorize, capture, refund, partial_refund, void, reject, reversal.
 *
 * Kashier signs only the fields listed in `data.signatureKeys`, so a field acted on here must be in that list, or the
 * event is refused: an unsigned field could have been changed on the way.
 *
 * `merchantOrderId` is our own payment id behind a prefix. An order without the prefix belongs to something else on
 * the same Kashier account and matches nothing here.
 *
 * To confirm with a sandbox payment: whether `amount` is written in major units ("85.00") or minor ones (8500).
 * Both readings are passed on, and the payment counts when either equals what was asked. The amount is fixed when
 * our server opens the session, so the customer cannot change it; the comparison guards against a mix-up, and the
 * second reading keeps a format surprise from holding up every booking.
 */
const SIGNED_FOR_PAYMENT = ['merchantOrderId', 'transactionId', 'status', 'amount', 'currency'];
const PAYING = ['pay', 'capture'];
const REFUNDING = ['refund', 'partial_refund'];

const paymentIdOf = (order: string): string | null =>
  order.startsWith(KASHIER_ORDER_PREFIX) ? order.slice(KASHIER_ORDER_PREFIX.length) : null;

const wholeNumber = (value: unknown): number | undefined => {
  const amount = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN;
  return Number.isSafeInteger(amount) && amount >= 0 ? amount : undefined;
};

export function kashierEvents(body: string): PaymentEvent {
  const envelope = parseJson(body);
  const event = need(envelope['event'], 'event');
  const data = record(envelope['data']);
  const signed = new Set(Array.isArray(data['signatureKeys']) ? (data['signatureKeys'] as unknown[]) : []);
  const unsigned = SIGNED_FOR_PAYMENT.filter((key) => !signed.has(key));
  if (unsigned.length > 0) throw new PaymentEventError(`Kashier did not sign ${unsigned.join(', ')}`);

  const status = need(data['status'], 'status');
  if (status !== 'SUCCESS') return ignored(`${event} ${status}`);
  const paymentId = paymentIdOf(need(data['merchantOrderId'], 'merchantOrderId'));
  if (!paymentId) return ignored('an order that is not ours');
  const transactionId = need(data['transactionId'], 'transactionId');

  if (PAYING.includes(event)) {
    const alternative = wholeNumber(data['amount']);
    return {
      kind: 'paid',
      provider: 'kashier',
      paymentId,
      amountMinor: minorFromMajor(data['amount'], 'amount'),
      ...(alternative === undefined ? {} : { amountAltMinor: alternative }),
      currency: currencyOf(data['currency']),
      transactionId,
    };
  }
  if (REFUNDING.includes(event)) return { kind: 'refunded', provider: 'kashier', paymentId };
  return ignored(`kashier ${event}`);
}
