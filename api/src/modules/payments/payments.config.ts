import { parseRate } from './fx';
import type { PaymentProvider } from './payments.types';

/**
 * The keys of each payment provider, read from the server's environment and nowhere else. Whether a provider is in
 * test or live mode is read from the keys themselves (Stripe `sk_test_` / `sk_live_`, Kashier's mode setting), so the
 * dashboard can say "Sandbox" or "Live" without ever showing a key.
 */
export interface StripeKeys {
  readonly secretKey: string;
  readonly webhookSecret: string;
}

export interface KashierKeys {
  readonly merchantId: string;
  readonly apiKey: string;
  readonly secretKey: string;
  readonly mode: 'test' | 'live';
  /** What Kashier is asked to charge in. Dollars unless the account can only take pounds. */
  readonly currency: 'USD' | 'EGP';
  /** Pounds per dollar in millionths: needed only when the currency is pounds. */
  readonly egpPerUsdMicro: number | null;
}

export interface PaymentsConfig {
  readonly stripe: StripeKeys | null;
  readonly kashier: KashierKeys | null;
  /** The public site's address: the customer comes back to it after paying. */
  readonly webOrigin: string;
  /** This API's public address: Kashier is told to send its webhook here. */
  readonly apiPublicUrl: string;
}

type Env = Readonly<Record<string, string | undefined>>;

const STRIPE_ENV = ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET'] as const;
const KASHIER_ENV = ['KASHIER_MERCHANT_ID', 'KASHIER_API_KEY', 'KASHIER_SECRET_KEY', 'KASHIER_MODE'] as const;

const missingFrom = (env: Env, names: readonly string[]): string[] => names.filter((name) => !env[name]?.trim());
const kashierCurrency = (env: Env): 'USD' | 'EGP' =>
  env['KASHIER_CURRENCY']?.trim().toUpperCase() === 'EGP' ? 'EGP' : 'USD';
const kashierMode = (env: Env): 'test' | 'live' | null => {
  const mode = env['KASHIER_MODE']?.trim().toLowerCase();
  return mode === 'test' || mode === 'live' ? mode : null;
};

/** What Kashier still needs: its four keys, a valid mode, and a rate when it charges in pounds. */
const kashierMissing = (env: Env): string[] => {
  const missing = missingFrom(env, KASHIER_ENV);
  if (!missing.includes('KASHIER_MODE') && !kashierMode(env)) missing.push('KASHIER_MODE');
  const needsRate = kashierCurrency(env) === 'EGP' && parseRate(env['KASHIER_EGP_PER_USD'] ?? '') === null;
  return needsRate ? [...missing, 'KASHIER_EGP_PER_USD'] : missing;
};

const readStripe = (env: Env): StripeKeys | null =>
  missingFrom(env, STRIPE_ENV).length > 0
    ? null
    : { secretKey: env['STRIPE_SECRET_KEY']?.trim() ?? '', webhookSecret: env['STRIPE_WEBHOOK_SECRET']?.trim() ?? '' };

const readKashier = (env: Env): KashierKeys | null => {
  const mode = kashierMode(env);
  if (kashierMissing(env).length > 0 || !mode) return null;
  return {
    merchantId: env['KASHIER_MERCHANT_ID']?.trim() ?? '',
    apiKey: env['KASHIER_API_KEY']?.trim() ?? '',
    secretKey: env['KASHIER_SECRET_KEY']?.trim() ?? '',
    mode,
    currency: kashierCurrency(env),
    egpPerUsdMicro: parseRate(env['KASHIER_EGP_PER_USD'] ?? ''),
  };
};

export const readPaymentsConfig = (env: Env, urls: { webOrigin: string; apiPublicUrl: string }): PaymentsConfig => ({
  stripe: readStripe(env),
  kashier: readKashier(env),
  webOrigin: urls.webOrigin.replace(/\/+$/, ''),
  apiPublicUrl: urls.apiPublicUrl.replace(/\/+$/, ''),
});

export const stripeIsLive = (keys: StripeKeys): boolean => /^(sk|rk)_live_/.test(keys.secretKey);

export interface ProviderStatus {
  readonly provider: PaymentProvider;
  /** Every setting it needs is present, so the checkout offers it. */
  readonly usable: boolean;
  /** The names of the settings still missing. Names only, never values. */
  readonly missing: readonly string[];
  readonly mode: 'sandbox' | 'live' | null;
  readonly chargeCurrency: 'USD' | 'EGP';
}

const stripeMode = (env: Env): ProviderStatus['mode'] => {
  const key = env['STRIPE_SECRET_KEY']?.trim() ?? '';
  if (/^(sk|rk)_test_/.test(key)) return 'sandbox';
  return /^(sk|rk)_live_/.test(key) ? 'live' : null;
};

/** What the dashboard shows about each provider. Built from the environment's names and prefixes only. */
export const providerStatuses = (env: Env): ProviderStatus[] => {
  const stripeMissing = missingFrom(env, STRIPE_ENV);
  const kashier = kashierMissing(env);
  const mode = kashierMode(env);
  return [
    {
      provider: 'stripe',
      usable: stripeMissing.length === 0,
      missing: stripeMissing,
      mode: stripeMode(env),
      chargeCurrency: 'USD',
    },
    {
      provider: 'kashier',
      usable: kashier.length === 0,
      missing: kashier,
      mode: mode === 'test' ? 'sandbox' : mode,
      chargeCurrency: kashierCurrency(env),
    },
  ];
};

export const usableProviders = (config: PaymentsConfig): PaymentProvider[] => [
  ...(config.stripe ? (['stripe'] as const) : []),
  ...(config.kashier ? (['kashier'] as const) : []),
];
