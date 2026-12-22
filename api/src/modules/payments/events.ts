import { record } from './provider-http';
import { PaymentEventError } from './payments.types';

/** Small readers for provider payloads. Each one throws on a shape it does not know rather than guess. */
export const text = (value: unknown): string | undefined =>
  typeof value === 'string' && value.length > 0 && value.length <= 200 ? value : undefined;

export function need(value: unknown, what: string): string {
  const found = text(value);
  if (!found) throw new PaymentEventError(`missing ${what}`);
  return found;
}

/** An integer amount already in minor units. */
export function minorOf(value: unknown, what: string): number {
  const digits = typeof value === 'string' && /^\d{1,15}$/.test(value) ? Number(value) : NaN;
  const amount = typeof value === 'number' ? value : digits;
  if (!Number.isSafeInteger(amount) || amount < 0) throw new PaymentEventError(`bad ${what}`);
  return amount;
}

/** "85.00", "85" or 85 as 8500. */
export function minorFromMajor(value: unknown, what: string): number {
  const written = typeof value === 'number' ? String(value) : typeof value === 'string' ? value.trim() : '';
  const match = /^(\d{1,13})(?:\.(\d{1,2}))?$/.exec(written);
  if (!match) throw new PaymentEventError(`bad ${what}`);
  return Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
}

export const currencyOf = (value: unknown): string => {
  const code = typeof value === 'string' ? value.toUpperCase() : '';
  if (!/^[A-Z]{3}$/.test(code)) throw new PaymentEventError('bad currency');
  return code;
};

export function parseJson(body: string): Record<string, unknown> {
  try {
    return record(JSON.parse(body) as unknown);
  } catch {
    throw new PaymentEventError('body is not JSON');
  }
}
