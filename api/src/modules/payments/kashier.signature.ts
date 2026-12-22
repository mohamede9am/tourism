import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Kashier signs the fields it lists in `data.signatureKeys`, not the raw body: sort the keys, build `key=value&…`
 * with only the values URL-encoded, HMAC-SHA256 with the payment API key, hex, compared with `x-kashier-signature`.
 *
 * Kashier sends no timestamp in the signature, so a replayed body still verifies. Correctness comes from applying a
 * payment once, not from this check.
 */
type Scalar = string | number | boolean;
const isScalar = (value: unknown): value is Scalar => ['string', 'number', 'boolean'].includes(typeof value);
const MAX_KEYS = 50;
const KEY = /^[A-Za-z0-9_.]{1,64}$/;

/** The keys Kashier says it signed, or null when the list is missing or not a plain list of field names. */
const signedKeys = (fields: Record<string, unknown>): string[] | null => {
  const keys = fields['signatureKeys'];
  if (!Array.isArray(keys) || keys.length === 0 || keys.length > MAX_KEYS) return null;
  return keys.every((key): key is string => typeof key === 'string' && KEY.test(key)) ? [...keys].sort() : null;
};

/** One `key=value` of the signed string, or null for a value that is not a plain one. */
const signedPart = (key: string, value: unknown): string | null => {
  if (value === undefined || value === null) return `${key}=`;
  return isScalar(value) ? `${key}=${encodeURIComponent(String(value))}` : null;
};

/** The signed string, or null when the payload does not have the shape Kashier signs. */
export function kashierSignedString(data: unknown): string | null {
  if (!data || typeof data !== 'object') return null;
  const fields = data as Record<string, unknown>;
  const parts = signedKeys(fields)?.map((key) => signedPart(key, fields[key]));
  return parts && parts.every((part): part is string => part !== null) ? parts.join('&') : null;
}

/** Checks a Kashier webhook. `body` is the parsed JSON: Kashier signs fields, so the body has to be read first. */
export function verifyKashierSignature(body: unknown, header: string | undefined, apiKey: string): boolean {
  if (!header || !apiKey || !/^[0-9a-f]{64}$/i.test(header.trim())) return false;
  const data = body && typeof body === 'object' ? (body as Record<string, unknown>)['data'] : undefined;
  const signed = kashierSignedString(data);
  if (signed === null) return false;
  const expected = createHmac('sha256', apiKey).update(signed).digest();
  const got = Buffer.from(header.trim().toLowerCase(), 'hex');
  return got.length === expected.length && timingSafeEqual(got, expected);
}

/** Builds the header for a payload, for tests. */
export function signKashierData(data: unknown, apiKey: string): string {
  const signed = kashierSignedString(data);
  if (signed === null) throw new Error('payload has no signatureKeys');
  return createHmac('sha256', apiKey).update(signed).digest('hex');
}
