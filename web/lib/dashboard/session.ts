import { cookies } from 'next/headers';
import { cache } from 'react';
import type { Me } from './team/types';
import { DEFAULT_DASH_LOCALE, isDashLocale, type DashLocale } from './i18n';

export const SESSION_COOKIE = 'dash_session';
export const LOCALE_COOKIE = 'dash_locale';

/** Where the API lives, as seen from the web server. Never sent to the browser. */
export const apiBase = (): string => (process.env.API_INTERNAL_URL ?? 'http://localhost:5000').replace(/\/+$/, '');

export const sessionToken = async (): Promise<string | null> => (await cookies()).get(SESSION_COOKIE)?.value ?? null;

export const dashLocale = async (): Promise<DashLocale> => {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isDashLocale(value) ? value : DEFAULT_DASH_LOCALE;
};

/** The session cookie: unreadable by scripts, sent only to the dashboard, only over HTTPS in production. */
export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.NODE_ENV === 'production',
  path: '/dashboard',
  maxAge: 60 * 60 * 12,
} as const;

/** Who is signed in, or null when nobody is or the session has ended. Asked once for each page. */
export const currentUser = cache(async (): Promise<Me | null> => {
  const token = await sessionToken();
  if (!token) return null;
  const response = await fetch(`${apiBase()}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  }).catch(() => null);
  return response?.ok ? ((await response.json()) as Me) : null;
});
