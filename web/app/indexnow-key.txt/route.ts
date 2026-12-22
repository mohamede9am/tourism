export const dynamic = 'force-dynamic';

/** IndexNow proves ownership by reading the key from this address. 404 until a key is configured. */
export function GET(): Response {
  const key = process.env.INDEXNOW_KEY ?? '';
  if (!/^[a-f0-9]{8,128}$/i.test(key)) return new Response('Not found', { status: 404 });
  return new Response(key, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
