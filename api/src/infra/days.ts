/**
 * Calendar days as `YYYY-MM-DD` strings, and the clock in Cairo. A trip happens on a date in Cairo, whatever zone the
 * server runs in, so "today" and "how long until the start" are always worked out there.
 */
const DAY_MS = 86_400_000;
const toTime = (day: string): number => Date.parse(`${day}T00:00:00Z`);

export const addDays = (day: string, count: number): string =>
  new Date(toTime(day) + count * DAY_MS).toISOString().slice(0, 10);

/** Whole days from `from` to `to`; negative when `to` is earlier. */
export const dayDiff = (from: string, to: string): number => Math.round((toTime(to) - toTime(from)) / DAY_MS);

/** 0 is Sunday, as `Date#getDay` counts. */
export const weekdayOf = (day: string): number => new Date(toTime(day)).getUTCDay();

export const daysFrom = (from: string, count: number): string[] =>
  Array.from({ length: Math.max(count, 0) }, (_, index) => addDays(from, index));

/** `08:30` as minutes after midnight. */
export const toMinutes = (time: string): number => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

const CAIRO = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Cairo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const CAIRO_OFFSET = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', timeZoneName: 'longOffset' });

/** How far Cairo is ahead of UTC at a moment, as `+02:00` or, in summer, `+03:00`. */
const offsetAt = (moment: Date): string =>
  CAIRO_OFFSET.formatToParts(moment)
    .find(({ type }) => type === 'timeZoneName')
    ?.value.replace('GMT', '') || '+00:00';

/** A date and a time in Cairo as a full ISO moment with its offset, e.g. `2027-02-10T08:00:00+02:00`. */
export const cairoMoment = (day: string, time: string): string =>
  `${day}T${time}:00${offsetAt(new Date(`${day}T${time}:00+02:00`))}`;

export interface CairoClock {
  /** Today's date in Cairo. */
  readonly day: string;
  /** Minutes since midnight in Cairo. */
  readonly minutes: number;
}

export const cairoClock = (now: Date): CairoClock => {
  const parts = new Map(CAIRO.formatToParts(now).map((part) => [part.type, part.value]));
  const read = (type: Intl.DateTimeFormatPartTypes): string => parts.get(type) ?? '00';
  return {
    day: `${read('year')}-${read('month')}-${read('day')}`,
    minutes: Number(read('hour')) * 60 + Number(read('minute')),
  };
};
