import type { DashLocale } from '@/lib/dashboard/i18n';

/** Calendar days as `YYYY-MM-DD` strings in UTC, matching how the API stores trip dates. */
const DAY_MS = 86_400_000;
const toDay = (time: number): string => new Date(time).toISOString().slice(0, 10);
const toTime = (day: string): number => Date.parse(`${day}T00:00:00Z`);

export const today = (): string => toDay(Date.now());
export const addDays = (day: string, days: number): string => toDay(toTime(day) + days * DAY_MS);

/** First day of the month that `day` falls in. */
export const monthStart = (day: string): string => `${day.slice(0, 7)}-01`;

export const shiftMonth = (month: string, by: number): string => {
  const date = new Date(toTime(month));
  date.setUTCMonth(date.getUTCMonth() + by);
  return toDay(date.getTime());
};

// The week starts on Saturday in Egypt and on Monday in the English view.
const WEEK_START: Readonly<Record<DashLocale, number>> = { ar: 6, en: 1 };

/** The six weeks shown for a month: 42 days, starting on the locale's first weekday. */
export const monthGrid = (month: string, locale: DashLocale): string[] => {
  const weekday = new Date(toTime(month)).getUTCDay();
  const lead = (weekday - WEEK_START[locale] + 7) % 7;
  const first = addDays(month, -lead);
  return Array.from({ length: 42 }, (_, index) => addDays(first, index));
};

export const weekdayNames = (locale: DashLocale): string[] => {
  const format = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });
  // 2023-01-01 was a Sunday, so day index N is that date plus N.
  return Array.from({ length: 7 }, (_, index) =>
    format.format(toTime('2023-01-01') + ((WEEK_START[locale] + index) % 7) * DAY_MS),
  );
};

export const formatMonth = (month: string, locale: DashLocale): string =>
  new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(toTime(month));

export const formatDay = (day: string, locale: DashLocale): string =>
  new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    toTime(day),
  );

export const dayNumber = (day: string): number => Number(day.slice(8));
