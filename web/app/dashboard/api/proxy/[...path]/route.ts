import { NextResponse } from 'next/server';
import { apiBase, sessionToken } from '@/lib/dashboard/session';

type Context = { params: Promise<{ path: string[] }> };

// Only the admin areas the dashboard uses may be reached through the proxy.
const ALLOWED = new Set([
  'notes',
  'integrations',
  'bookings',
  'assistant',
  'catalog',
  'leads',
  'measure',
  'settings',
  'availability',
  'coupons',
  'payments',
  'reviews',
  'questions',
  'content',
  'media',
  'packages',
  'redirects',
  'seo',
  'writer',
  'publishing',
  'users',
  'audit',
]);

/** JSON and photos are all the dashboard ever sends; anything else is passed on as JSON and refused there. */
const typeOf = (request: Request): string => {
  const type = request.headers.get('content-type') ?? '';
  return /^image\/[a-z+.-]+$/.test(type) ? type : 'application/json';
};

/**
 * Forwards a dashboard request to the API with the session's token. The token stays on the server: the browser
 * only ever holds an unreadable cookie.
 */
const forward = async (request: Request, { params }: Context): Promise<Response> => {
  const token = await sessionToken();
  if (!token) return NextResponse.json({ error: { code: 'unauthorized' } }, { status: 401 });
  const { path } = await params;
  if (!path[0] || !ALLOWED.has(path[0])) return NextResponse.json({ error: { code: 'not_found' } }, { status: 404 });

  const target = `${apiBase()}/api/admin/${path.map(encodeURIComponent).join('/')}${new URL(request.url).search}`;
  const hasBody = request.method !== 'GET' && request.method !== 'DELETE';
  try {
    const response = await fetch(target, {
      method: request.method,
      headers: { Authorization: `Bearer ${token}`, ...(hasBody ? { 'Content-Type': typeOf(request) } : {}) },
      ...(hasBody ? { body: await request.arrayBuffer() } : {}),
      cache: 'no-store',
    });
    if (response.status === 204) return new Response(null, { status: 204 });
    const photo = response.headers.get('content-type') === 'image/webp';
    return new Response(await response.arrayBuffer(), {
      status: response.status,
      headers: photo
        ? { 'Content-Type': 'image/webp', 'Cache-Control': 'private, max-age=31536000, immutable' }
        : { 'Content-Type': 'application/json; charset=utf-8' },
    });
  } catch {
    return NextResponse.json({ error: { code: 'unreachable' } }, { status: 502 });
  }
};

export { forward as GET, forward as POST, forward as PUT, forward as PATCH, forward as DELETE };
