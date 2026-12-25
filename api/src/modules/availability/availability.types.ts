import { z } from 'zod';
import { isoDay } from '../bookings';

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use HH:MM');
const weekday = z.number().int().min(0).max(6);
const unique = <T>(values: readonly T[]): boolean => new Set(values).size === values.length;

/** One step of the price list: a party of up to this many people pays this much per adult, in US cents. */
const tier = z.object({
  upTo: z.number().int().min(1).max(50),
  perPersonMinor: z.number().int().min(100).max(10_000_000),
});

/** One date that does not follow the week: closed, a different number of parties, or a different price. */
const exception = z.object({
  date: isoDay,
  closed: z.boolean().default(false),
  /** Parties that can go out on this date. It also opens a date the week leaves closed. */
  parties: z.number().int().min(0).max(50).optional(),
  /** The day's price as a percentage of the usual one: 120 is a fifth dearer. */
  pricePercent: z.number().int().min(10).max(500).optional(),
});

/** Something a visitor can add while booking: entry tickets, lunch, a photographer. */
const extra = z.object({
  /** Kept on bookings, so it stays the same when the name is reworded. */
  id: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(40),
  en: z.string().trim().min(2).max(80),
  ar: z.string().trim().max(80).default(''),
  /** US cents, for each person or for the whole party. */
  priceMinor: z.number().int().min(100).max(1_000_000),
  per: z.enum(['person', 'party']),
});
export type Extra = z.infer<typeof extra>;

/**
 * A way to take the tour, over the price list: the first is the list itself, each one after it adds to every person's
 * price. A tour with none is sold one way.
 */
const level = z.object({
  /** Kept on bookings and on the platforms, so it stays the same when the name is reworded. */
  id: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(40),
  en: z.string().trim().min(2).max(40),
  ar: z.string().trim().max(40).default(''),
  /** What it has that the one before it has not. Only what is delivered every time. */
  includesEn: z.array(z.string().trim().min(2).max(120)).max(8).default([]),
  includesAr: z.array(z.string().trim().min(2).max(120)).max(8).default([]),
  /** US cents on top of the price list, for each adult. */
  addPerPersonMinor: z.number().int().min(0).max(1_000_000),
  /** The one shown first to a visitor who has not chosen. */
  suggested: z.boolean().default(false),
});
export type Level = z.infer<typeof level>;

/** What is wrong with a list of levels, or nothing. */
const levelsProblem = (levels: readonly Level[]): string | null => {
  if (!unique(levels.map((item) => item.id))) return 'A level is listed twice';
  if (levels.length > 0 && levels[0]?.addPerPersonMinor !== 0) return 'The first level is the price list itself';
  if (levels.some((item, at) => at > 0 && item.addPerPersonMinor < (levels[at - 1]?.addPerPersonMinor ?? 0))) {
    return 'Each level costs at least what the one before it does';
  }
  return levels.filter((item) => item.suggested).length > 1 ? 'Suggest one level' : null;
};

/** A line the calendar shows on certain weekdays, e.g. "The museum stays open until 9 PM". */
const dayTag = z.object({
  weekdays: z.array(weekday).min(1).max(7).refine(unique, 'A weekday is listed twice'),
  en: z.string().trim().min(1).max(120),
  ar: z.string().trim().max(120).default(''),
});

/**
 * When a tour runs and what it costs: the week it follows, how many parties a day can take, how late it can be
 * booked, and the price list. Every price is in US cents; there is no other currency.
 */
export const scheduleInput = z
  .object({
    /** Online booking is offered only when this is on and there is a price list. */
    enabled: z.boolean().default(false),
    /** The days of the week the tour runs: 0 is Sunday. */
    weekdays: z.array(weekday).max(7).refine(unique, 'A weekday is listed twice').default([0, 1, 2, 3, 4, 5, 6]),
    /** Separate parties one day can take. A private tour needs a guide and a car for each. */
    partiesPerDay: z.number().int().min(1).max(50).default(1),
    maxPartySize: z.number().int().min(1).max(50).default(8),
    /** Hours before the start after which the day can no longer be booked online. */
    cutoffHours: z.number().int().min(0).max(240).default(12),
    /** How many days ahead a visitor can book. */
    horizonDays: z.number().int().min(7).max(540).default(180),
    startTime: time.default('08:00'),
    priceTiers: z.array(tier).max(8).default([]),
    /** What a child pays, as a percentage of the adult price. */
    childPercent: z.number().int().min(0).max(100).default(50),
    dayTags: z.array(dayTag).max(6).default([]),
    exceptions: z.array(exception).max(400).default([]),
    extras: z.array(extra).max(8).default([]),
    levels: z.array(level).max(4).default([]),
  })
  .superRefine((schedule, context) => {
    const sizes = schedule.priceTiers.map((item) => item.upTo);
    if (sizes.some((size, index) => index > 0 && size <= (sizes[index - 1] ?? 0))) {
      context.addIssue({ code: 'custom', path: ['priceTiers'], message: 'Each step must cover a larger party' });
    }
    if (schedule.enabled && schedule.priceTiers.length === 0) {
      context.addIssue({ code: 'custom', path: ['priceTiers'], message: 'Add a price before switching booking on' });
    }
    const problem = levelsProblem(schedule.levels);
    if (problem) context.addIssue({ code: 'custom', path: ['levels'], message: problem });
    if (!unique(schedule.extras.map((item) => item.id))) {
      context.addIssue({ code: 'custom', path: ['extras'], message: 'An extra is listed twice' });
    }
    if (!unique(schedule.exceptions.map((item) => item.date))) {
      context.addIssue({ code: 'custom', path: ['exceptions'], message: 'A date is listed twice' });
    }
  });
export type ScheduleInput = z.infer<typeof scheduleInput>;

export interface TourSchedule extends ScheduleInput {
  readonly tourRef: string;
  readonly updatedAt: string;
}

export interface SchedulesRepository {
  get(tourRef: string): Promise<TourSchedule | null>;
  save(tourRef: string, input: ScheduleInput): Promise<TourSchedule>;
  list(): Promise<TourSchedule[]>;
}

/** What a day is to a visitor. `last` is an open day with one party left. */
export const DAY_STATES = ['available', 'last', 'full', 'closed', 'too_late', 'past'] as const;
export type DayState = (typeof DAY_STATES)[number];

export interface Party {
  /** The level chosen, by its id. Absent: the first one, or a tour sold one way. */
  readonly level?: string | undefined;
  readonly adults: number;
  readonly children: number;
}

export interface DayView {
  readonly date: string;
  readonly state: DayState;
  /** The whole party's price on this day, in US cents. Only on a day that can be booked. */
  readonly totalMinor?: number;
  /** The same for each level of the tour, by its id. Absent when the tour is sold one way. */
  readonly byLevel?: Readonly<Record<string, number>>;
  readonly tag?: { readonly en: string; readonly ar: string };
}
