import { NextResponse } from 'next/server';

const MAX_BYTES = 512;

/**
 * Passes one count on to the API. The visitor's address and browser are not sent with it. It never answers with an
 * error: a count that was lost is not the visitor's problem.
 */
export async function POST(request: Request): Promise<Response> {
  const base = process.env.API_INTERNAL_URL;
  const body = await request.text();
  if (!base || body.length > MAX_BYTES) return new NextResponse(null, { status: 204 });
  try {
    await fetch(`${base.replace(/\/+$/, '')}/api/public/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      signal: AbortSignal.timeout(2000),
      cache: 'no-store',
    });
  } catch {
    // The API is down or slow: the count is lost, the page is not.
  }
  return new NextResponse(null, { status: 204 });
}
