import { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import { isoDay, type BookingsRepository } from '../bookings';
import { cairoClock, daysFrom } from '../../infra/days';
import { handle, parse } from '../../infra/http';
import {
  countTaken,
  lastBookableDay,
  partiesOn,
  partySize,
  suggest,
  viewDays,
  type DayContext,
} from './availability.rules';
import { scheduleInput, type Party, type SchedulesRepository, type TourSchedule } from './availability.types';

const tourRef = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(80);
const MAX_DAYS = 100;

const rangeQuery = z.object({
  from: isoDay.optional(),
  count: z.coerce.number().int().min(1).max(MAX_DAYS).default(42),
});
const publicQuery = rangeQuery.extend({
  adults: z.coerce.number().int().min(1).max(50).default(2),
  children: z.coerce.number().int().min(0).max(20).default(0),
  level: tourRef.optional(),
});

export interface AvailabilityDeps {
  readonly schedules: SchedulesRepository;
  readonly bookings: BookingsRepository;
  readonly now: () => Date;
}

/** Everything needed to judge the days of one range: the schedule, Cairo's clock and the places already taken. */
export const contextFor = async (
  deps: AvailabilityDeps,
  schedule: TourSchedule,
  dates: readonly string[],
): Promise<DayContext> => {
  const now = deps.now();
  const [first = cairoClock(now).day] = dates;
  const found = await deps.bookings.forItem(schedule.tourRef, first, dates.at(-1) ?? first);
  return { schedule, clock: cairoClock(now), taken: countTaken(found, now) };
};

/** The team's side: read and save a tour's schedule, and see how full its days are. */
export const availabilityRouter = (deps: AvailabilityDeps): Router => {
  const router = Router();

  router.get(
    '/',
    handle(async (_req, res) => {
      res.json({ items: await deps.schedules.list() });
    }),
  );

  router.get(
    '/:tourRef',
    handle(async (req, res) => {
      const ref = parse(tourRef, req.params.tourRef);
      // A tour nobody has set up yet answers with the defaults, so the editor opens on something sensible.
      res.json((await deps.schedules.get(ref)) ?? { ...scheduleInput.parse({}), tourRef: ref, updatedAt: null });
    }),
  );

  router.put(
    '/:tourRef',
    handle(async (req, res) => {
      res.json(await deps.schedules.save(parse(tourRef, req.params.tourRef), parse(scheduleInput, req.body)));
    }),
  );

  router.get(
    '/:tourRef/days',
    handle(async (req, res) => {
      const ref = parse(tourRef, req.params.tourRef);
      const { from, count } = parse(rangeQuery, req.query);
      const schedule = (await deps.schedules.get(ref)) ?? { ...scheduleInput.parse({}), tourRef: ref, updatedAt: '' };
      const dates = daysFrom(from ?? cairoClock(deps.now()).day, count);
      const context = await contextFor(deps, schedule, dates);
      const days = viewDays(context, dates, { adults: 1, children: 0 }).map((day) => ({
        date: day.date,
        state: day.state,
        parties: partiesOn(schedule, day.date),
        taken: context.taken.get(day.date) ?? 0,
      }));
      res.json({ tourRef: ref, days });
    }),
  );

  return router;
};

/** Every tour that can be booked, judged for one date: "I am in Cairo on this day, what can I do?" */
const onDate = (deps: AvailabilityDeps): RequestHandler =>
  handle(async (req, res) => {
    const date = parse(isoDay, req.params.date);
    const party = parse(publicQuery.pick({ adults: true, children: true }), req.query);
    const open = (await deps.schedules.list()).filter(
      (item) => item.enabled && item.priceTiers.length > 0 && partySize(party) <= item.maxPartySize,
    );
    const items = await Promise.all(
      open.map(async (item) => {
        const [day] = viewDays(await contextFor(deps, item, [date]), [date], party);
        return { tourRef: item.tourRef, startTime: item.startTime, state: day?.state, totalMinor: day?.totalMinor };
      }),
    );
    res.set('Cache-Control', 'no-store').json({ date, items });
  });

interface Asked {
  readonly party: Party;
  readonly from: string | undefined;
  readonly count: number;
}

/** What a visitor sees of one tour: its days for their party, and everything the booking form offers. */
const daysFor = async (deps: AvailabilityDeps, schedule: TourSchedule, { party, from, count }: Asked) => {
  const today = cairoClock(deps.now()).day;
  const start = from && from > today ? from : today;
  const context = await contextFor(deps, schedule, daysFrom(start, count));
  const lastDay = lastBookableDay(context);
  const fits = partySize(party) <= schedule.maxPartySize;
  const days = fits
    ? viewDays(
        context,
        daysFrom(start, count).filter((date) => date <= lastDay),
        party,
      )
    : [];
  const { maxPartySize, startTime, childPercent, extras, levels } = schedule;
  const offer = { maxPartySize, startTime, childPercent, extras, levels };
  return { bookable: true, fits, ...offer, lastDay, days, suggestions: suggest(days) };
};

/**
 * The visitor's side: which days a tour can be booked and what the party would pay. It never says how many places a
 * day has, only whether one is left.
 */
export const publicAvailabilityRouter = (deps: AvailabilityDeps, limiter: RequestHandler): Router => {
  const router = Router();

  router.get('/on/:date', limiter, onDate(deps));

  // The tours that can be booked online, with their lowest price per adult: read when the site is built.
  router.get(
    '/',
    handle(async (_req, res) => {
      const open = (await deps.schedules.list()).filter((item) => item.enabled && item.priceTiers.length > 0);
      res.set('Cache-Control', 'public, max-age=60').json({
        items: open.map((item) => ({
          tourRef: item.tourRef,
          fromMinor: Math.min(...item.priceTiers.map((tier) => tier.perPersonMinor)),
          maxPartySize: item.maxPartySize,
          childPercent: item.childPercent,
          priceTiers: item.priceTiers,
          levels: item.levels,
        })),
      });
    }),
  );

  router.get(
    '/:tourRef',
    limiter,
    handle(async (req, res) => {
      const ref = parse(tourRef, req.params.tourRef);
      const { from, count, ...party } = parse(publicQuery, req.query);
      const schedule = await deps.schedules.get(ref);
      const answer = schedule?.enabled ? await daysFor(deps, schedule, { party, from, count }) : { bookable: false };
      res.set('Cache-Control', 'no-store').json({ tourRef: ref, ...answer });
    }),
  );
  return router;
};
