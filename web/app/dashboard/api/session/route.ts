import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { isDashLocale } from '@/lib/dashboard/i18n';
import { LOCALE_COOKIE, SESSION_COOKIE, apiBase, sessionCookieOptions, sessionToken } from '@/lib/dashboard/session';

/** The ways in, each checked by the API: a password, the server's key, or an invitation. */
const WAYS = new Set(['login', 'setup', 'join']);

const fail = (code: string, status: number) => NextResponse.json({ error: { code } }, { status });

const ask = (path: string, init: RequestInit): Promise<Response | null> =>
  fetch(`${apiBase()}/api/auth/${path}`, { ...init, cache: 'no-store' }).catch(() => null);

interface Answer {
  readonly token?: string;
  readonly error?: { readonly code?: string };
}

/** The API's refusal, passed on with its own code. */
const refusal = (answer: Response, data: Answer | null): Response =>
  fail(data?.error?.code ?? 'unreachable', answer.ok ? 502 : answer.status);

/** Sign in. The session's token goes into a cookie scripts cannot read and never into the answer. */
export async function POST(request: Request): Promise<Response> {
  const { way = '', ...details } = (await request.json().catch(() => ({}))) as { way?: string };
  if (!WAYS.has(way)) return fail('invalid_input', 400);
  const answer = await ask(way, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(details),
  });
  if (!answer) return fail('unreachable', 502);
  const data = (await answer.json().catch(() => null)) as Answer | null;
  if (!answer.ok || !data?.token) return refusal(answer, data);
  (await cookies()).set(SESSION_COOKIE, data.token, sessionCookieOptions);
  return NextResponse.json({ ok: true });
}

/** Sign out: the session ends on the server too, so a copied cookie is worth nothing. */
export async function DELETE(): Promise<Response> {
  const token = await sessionToken();
  if (token) await ask('logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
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
