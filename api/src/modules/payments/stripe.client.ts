import { PaymentProviderError, isHostedOn, providerRequest, type ProviderHttpDeps } from './provider-http';

/**
 * Stripe's API for a one-off payment: a hosted Checkout page per booking. Stripe takes form-encoded bodies; the
 * create call carries an Idempotency-Key, so a repeated request never opens two pages for one payment.
 */
const BASE = 'https://api.stripe.com/v1';

type FormValue = string | number | boolean | null | undefined | FormObject;
export interface FormObject {
  [key: string]: FormValue;
}

/** `{ price_data: { currency: 'usd' } }` as `price_data[currency]=usd`, the way Stripe reads nested fields. */
export function formEncode(form: FormObject, prefix = ''): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(form)) {
    if (value === undefined || value === null) continue;
    const name = prefix ? `${prefix}[${key}]` : key;
    const part =
      typeof value === 'object'
        ? formEncode(value, name)
        : `${encodeURIComponent(name)}=${encodeURIComponent(String(value))}`;
    if (part) parts.push(part);
  }
  return parts.join('&');
}

export interface StripeCheckoutInput {
  /** Our own payment id: it comes back on every webhook as `client_reference_id`. */
  readonly paymentId: string;
  readonly reference: string;
  readonly title: string;
  readonly description: string;
  /** US cents. */
  readonly amountMinor: number;
  readonly successUrl: string;
  readonly cancelUrl: string;
  readonly locale: 'ar' | 'en' | 'auto';
  readonly email: string;
  readonly expiresAt: Date;
}

export const stripeCheckoutForm = (input: StripeCheckoutInput): FormObject => ({
  mode: 'payment',
  submit_type: 'book',
  line_items: {
    0: {
      quantity: 1,
      price_data: {
        currency: 'usd',
        unit_amount: input.amountMinor,
        product_data: { name: input.title, description: input.description },
      },
    },
  },
  success_url: input.successUrl,
  cancel_url: input.cancelUrl,
  client_reference_id: input.paymentId,
  customer_email: input.email,
  locale: input.locale,
  expires_at: Math.floor(input.expiresAt.getTime() / 1000),
  metadata: { paymentId: input.paymentId, reference: input.reference },
  payment_intent_data: {
    description: `${input.reference} ${input.title}`.slice(0, 200),
    metadata: { paymentId: input.paymentId, reference: input.reference },
  },
});

const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]{1,200}$/;

export function createStripeClient(secretKey: string, deps: ProviderHttpDeps = {}) {
  const authorization = `Bearer ${secretKey}`;
  return {
    /** Opens a hosted Checkout page; the customer is sent to `url`. */
    async createCheckoutSession(input: StripeCheckoutInput): Promise<{ sessionId: string; url: string }> {
      const json = await providerRequest('stripe', deps, {
        url: `${BASE}/checkout/sessions`,
        method: 'POST',
        headers: {
          authorization,
          'content-type': 'application/x-www-form-urlencoded',
          'idempotency-key': `booking-checkout-${input.paymentId}`,
        },
        body: formEncode(stripeCheckoutForm(input)),
      });
      const { id, url } = json;
      // The browser is sent here: only Stripe's own checkout host, never a URL from elsewhere.
      if (typeof url !== 'string' || !isHostedOn(url, ['checkout.stripe.com'])) {
        throw new PaymentProviderError('invalid_response', 'stripe', 'Stripe answered without a checkout page');
      }
      if (typeof id !== 'string' || !SESSION_ID.test(id)) {
        throw new PaymentProviderError('invalid_response', 'stripe', 'Stripe answered without a session id');
      }
      return { sessionId: id, url };
    },

    /** A Checkout Session as Stripe has it now. A webhook's own copy is never trusted for the amount. */
    async getCheckoutSession(id: string): Promise<Record<string, unknown>> {
      if (!SESSION_ID.test(id)) throw new PaymentProviderError('bad_request', 'stripe', 'Not a checkout session id');
      const json = await providerRequest('stripe', deps, {
        url: `${BASE}/checkout/sessions/${id}`,
        method: 'GET',
        headers: { authorization },
      });
      if (json['id'] !== id) {
        throw new PaymentProviderError('invalid_response', 'stripe', 'Stripe answered another session');
      }
      return json;
    },
  };
}

export type StripeClient = ReturnType<typeof createStripeClient>;
