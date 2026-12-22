import { absoluteUrl } from './routes';
import { DEFAULT_SECTION, SECTIONS, orderSections, type SectionCode } from './sections';

/** One published version of a page in one section. */
export interface Translation {
  readonly section: SectionCode;
  readonly path: string;
}

export interface Alternates {
  /** hreflang value -> absolute URL, including `x-default`. Empty when the page exists in one section only. */
  readonly languages: Readonly<Record<string, string>>;
}

/**
 * hreflang for a page. Only translations that are really published in an enabled section are listed: a missing
 * translation is never pointed at another language's page. A page that exists in one section carries no alternates
 * at all. `x-default` is the default section's version when it exists, otherwise the first one in section order.
 */
export const buildAlternates = (
  baseUrl: string,
  translations: readonly Translation[],
  enabled: readonly SectionCode[],
): Alternates => {
  const bySection = new Map<SectionCode, string>();
  for (const item of translations) {
    if (enabled.includes(item.section) && !bySection.has(item.section)) bySection.set(item.section, item.path);
  }
  const ordered = orderSections([...bySection.keys()]);
  if (ordered.length < 2) return { languages: {} };

  const languages: Record<string, string> = {};
  for (const code of ordered) {
    languages[SECTIONS[code].hreflang] = absoluteUrl(baseUrl, bySection.get(code) as string);
  }
  const fallback = bySection.has(DEFAULT_SECTION) ? DEFAULT_SECTION : (ordered[0] as SectionCode);
  languages['x-default'] = absoluteUrl(baseUrl, bySection.get(fallback) as string);
  return { languages };
};

/** A page is always its own canonical: one section's page never canonicalises to another section. */
export const canonicalUrl = (baseUrl: string, path: string): string => absoluteUrl(baseUrl, path);
