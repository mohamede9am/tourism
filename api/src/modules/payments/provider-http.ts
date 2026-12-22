import type { PaymentProvider } from './payments.types';

/** Why a call to a payment provider failed, in words the team and the logs can act on. Never the request body. */
export type ProviderErrorCode =
  'key_missing' | 'auth_failed' | 'rate_limited' | 'unavailable' | 'timeout' | 'bad_request' | 'invalid_response';

export class PaymentProviderError extends Error {
  constructor(
    readonly code: ProviderErrorCode,
    readonly provider: PaymentProvider,
    message: string,
  ) {
    super(message);
    this.name = 'PaymentProviderError';
  }
}

export interface ProviderHttpDeps {
  readonly fetch?: (url: string, init: RequestInit) => Promise<Response>;
  readonly timeoutMs?: number;
}

export const DEFAULT_PROVIDER_TIMEOUT_MS = 15_000;
const NAMES: Record<PaymentProvider, string> = { stripe: 'Stripe', kashier: 'Kashier' };

export const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {};

interface ProviderCall {
  readonly method: 'GET' | 'POST';
  readonly headers: Record<string, string>;
  readonly body?: string;
}

const fail = (provider: PaymentProvider, code: ProviderErrorCode, what: string): PaymentProviderError =>
  new PaymentProviderError(code, provider, `${NAMES[provider]} ${what}`);

const refused = (provider: PaymentProvider, status: number): PaymentProviderError => {
  if (status === 401 || status === 403) return fail(provider, 'auth_failed', `refused the key (HTTP ${status})`);
  if (status === 429) return fail(provider, 'rate_limited', 'is over its limit');
  if (status >= 500) return fail(provider, 'unavailable', `is failing (HTTP ${status})`);
  return fail(provider, 'bad_request', `refused the request (HTTP ${status})`);
};

const unreachable = (provider: PaymentProvider, error: unknown): PaymentProviderError => {
  const kind = error instanceof Error ? error.name : 'network error';
  if (kind === 'TimeoutError') return fail(provider, 'timeout', 'did not answer in time');
  if (kind === 'SyntaxError') return fail(provider, 'invalid_response', 'answered with something unreadable');
  return fail(provider, 'unavailable', `could not be reached (${kind})`);
};

/**
 * One call to a payment provider with a time limit, answered as JSON or as a PaymentProviderError. No retry here: a
 * money call is repeated only with the same idempotency key, never blindly inside a request.
 */
export async function providerRequest(
  provider: PaymentProvider,
  deps: ProviderHttpDeps,
  call: ProviderCall & { readonly url: string },
): Promise<Record<string, unknown>> {
  const fetchImpl = deps.fetch ?? ((url: string, init: RequestInit) => fetch(url, init));
  const { url, ...init } = call;
  let response: Response;
  let json: unknown = null;
  try {
    response = await fetchImpl(url, {
      ...init,
      // A provider's API never redirects: following one could hand the secret key to another host.
      redirect: 'error',
      signal: AbortSignal.timeout(deps.timeoutMs ?? DEFAULT_PROVIDER_TIMEOUT_MS),
    });
    const text = await response.text();
    json = text ? (JSON.parse(text) as unknown) : null;
  } catch (error) {
    throw unreachable(provider, error);
  }
  if (!response.ok) throw refused(provider, response.status);
  if (json && typeof json === 'object') return json as Record<string, unknown>;
  throw fail(provider, 'invalid_response', 'answered with something unreadable');
}

/** True when `url` is https on exactly one of `hosts`: no look-alike subdomain, no port, no user info. */
export function isHostedOn(url: string, hosts: readonly string[]): boolean {
  try {
    const parsed = new URL(url);
    const plain = !parsed.username && !parsed.password && !parsed.port;
    return parsed.protocol === 'https:' && plain && hosts.includes(parsed.hostname);
  } catch {
    return false;
  }
}
