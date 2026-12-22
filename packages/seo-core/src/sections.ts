/**
 * A site section is the first URL segment. It is a market, not only a language: `ar` (Gulf) and `eg` (Egypt) share
 * Arabic and differ in products and audience.
 */
export const SECTION_CODES = ['en', 'ar', 'de', 'ru', 'eg'] as const;
export type SectionCode = (typeof SECTION_CODES)[number];

export interface Section {
  readonly code: SectionCode;
  /** BCP 47 language of the content, used for the `lang` attribute. */
  readonly language: string;
  /** The value announced in hreflang. */
  readonly hreflang: string;
  readonly dir: 'ltr' | 'rtl';
  /** ISO 4217 currency. Every section prices in US dollars (owner, 2026-12-22): one price list, no local currencies. */
  readonly currency: string;
}

export const SECTIONS: Readonly<Record<SectionCode, Section>> = {
  en: { code: 'en', language: 'en', hreflang: 'en', dir: 'ltr', currency: 'USD' },
  ar: { code: 'ar', language: 'ar', hreflang: 'ar', dir: 'rtl', currency: 'USD' },
  de: { code: 'de', language: 'de', hreflang: 'de', dir: 'ltr', currency: 'USD' },
  ru: { code: 'ru', language: 'ru', hreflang: 'ru', dir: 'ltr', currency: 'USD' },
  eg: { code: 'eg', language: 'ar-EG', hreflang: 'ar-EG', dir: 'rtl', currency: 'USD' },
};

/** Search engines and visitors with no match land here. */
export const DEFAULT_SECTION: SectionCode = 'en';

/** Sections live at launch. The others are switched on from settings. */
export const LAUNCH_SECTIONS: readonly SectionCode[] = ['en', 'ar'];

export const isSectionCode = (value: unknown): value is SectionCode =>
  typeof value === 'string' && (SECTION_CODES as readonly string[]).includes(value);

/** Keeps the canonical order of SECTION_CODES whatever order the caller gives. */
export const orderSections = (enabled: readonly SectionCode[]): SectionCode[] =>
  SECTION_CODES.filter((code) => enabled.includes(code));
