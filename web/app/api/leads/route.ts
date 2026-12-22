import { NextResponse } from 'next/server';

/**
 * Passes a visitor's request on to the API from the server, so the browser talks to the site's own address only.
 * It always answers quickly and never with an error the visitor has to handle: WhatsApp opens whatever happens here,
 * and a lead that could not be stored is only a missing log line.
 */
const MAX_BYTES = 4096;

export async function POST(request: Request): Promise<Response> {
  const base = process.env.API_INTERNAL_URL;
  const body = await request.text();
  if (!base || body.length > MAX_BYTES) return new NextResponse(null, { status: 204 });
  try {
    await fetch(`${base.replace(/\/+$/, '')}/api/public/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      signal: AbortSignal.timeout(3000),
      cache: 'no-store',
    });
  } catch {
    // The API is down or slow. The visitor is already on WhatsApp; nothing to tell them.
  }
  return new NextResponse(null, { status: 204 });
}
