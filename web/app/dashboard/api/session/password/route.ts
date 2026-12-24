import { NextResponse } from 'next/server';
import { apiBase, sessionToken } from '@/lib/dashboard/session';

/** Changes the signed-in person's own password. */
export async function POST(request: Request): Promise<Response> {
  const token = await sessionToken();
  if (!token) return NextResponse.json({ error: { code: 'unauthorized' } }, { status: 401 });
  const answer = await fetch(`${apiBase()}/api/auth/password`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: await request.text(),
    cache: 'no-store',
  }).catch(() => null);
  if (!answer) return NextResponse.json({ error: { code: 'unreachable' } }, { status: 502 });
  if (answer.status === 204) return new Response(null, { status: 204 });
  return NextResponse.json(await answer.json().catch(() => null), { status: answer.status });
}
