import type { SectionCode } from './sections';

const MAX_LENGTH = 80;

const GERMAN: Readonly<Record<string, string>> = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };

const RUSSIAN: Readonly<Record<string, string>> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'e',
  ж: 'zh',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'kh',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'shch',
  ъ: '',
  ы: 'y',
  ь: '',
  э: 'e',
  ю: 'yu',
  я: 'ya',
};

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
// Harakat, tatweel and the Quranic marks: they change how a word looks, not what people type in search.
const ARABIC_MARKS = /\p{Mn}|\u0640/gu;

const mapChars = (text: string, table: Readonly<Record<string, string>>): string =>
  Array.from(text, (char) => table[char] ?? char).join('');

const hyphenate = (text: string, keep: RegExp): string =>
  text.replace(keep, '-').replace(/-{2,}/g, '-').replace(/^-|-$/g, '');

const cut = (slug: string): string => {
  if (slug.length <= MAX_LENGTH) return slug;
  const clipped = slug.slice(0, MAX_LENGTH);
  const lastHyphen = clipped.lastIndexOf('-');
  return (lastHyphen > 20 ? clipped.slice(0, lastHyphen) : clipped).replace(/-$/, '');
};

const arabicSlug = (text: string): string => {
  const cleaned = Array.from(text.normalize('NFKC').replace(ARABIC_MARKS, ''), (char) => {
    const digit = ARABIC_DIGITS.indexOf(char);
    return digit === -1 ? char : String(digit);
  }).join('');
  return hyphenate(cleaned.toLowerCase(), /[^\u0621-\u064Aa-z0-9]+/g);
};

const latinSlug = (text: string, section: SectionCode): string => {
  let value = text.toLowerCase();
  if (section === 'de') value = mapChars(value, GERMAN);
  if (section === 'ru') value = mapChars(value, RUSSIAN);
  value = value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  return hyphenate(value, /[^a-z0-9]+/g);
};

/**
 * One slug rule per section (docs/seo/02-url-architecture.md): ASCII for English and German, transliterated Latin
 * for Russian, Arabic script kept for Arabic. Returns an empty string when nothing usable is left; the caller must
 * refuse an empty slug.
 */
export const slugify = (text: string, section: SectionCode): string => {
  const isArabic = section === 'ar' || section === 'eg';
  return cut(isArabic ? arabicSlug(text) : latinSlug(text, section));
};

export const isValidSlug = (slug: string): boolean =>
  slug.length > 0 && slug.length <= MAX_LENGTH && /^[\u0621-\u064Aa-z0-9]+(?:-[\u0621-\u064Aa-z0-9]+)*$/.test(slug);
