import { sectionOfPath } from './routes';
import { DEFAULT_SECTION, isSectionCode, type SectionCode } from './sections';

export const SECTION_COOKIE = 'site_section';

export type SectionDecision =
  | { readonly action: 'none'; readonly section: SectionCode }
  | { readonly action: 'redirect'; readonly to: string; readonly status: 307 | 308 };

export interface SectionChoiceInput {
  readonly pathname: string;
  readonly search?: string;
  readonly cookie?: string | undefined;
  readonly acceptLanguage?: string | null | undefined;
  readonly enabled: readonly SectionCode[];
}

interface Preference {
  readonly tag: string;
  readonly quality: number;
}

const parseAcceptLanguage = (header: string): Preference[] =>
  header
    .split(',')
    .map((part) => {
      const [tag = '', ...params] = part.trim().split(';');
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      const quality = q ? Number(q.slice(2)) : 1;
      return { tag: tag.toLowerCase(), quality: Number.isFinite(quality) ? quality : 0 };
    })
    .filter((item) => item.tag && item.tag !== '*' && item.quality > 0)
    .sort((a, b) => b.quality - a.quality);

const sectionForTag = (tag: string, enabled: readonly SectionCode[]): SectionCode | null => {
  const [language = '', region = ''] = tag.split('-');
  if (language === 'ar') {
    // Egyptian Arabic gets the Egypt section once it is open; every other Arabic reader gets the Gulf section.
    if (region === 'eg' && enabled.includes('eg')) return 'eg';
    return enabled.includes('ar') ? 'ar' : null;
  }
  return isSectionCode(language) && language !== 'eg' && enabled.includes(language) ? language : null;
};

const fallbackSection = (enabled: readonly SectionCode[]): SectionCode =>
  enabled.includes(DEFAULT_SECTION) ? DEFAULT_SECTION : (enabled[0] ?? DEFAULT_SECTION);

/** The path with a (disabled) section prefix removed, so `/de/tours/a` becomes `/tours/a`. */
const withoutSection = (pathname: string, section: SectionCode | null): string =>
  section ? pathname.slice(section.length + 1) || '/' : pathname;

/** The best enabled section for an Accept-Language header, or the default one. */
export const negotiateSection = (
  acceptLanguage: string | null | undefined,
  enabled: readonly SectionCode[],
): SectionCode => {
  for (const { tag } of parseAcceptLanguage(acceptLanguage ?? '')) {
    const match = sectionForTag(tag, enabled);
    if (match) return match;
  }
  return fallbackSection(enabled);
};

/**
 * Where a request without a usable section goes.
 * - A path that already has an enabled section is served as is: a deep link is never moved to another language,
 *   so search engines and shared links always get the page they asked for.
 * - The home address `/` goes to the saved choice, then to the browser's language. Temporary (307), because the
 *   answer depends on the visitor.
 * - An old link with no section (`/tours/x`) moves for good (308) to the default section, unless the visitor has a
 *   saved choice.
 * The visitor's country or IP is never used: a tourist on hotel Wi-Fi in Cairo has an Egyptian address.
 */
export const chooseSection = (input: SectionChoiceInput): SectionDecision => {
  const { pathname, search = '', cookie, acceptLanguage, enabled } = input;
  const inPath = sectionOfPath(pathname);
  if (inPath && enabled.includes(inPath)) return { action: 'none', section: inPath };

  const saved = isSectionCode(cookie) && enabled.includes(cookie) ? cookie : null;
  const rest = withoutSection(pathname, inPath);
  if (rest === '/') {
    const target = saved ?? negotiateSection(acceptLanguage, enabled);
    return { action: 'redirect', to: `/${target}${search}`, status: 307 };
  }
  const target = saved ?? fallbackSection(enabled);
  return { action: 'redirect', to: `/${target}${rest}${search}`, status: saved ? 307 : 308 };
};

/** One host only: `www.` moves for good to the bare domain so search engines never see two copies. */
export const canonicalHostRedirect = (host: string, canonicalHost: string, pathAndSearch: string): string | null => {
  const clean = (host.split(',')[0] ?? '').trim().toLowerCase();
  return clean === `www.${canonicalHost.toLowerCase()}` ? `https://${canonicalHost}${pathAndSearch}` : null;
};
