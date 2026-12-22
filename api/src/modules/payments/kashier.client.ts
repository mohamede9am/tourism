import { PaymentProviderError, isHostedOn, providerRequest, type ProviderHttpDeps } from './provider-http';

/**
 * Kashier payment sessions (developers.kashier.io/docs/accept-payments/payment-sessions, read 2026-12-23): one hosted
 * page per payment, nothing saved for later. The amount is written in major units ("85.00").
 *
 * To confirm with a sandbox payment before going live: Kashier's page names our reference `order`, and its webhook
 * sends it back as `merchantOrderId`. Both keys are sent with the same value so the reference arrives either way.
 */
export const kashierBaseUrl = (mode: 'test' | 'live'): string =>
  mode === 'test' ? 'https://test-api.kashier.io' : 'https://api.kashier.io';

/** The prefix keeps this site's orders apart from anything else on the same Kashier account. */
export const KASHIER_ORDER_PREFIX = 'tour_';

export interface KashierSessionInput {
  readonly merchantId: string;
  /** Our own payment id, sent as the order reference: it comes back on the webhook. */
  readonly paymentId: string;
  readonly reference: string;
  /** Minor units of `currency`. */
  readonly amountMinor: number;
  readonly currency: 'USD' | 'EGP';
  readonly description: string;
  readonly redirectUrl: string;
  readonly webhookUrl: string;
  readonly language: 'ar' | 'en';
  readonly email: string;
  readonly expireAt: Date;
}

export const majorAmount = (minor: number): string => {
  if (!Number.isSafeInteger(minor) || minor <= 0) throw new Error('amount must be whole minor units');
  return `${Math.floor(minor / 100)}.${String(minor % 100).padStart(2, '0')}`;
};

export function kashierSessionBody(input: KashierSessionInput): Record<string, unknown> {
  const order = `${KASHIER_ORDER_PREFIX}${input.paymentId}`;
  return {
    expireAt: input.expireAt.toISOString(),
    maxFailureAttempts: 3,
    amount: majorAmount(input.amountMinor),
    currency: input.currency,
    order,
    merchantOrderId: order,
    merchantId: input.merchantId,
    merchantRedirect: input.redirectUrl,
    serverWebhook: input.webhookUrl,
    display: input.language,
    type: 'one-time',
    customer: { reference: input.reference, email: input.email },
    description: input.description.slice(0, 119),
    enable3DS: true,
  };
}

export interface KashierKeysForCalls {
  readonly secretKey: string;
  readonly apiKey: string;
  readonly mode: 'test' | 'live';
}

export function createKashierClient(keys: KashierKeysForCalls, deps: ProviderHttpDeps = {}) {
  return {
    /** Opens a hosted payment page; the customer is sent to `sessionUrl`. */
    async createSession(input: KashierSessionInput): Promise<{ sessionId: string; sessionUrl: string }> {
      const json = await providerRequest('kashier', deps, {
        url: `${kashierBaseUrl(keys.mode)}/v3/payment/sessions`,
        method: 'POST',
        headers: { authorization: keys.secretKey, 'api-key': keys.apiKey, 'content-type': 'application/json' },
        body: JSON.stringify(kashierSessionBody(input)),
      });
      const url = json['sessionUrl'];
      const id = json['_id'] ?? json['id'];
      // The browser is sent here: only Kashier's own payment hosts, never a URL from elsewhere.
      if (typeof url !== 'string' || !isHostedOn(url, ['payments.kashier.io', 'checkout.kashier.io'])) {
        throw new PaymentProviderError('invalid_response', 'kashier', 'Kashier answered without a payment page');
      }
      return { sessionId: typeof id === 'string' ? id : input.paymentId, sessionUrl: url };
    },
  };
}

export type KashierClient = ReturnType<typeof createKashierClient>;
