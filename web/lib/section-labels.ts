import type { SectionCode } from '@siyaha/seo-core';

/** Each language in its own words. */
export const SECTION_LABELS: Readonly<Record<SectionCode, string>> = {
  en: 'English',
  ar: 'العربية',
  de: 'Deutsch',
  ru: 'Русский',
  eg: 'مصر',
};

/** The same in one or two letters, for the header on a phone. */
export const SECTION_SHORT: Readonly<Record<SectionCode, string>> = {
  en: 'EN',
  ar: 'ع',
  de: 'DE',
  ru: 'RU',
  eg: 'مصر',
};
