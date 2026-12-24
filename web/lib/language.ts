import { SECTIONS, type SectionCode } from '@siyaha/seo-core';

/** The languages the site's own words are written in. A section is a market; two of them share Arabic. */
export type Language = 'en' | 'ar' | 'de';

/** Russian has no words of its own yet, so that section would show English until it does. */
const LANGUAGES: Readonly<Record<SectionCode, Language>> = { en: 'en', ar: 'ar', eg: 'ar', de: 'de', ru: 'en' };

export const languageOf = (section: string): Language => LANGUAGES[section as SectionCode] ?? 'en';

/** The one place that chooses a text by language. A language without its own text gets the English. */
export const inLanguage = <T>(section: string, words: { readonly en: T } & Partial<Readonly<Record<Language, T>>>): T =>
  words[languageOf(section)] ?? words.en;

/** For dates and names, and for numbers: Arabic pages keep Latin digits, as the rest of the site does. */
export const dateLocale = (section: string): string => inLanguage(section, { en: 'en-GB', ar: 'ar', de: 'de-DE' });
export const numberLocale = (section: string): string =>
  inLanguage(section, { en: 'en', ar: 'ar-EG-u-nu-latn', de: 'de-DE' });

/** The languages of a tour's guides, named in the reader's language, with the reader's own one first. */
export const guideLanguageNames = (
  section: SectionCode,
  codes: readonly string[],
): { readonly code: string; readonly name: string }[] => {
  const own = languageOf(section);
  const names = new Intl.DisplayNames([SECTIONS[section].language], { type: 'language' });
  return [...codes]
    .sort((a, b) => Number(b === own) - Number(a === own))
    .map((code) => ({ code, name: names.of(code) ?? code }));
};
