import { holdsPlace, type BookedExtra, type BookedLevel, type Booking } from '../bookings';
import { addDays, dayDiff, daysFrom, toMinutes, weekdayOf, type CairoClock } from '../../infra/days';
import type { DayState, DayView, Level, Party, ScheduleInput } from './availability.types';

export const partySize = (party: Party): number => party.adults + party.children;

const exceptionOn = (schedule: ScheduleInput, date: string) => schedule.exceptions.find((item) => item.date === date);

/**
 * The level a party takes: the one it asked for, or the first. Null when the tour is sold one way, undefined when it
 * asks for a level the tour does not have.
 */
export const levelOf = (schedule: ScheduleInput, id: string | undefined): Level | null | undefined =>
  id === undefined ? (schedule.levels[0] ?? null) : schedule.levels.find((item) => item.id === id);

/** A level as a booking keeps it: its words as they were sold. */
export const bookedLevel = ({ id, en, ar }: Level): BookedLevel => ({ id, en, ar });

/**
 * The price per adult for a party of this size: the first step that covers it, or the last one for a larger party,
 * with what its level adds.
 */
const perAdult = (schedule: ScheduleInput, party: Party): number | null => {
  const size = partySize(party);
  const tier = schedule.priceTiers.find((item) => size <= item.upTo) ?? schedule.priceTiers.at(-1);
  const level = levelOf(schedule, party.level);
  if (!tier || level === undefined) return null;
  return tier.perPersonMinor + (level?.addPerPersonMinor ?? 0);
};

/** What the party pays on a date, in US cents, or null when the tour has no price list. Whole cents at every step. */
export const totalFor = (schedule: ScheduleInput, party: Party, date: string): number | null => {
  const adult = perAdult(schedule, party);
  if (adult === null) return null;
  const child = Math.round((adult * schedule.childPercent) / 100);
  const percent = exceptionOn(schedule, date)?.pricePercent ?? 100;
  return Math.round(((party.adults * adult + party.children * child) * percent) / 100);
};

/** The chosen extras with what the party pays for each, or null when one is not offered. */
export const extrasFor = (schedule: ScheduleInput, ids: readonly string[], party: Party): BookedExtra[] | null => {
  const chosen = ids.map((id) => schedule.extras.find((item) => item.id === id));
  if (chosen.some((item) => !item)) return null;
  return chosen
    .filter((item) => item !== undefined)
    .map(({ id, en, ar, priceMinor, per }) => ({
      id,
      en,
      ar,
      totalMinor: priceMinor * (per === 'person' ? partySize(party) : 1),
    }));
};

/** How many parties the date can take: the exception's word first, then the week. */
export const partiesOn = (schedule: ScheduleInput, date: string): number => {
  const exception = exceptionOn(schedule, date);
  if (exception?.closed) return 0;
  if (exception?.parties !== undefined) return exception.parties;
  return schedule.weekdays.includes(weekdayOf(date)) ? schedule.partiesPerDay : 0;
};

/** Parties already holding a place on each date. A package counts on every one of its days. */
export const countTaken = (bookings: readonly Booking[], now: Date): Map<string, number> => {
  const taken = new Map<string, number>();
  for (const booking of bookings.filter((item) => holdsPlace(item, now))) {
    const days = dayDiff(booking.date, booking.endDate ?? booking.date) + 1;
    for (const date of daysFrom(booking.date, days)) taken.set(date, (taken.get(date) ?? 0) + 1);
  }
  return taken;
};

export interface DayContext {
  readonly schedule: ScheduleInput;
  readonly clock: CairoClock;
  readonly taken: ReadonlyMap<string, number>;
}

const minutesUntilStart = ({ schedule, clock }: DayContext, date: string): number =>
  dayDiff(clock.day, date) * 1440 + toMinutes(schedule.startTime) - clock.minutes;

/** The last date a visitor can book today. */
export const lastBookableDay = ({ schedule, clock }: DayContext): string => addDays(clock.day, schedule.horizonDays);

export const stateOf = (context: DayContext, date: string): DayState => {
  if (date < context.clock.day) return 'past';
  const parties = date > lastBookableDay(context) ? 0 : partiesOn(context.schedule, date);
  if (parties === 0) return 'closed';
  if (minutesUntilStart(context, date) < context.schedule.cutoffHours * 60) return 'too_late';
  const left = parties - (context.taken.get(date) ?? 0);
  if (left <= 0) return 'full';
  // "One left" only means something when the day could take more than one.
  return left === 1 && parties > 1 ? 'last' : 'available';
};

export const isOpen = (state: DayState): boolean => state === 'available' || state === 'last';

const tagOn = (schedule: ScheduleInput, date: string): DayView['tag'] => {
  const tag = schedule.dayTags.find((item) => item.weekdays.includes(weekdayOf(date)));
  return tag ? { en: tag.en, ar: tag.ar } : undefined;
};

const levelTotals = (schedule: ScheduleInput, party: Party, date: string): Pick<DayView, 'byLevel'> => {
  if (schedule.levels.length === 0) return {};
  const totals = schedule.levels.map(({ id }) => [id, totalFor(schedule, { ...party, level: id }, date) ?? 0]);
  return { byLevel: Object.fromEntries(totals) };
};

/** One entry per day of the range, as a visitor sees it for their party. */
export const viewDays = (context: DayContext, dates: readonly string[], party: Party): DayView[] =>
  dates.map((date) => {
    const state = stateOf(context, date);
    const total = isOpen(state) ? totalFor(context.schedule, party, date) : null;
    const tag = tagOn(context.schedule, date);
    const price = total === null ? {} : { totalMinor: total, ...levelTotals(context.schedule, party, date) };
    return { date, state, ...price, ...(tag ? { tag } : {}) };
  });

export interface Suggestions {
  /** The first day that can be booked. */
  readonly earliest?: string;
  /** The cheapest day, when one is cheaper than the earliest. */
  readonly cheapest?: string;
}

/** The days worth pointing at, so a visitor does not have to hunt through the months. */
export const suggest = (days: readonly DayView[]): Suggestions => {
  const open = days.filter((day) => day.totalMinor !== undefined);
  const [earliest] = open;
  if (!earliest) return {};
  const cheapest = open.reduce((best, day) => ((day.totalMinor ?? 0) < (best.totalMinor ?? 0) ? day : best), earliest);
  return { earliest: earliest.date, ...(cheapest.date === earliest.date ? {} : { cheapest: cheapest.date }) };
};
