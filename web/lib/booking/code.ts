/**
 * A discount code that came in a partner's link (`?code=NILE10`), kept in this browser until the visitor books. It
 * names the partner's code and nothing about the visitor.
 */
const KEY = 'siyaha.code';
const KEEP_MS = 30 * 86_400_000;
const SHAPE = /^[A-Z0-9]{3,24}$/;

export const cleanCode = (typed: string): string => typed.trim().toUpperCase();

export const rememberCode = (search: string, now = Date.now()): void => {
  const code = cleanCode(new URLSearchParams(search).get('code') ?? '');
  if (!SHAPE.test(code)) return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ code, until: now + KEEP_MS }));
  } catch {
    // Storage can be off: the visitor can still type the code.
  }
};

export const savedCode = (now = Date.now()): string => {
  try {
    const { code, until } = JSON.parse(localStorage.getItem(KEY) ?? '{}') as { code?: string; until?: number };
    return code && SHAPE.test(code) && (until ?? 0) > now ? code : '';
  } catch {
    return '';
  }
};
