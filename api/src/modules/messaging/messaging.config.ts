/** Hena's address and keys, read from the server's environment and nowhere else. */
export interface HenaConfig {
  readonly apiUrl: string;
  readonly apiKey: string;
  /** The WhatsApp number to send from, as Hena names it. */
  readonly channelId: string;
  readonly webhookSecret: string;
}

export interface MessagingStatus {
  readonly ready: boolean;
  /** The names of the settings still missing. Names only, never values. */
  readonly missing: readonly string[];
  /** A test key simulates every send and reaches nobody. */
  readonly mode: 'test' | 'live' | null;
}

type Env = Readonly<Record<string, string | undefined>>;
const NEEDED = ['HENA_API_KEY', 'HENA_CHANNEL_ID', 'HENA_WEBHOOK_SECRET'] as const;
const DEFAULT_URL = 'https://gethena.com/api/v1';

/** Https only, except on this very machine: the key travels with every call. */
const safeUrl = (value: string): string | null => {
  try {
    const url = new URL(value);
    const local = url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname);
    return url.protocol === 'https:' || local ? value.replace(/\/+$/, '') : null;
  } catch {
    return null;
  }
};

const missingFrom = (env: Env): string[] => [
  ...NEEDED.filter((name) => !env[name]?.trim()),
  ...(env['HENA_API_URL']?.trim() && !safeUrl(env['HENA_API_URL'].trim()) ? ['HENA_API_URL'] : []),
];

export const readHenaConfig = (env: Env): HenaConfig | null => {
  const apiUrl = safeUrl(env['HENA_API_URL']?.trim() || DEFAULT_URL);
  if (missingFrom(env).length > 0 || !apiUrl) return null;
  const [apiKey = '', channelId = '', webhookSecret = ''] = NEEDED.map((name) => env[name]?.trim());
  return { apiUrl, apiKey, channelId, webhookSecret };
};

const modeOf = (key: string): MessagingStatus['mode'] => {
  if (key.startsWith('hena_test_')) return 'test';
  return key.startsWith('hena_live_') ? 'live' : null;
};

export const messagingStatus = (env: Env): MessagingStatus => {
  const missing = missingFrom(env);
  return { ready: missing.length === 0, missing, mode: modeOf(env['HENA_API_KEY']?.trim() ?? '') };
};
