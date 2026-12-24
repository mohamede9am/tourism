import { NextResponse } from 'next/server';

/**
 * Passes the booking calls on to the API from the server, so the browser talks to the site's own address only and
 * the API's address never appears in a page. Only the calls listed here go through.
 */
const ALLOWED = [
  /^availability\/[a-z0-9-]{1,80}$/,
  /^availability\/on\/\d{4}-\d{2}-\d{2}$/,
  /^checkout$/,
  /^checkout\/quote$/,
  /^checkout\/providers$/,
  /^bookings\/[A-Z0-9-]{4,32}$/,
  /^reviews$/,
];
const MAX_BYTES = 8192;
// Opening a payment page waits for the provider, so this is longer than a page's own patience.
const TIMEOUT_MS = 25_000;

const offline = (status: number): Response => NextResponse.json({ error: { code: 'shop_offline' } }, { status });

async function forward(request: Request, context: { params: Promise<{ path: string[] }> }): Promise<Response> {
  const base = process.env.API_INTERNAL_URL;
  const path = (await context.params).path.join('/');
  if (!ALLOWED.some((pattern) => pattern.test(path)))
    return NextResponse.json({ error: { code: 'not_found' } }, { status: 404 });
  if (!base) return offline(503);
  const body = request.method === 'GET' ? undefined : await request.text();
  if (body && body.length > MAX_BYTES) return NextResponse.json({ error: { code: 'invalid_input' } }, { status: 413 });
  try {
    const response = await fetch(`${base.replace(/\/+$/, '')}/api/public/${path}${new URL(request.url).search}`, {
      method: request.method,
      ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: 'no-store',
    });
    return new NextResponse(await response.text(), {
      status: response.status,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  } catch {
    return offline(502);
  }
}

export { forward as GET, forward as POST };
