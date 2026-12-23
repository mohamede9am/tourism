/** Calendar arithmetic on `YYYY-MM-DD` strings. Days are Cairo's days: a trip happens on a date there. */
const DAY_MS = 86_400_000;
const toTime = (day: string): number => Date.parse(`${day}T00:00:00Z`);
const toDay = (time: number): string => new Date(time).toISOString().slice(0, 10);

export const addDays = (day: string, count: number): string => toDay(toTime(day) + count * DAY_MS);

/** Today's date in Cairo, whatever zone the visitor's device is in. */
export const cairoToday = (now: Date = new Date()): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(now);

export const monthOf = (day: string): string => `${day.slice(0, 7)}-01`;

export const addMonths = (month: string, count: number): string => {
  const date = new Date(toTime(month));
  date.setUTCMonth(date.getUTCMonth() + count);
  return toDay(date.getTime());
};

const daysIn = (month: string): number => Math.round((toTime(addMonths(month, 1)) - toTime(month)) / DAY_MS);

/** The first day of the week where the language is spoken: 0 is Sunday. Saturday for Arabic, Monday otherwise. */
export const weekStartOf = (locale: string): number => (locale.startsWith('ar') ? 6 : 1);

/** The month as the cells of a grid: nulls first, so the first day falls under its weekday. */
export const monthCells = (month: string, weekStart: number): (string | null)[] => {
  const lead = (new Date(toTime(month)).getUTCDay() - weekStart + 7) % 7;
  const days = Array.from({ length: daysIn(month) }, (_, index) => addDays(month, index));
  return [...Array.from<null>({ length: lead }).fill(null), ...days];
};

/** The seven weekday names, short, starting on the week's first day. */
export const weekdayNames = (locale: string, weekStart: number): string[] => {
  const format = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });
  // 4 January 1970 was a Sunday.
  return Array.from({ length: 7 }, (_, index) => format.format(new Date((3 + weekStart + index) * DAY_MS)));
};

/** `full` for a date read on its own; `short` for a chip, where the weekday and the month's name are enough. */
export const formatDay = (day: string, locale: string, style: 'full' | 'short' = 'full'): string =>
  new Intl.DateTimeFormat(
    locale,
    style === 'full'
      ? { dateStyle: 'full', timeZone: 'UTC' }
      : { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' },
  ).format(new Date(toTime(day)));

export const formatMonth = (month: string, locale: string): string =>
  new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(toTime(month)));

/** US dollars, written the same way in every language. Cents are shown only when there are some. */
export const formatUsd = (minor: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: minor % 100 === 0 ? 0 : 2,
  }).format(minor / 100);
