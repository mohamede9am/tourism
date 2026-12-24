/**
 * A stretch of time in whole years, BC years negative. A single year has `from` equal to `to`. The year before AD 1
 * is written -1 here, so a span that crosses the two eras is one year long in the drawing; nothing on the site is
 * drawn at a scale where that shows.
 */
export interface Span {
  readonly from: number;
  readonly to: number;
}

const BEFORE_ERA = /\bBCE?\b|v\.\s?Chr|ق\.?\s?م|قبل الميلاد/i;
/** "About 4,700 years ago" names no year, so it is not placed on a scale. */
const RELATIVE = /years? ago|vor .*Jahren|سنة|عام/;
const LATEST_YEAR = 2100;

const ARABIC_UNITS: Readonly<Record<string, number>> = {
  الاول: 1,
  الحادي: 1,
  الثاني: 2,
  الثالث: 3,
  الرابع: 4,
  الخامس: 5,
  السادس: 6,
  السابع: 7,
  الثامن: 8,
  التاسع: 9,
  العاشر: 10,
};

/** "السابع" is 7, "الخامس عشر" is 15, "العشرين" is 20, "الحادي والعشرين" is 21. */
const arabicOrdinal = (text: string): number | undefined => {
  const plain = text.replace(/[أإآ]/g, 'ا');
  const unit = Object.entries(ARABIC_UNITS).find(([word]) => plain.includes(word))?.[1];
  if (/العشر(ين|ون)/.test(plain)) return 20 + (unit ?? 0);
  if (unit === undefined) return undefined;
  return /(^|\s)عشر(\s|$)/.test(plain) && unit < 10 ? unit + 10 : unit;
};

const centurySpan = (first: number, last: number, before: boolean): Span =>
  before ? { from: -first * 100, to: -((last - 1) * 100 + 1) } : { from: (first - 1) * 100 + 1, to: last * 100 };

const centuries = (text: string, before: boolean): Span | null => {
  const english = /(\d{1,2})(?:st|nd|rd|th)(?:\s*[–-]\s*(\d{1,2})(?:st|nd|rd|th))?\s+centur/i.exec(text);
  if (english) return centurySpan(Number(english[1]), Number(english[2] ?? english[1]), before);
  const german = /(\d{1,2})\.(?:\s*(?:[–-]|bis)\s*(\d{1,2})\.)?\s+Jahrhundert/.exec(text);
  if (german) return centurySpan(Number(german[1]), Number(german[2] ?? german[1]), before);
  const arabic = /القرن\s+(.+)/.exec(text);
  if (!arabic?.[1]) return null;
  const digits = /^(\d{1,2})(?:\s*[–-]\s*(\d{1,2}))?/.exec(arabic[1]);
  if (digits) return centurySpan(Number(digits[1]), Number(digits[2] ?? digits[1]), before);
  const ordinal = arabicOrdinal(arabic[1]);
  return ordinal === undefined ? null : centurySpan(ordinal, ordinal, before);
};

const years = (text: string, before: boolean): Span | null => {
  const found = (text.replace(/(\d),(\d)/g, '$1$2').match(/\d{3,4}/g) ?? []).map(Number);
  const [first, second = first] = found;
  if (first === undefined || second === undefined || found.length > 2) return null;
  const span = before ? { from: -first, to: -second } : { from: first, to: second };
  return span.from <= span.to && span.to <= LATEST_YEAR ? span : null;
};

/**
 * The years a period as written on the page stands for: "c. 2551–2528 BC", "969", "13th–14th century",
 * "القرن السابع", "4 November 1922". Null when the text names no year, so the caller draws nothing rather than
 * guessing. The drawing is made from the same words the reader sees, so the two cannot disagree.
 */
export const parsePeriod = (text: string): Span | null => {
  const before = BEFORE_ERA.test(text);
  return centuries(text, before) ?? (RELATIVE.test(text) ? null : years(text, before));
};
