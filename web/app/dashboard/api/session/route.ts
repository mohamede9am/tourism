import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { isDashLocale } from '@/lib/dashboard/i18n';
import { LOCALE_COOKIE, SESSION_COOKIE, apiBase, sessionCookieOptions } from '@/lib/dashboard/session';

const tokenWorks = async (token: string): Promise<boolean | null> => {
  try {
    const response = await fetch(`${apiBase()}/api/admin/notes/categories`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    return response.ok;
  } catch {
    return null;
  }
};

/** Sign in: the token is checked against the API and kept in a cookie scripts cannot read. */
export async function POST(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => null)) as { token?: unknown } | null;
  const token = typeof body?.token === 'string' ? body.token.trim() : '';
  if (!token) return NextResponse.json({ error: 'wrong' }, { status: 401 });
  const works = await tokenWorks(token);
  if (works === null) return NextResponse.json({ error: 'unreachable' }, { status: 502 });
  if (!works) return NextResponse.json({ error: 'wrong' }, { status: 401 });
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions);
  return NextResponse.json({ ok: true });
}

/** Sign out. */
export async function DELETE(): Promise<Response> {
  (await cookies()).set(SESSION_COOKIE, '', { ...sessionCookieOptions, maxAge: 0 });
  return NextResponse.json({ ok: true });
}

/** Switch the dashboard's language. */
export async function PATCH(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => null)) as { locale?: unknown } | null;
  if (!isDashLocale(body?.locale)) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  (await cookies()).set(LOCALE_COOKIE, body.locale, {
    path: '/dashboard',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
  return NextResponse.json({ ok: true });
}
