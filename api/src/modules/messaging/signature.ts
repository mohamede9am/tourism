import { createHmac, timingSafeEqual } from 'node:crypto';

const PREFIX = 'whsec_';
const TOLERANCE_SECONDS = 5 * 60;

export interface SignedHeaders {
  readonly id: string | undefined;
  readonly timestamp: string | undefined;
  readonly signature: string | undefined;
}

const keyOf = (secret: string): Buffer | null => {
  const key = Buffer.from(secret.startsWith(PREFIX) ? secret.slice(PREFIX.length) : '', 'base64');
  return key.length >= 16 ? key : null;
};

const recent = (timestamp: string, nowSeconds: number): boolean =>
  /^\d{1,12}$/.test(timestamp) && Math.abs(nowSeconds - Number(timestamp)) <= TOLERANCE_SECONDS;

/** Hena signs as Standard Webhooks does: HMAC-SHA256 of `id.timestamp.body`, on the body exactly as it arrived. */
export const verifyHenaSignature = (
  raw: Buffer,
  { id, timestamp, signature }: SignedHeaders,
  { secret, nowSeconds }: { readonly secret: string; readonly nowSeconds: number },
): boolean => {
  const key = keyOf(secret);
  if (!key || !id || !timestamp || !signature || !recent(timestamp, nowSeconds)) return false;
  const wanted = createHmac('sha256', key).update(`${id}.${timestamp}.`).update(raw).digest();
  return signature
    .split(' ')
    .slice(0, 10)
    .filter((part) => part.startsWith('v1,'))
    .map((part) => Buffer.from(part.slice(3), 'base64'))
    .some((given) => given.length === wanted.length && timingSafeEqual(given, wanted));
};
