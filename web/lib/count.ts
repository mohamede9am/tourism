export interface Counted {
  readonly before: string;
  readonly value: number;
  readonly after: string;
  readonly decimals: number;
  /** Written with a comma between thousands. */
  readonly grouped: boolean;
}

/** A bare number of this size is more likely a year of the first centuries than an amount. */
const LARGEST_BARE = 300;

/** A year, written as four digits, or as three with nothing beside them to say what is counted. */
const isYear = (digits: string, text: string): boolean =>
  /^\d{4}$/.test(digits) || (digits === text && /^\d+$/.test(digits) && Number(digits) > LARGEST_BARE);

/**
 * The number in a figure's words, ready to run up to its value: "about 2.3 million" is 2.3. Null when there is none,
 * when there is more than one (a range), when it reads as a year, and for a decimal comma, which the running number
 * would not be written with.
 */
export const counted = (text: string): Counted | null => {
  const found = [...text.matchAll(/\d+(?:[.,]\d+)*/g)];
  const [match] = found;
  if (!match || found.length > 1) return null;
  const [digits] = match;
  const grouped = /^\d{1,3}(?:,\d{3})+$/.test(digits);
  const value = Number(grouped ? digits.replace(/,/g, '') : digits);
  if (Number.isNaN(value) || isYear(digits, text)) return null;
  const decimals = digits.split('.')[1]?.length ?? 0;
  const [before, after] = [text.slice(0, match.index), text.slice(match.index + digits.length)];
  return { before, value, after, decimals, grouped };
};

/** The words again with the number part of the way there: at the end, exactly what the page was written with. */
export const wordsAt = ({ before, value, after, decimals, grouped }: Counted, share: number): string => {
  const now = value * share;
  const digits = new Intl.NumberFormat('en', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: grouped,
  }).format(now);
  return `${before}${digits}${after}`;
};
