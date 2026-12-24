import { createHash, randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from 'node:crypto';
import { z } from 'zod';

/** OWASP's scrypt setting for about 32 MB a guess. Stored with each hash, so it can be raised later. */
const LOG_N = 15;
const BLOCK = 8;
const PARALLEL = 3;
const KEY_BYTES = 32;

interface Cost {
  readonly logN: number;
  readonly r: number;
  readonly p: number;
}

const derive = (password: string, salt: Buffer, { logN, r, p }: Cost): Promise<Buffer> => {
  const options: ScryptOptions = { N: 2 ** logN, r, p, maxmem: 256 * 2 ** logN * r };
  return new Promise((resolve, reject) => {
    scrypt(password.normalize('NFKC'), salt, KEY_BYTES, options, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
};

export const hashPassword = async (password: string): Promise<string> => {
  const salt = randomBytes(16);
  const key = await derive(password, salt, { logN: LOG_N, r: BLOCK, p: PARALLEL });
  return ['scrypt', LOG_N, BLOCK, PARALLEL, salt.toString('base64url'), key.toString('base64url')].join('$');
};

export const passwordMatches = async (password: string, stored: string): Promise<boolean> => {
  const [scheme, logN, r, p, salt, key] = stored.split('$');
  if (scheme !== 'scrypt' || !salt || !key) return false;
  const expected = Buffer.from(key, 'base64url');
  const cost = { logN: Number(logN), r: Number(r), p: Number(p) };
  return timingSafeEqual(await derive(password, Buffer.from(salt, 'base64url'), cost), expected);
};

const COMMON = ['password', '123456', 'qwerty', 'abcdef', 'admin', 'welcome', 'letmein', 'cairo', 'egypt', 'siyaha'];

/** Long, and not a common word with a tail. No rules about symbols: they make people write passwords down. */
export const newPassword = z
  .string()
  .min(12, 'At least 12 characters')
  .max(128)
  .refine((value) => new Set(value).size >= 6, 'Too few different characters')
  .refine((value) => {
    const rest = COMMON.reduce((text, word) => text.replaceAll(word, ''), value.toLowerCase());
    return rest.replace(/[\d\W_]/g, '').length >= 4 || rest.length >= 10;
  }, 'Too easy to guess');

/** A secret for a session or an invitation. Only its fingerprint is stored, so a copy of the database opens nothing. */
export const newSecret = (): string => randomBytes(32).toString('base64url');
export const fingerprint = (secret: string): string => createHash('sha256').update(secret).digest('base64url');
