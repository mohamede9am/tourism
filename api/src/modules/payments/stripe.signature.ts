import { createHmac, timingSafeEqual } from 'node:crypto';

/** How far the webhook's timestamp may be from our clock: Stripe's own default tolerance. */
export const STRIPE_TOLERANCE_SECONDS = 5 * 60;

const HEX = /^[0-9a-f]{64}$/i;

interface Parsed {
  readonly timestamp: number;
  readonly signatures: readonly Buffer[];
}

/** `t=…,v1=…[,v1=…]`. `v0`, the test scheme, is left out. Null for a header that is not in that shape. */
const parseHeader = (header: string): Parsed | null => {
  const pairs = header.split(',').map((part) => part.split('=').map((piece) => piece.trim()));
  if (pairs.some((pair) => pair.length !== 2 || !pair[0])) return null;
  const stamp = pairs.find(([key]) => key === 't')?.[1] ?? '';
  const signatures = pairs
    .filter(([key, value]) => key === 'v1' && HEX.test(value ?? ''))
    .map(([, value]) => Buffer.from(value ?? '', 'hex'));
  return /^\d{1,12}$/.test(stamp) && signatures.length > 0 ? { timestamp: Number(stamp), signatures } : null;
};

/**
 * Checks Stripe's `Stripe-Signature` header on the RAW body: HMAC-SHA256 of `t.body` with the endpoint secret. Any
 * `v1` may match, which is how Stripe rotates a secret, and the timestamp must be within five minutes.
 */
export function verifyStripeSignature(
  rawBody: Buffer,
  header: string | undefined,
  check: { readonly secret: string; readonly nowSeconds?: number },
): boolean {
  if (!header || !check.secret || header.length > 2048) return false;
  const parsed = parseHeader(header);
  if (!parsed) return false;
  const now = check.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (Math.abs(now - parsed.timestamp) > STRIPE_TOLERANCE_SECONDS) return false;
  const expected = createHmac('sha256', check.secret).update(`${parsed.timestamp}.`).update(rawBody).digest();
  return parsed.signatures.some((got) => got.length === expected.length && timingSafeEqual(got, expected));
}

/** Builds the header for a body, for tests. */
export function signStripeBody(rawBody: Buffer, secret: string, seconds: number): string {
  const v1 = createHmac('sha256', secret).update(`${seconds}.`).update(rawBody).digest('hex');
  return `t=${seconds},v1=${v1}`;
}
