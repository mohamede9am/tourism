import { NextResponse, type NextRequest } from 'next/server';
import {
  LAUNCH_SECTIONS,
  SECTION_COOKIE,
  canonicalHostRedirect,
  chooseSection,
  isSectionCode,
  orderSections,
  type SectionCode,
} from '@siyaha/seo-core';
import redirects from './lib/content/generated/redirects.json';

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

// Read here, not from lib/site, so the middleware bundle stays small.
const enabledSections = (): SectionCode[] => {
  const fromEnv = (process.env.ENABLED_SECTIONS ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(isSectionCode);
  return orderSections(fromEnv.length ? fromEnv : LAUNCH_SECTIONS);
};

const MOVED: Readonly<Record<string, string>> = redirects;

/** Where a page that changed its address lives now. The list holds decoded paths; the request may be encoded. */
const movedTo = (pathname: string): string | undefined => {
  try {
    const path = decodeURI(pathname).replace(/\/+$/, '');
    return Object.hasOwn(MOVED, path) ? MOVED[path] : undefined;
  } catch {
    return undefined;
  }
};

const canonicalHost = (): string | null => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? '').host || null;
  } catch {
    return null;
  }
};

export default function middleware(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;

  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '';
  const canonical = canonicalHost();
  const hostTarget = canonical ? canonicalHostRedirect(host, canonical, pathname + search) : null;
  if (hostTarget) return NextResponse.redirect(hostTarget, 308);

  const moved = movedTo(pathname);
  if (moved) return NextResponse.redirect(new URL(moved + search, request.url), 308);

  const decision = chooseSection({
    pathname,
    search,
    cookie: request.cookies.get(SECTION_COOKIE)?.value,
    // English is the site's main language: `/` opens it for everyone who has not chosen another (owner, 2026-12-23).
    // Pass the browser's `accept-language` here instead to open the site in the visitor's own language.
    acceptLanguage: null,
    enabled: enabledSections(),
  });

  if (decision.action === 'redirect') {
    return NextResponse.redirect(new URL(decision.to, request.url), decision.status);
  }

  // Remember the section the visitor is reading, so `/` brings them back to it.
  const response = NextResponse.next();
  if (request.cookies.get(SECTION_COOKIE)?.value !== decision.section) {
    response.cookies.set(SECTION_COOKIE, decision.section, { path: '/', maxAge: COOKIE_MAX_AGE, sameSite: 'lax' });
  }
  return response;
}

export const config = {
  // Everything except Next internals, the API, the dashboard, and files (sitemap.xml, robots.txt, images).
  matcher: ['/((?!api|_next|dashboard|sitemaps|.*\\..*).*)'],
};
