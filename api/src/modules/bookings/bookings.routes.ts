import { Router } from 'express';
import { z } from 'zod';
import { HttpError, handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import { MAX_CALENDAR_DAYS, buildCalendar, daysBetween, newReference } from './bookings.calendar';
import {
  BOOKING_SOURCES,
  BOOKING_STATUSES,
  bookingInput,
  bookingPatch,
  isoDay,
  leftHalfway,
  withoutToken,
  type BookingsRepository,
} from './bookings.types';

const listQuery = pageQuery.extend({
  status: z.enum(BOOKING_STATUSES).optional(),
  source: z.enum(BOOKING_SOURCES).optional(),
});

/** Later than this, a reminder is a surprise. */
const UNFINISHED_DAYS = 14;

const calendarQuery = z.object({ from: isoDay, to: isoDay });

const checkedRange = (query: unknown): { from: string; to: string } => {
  const range = parse(calendarQuery, query);
  const days = daysBetween(range.from, range.to);
  if (days < 1) throw new HttpError(400, 'invalid_range', '`to` is before `from`');
  if (days > MAX_CALENDAR_DAYS) {
    throw new HttpError(400, 'range_too_long', `Ask for at most ${MAX_CALENDAR_DAYS} days at a time`);
  }
  return range;
};

/** Bookings from every source in one place, and the calendar the team works from. */
export const bookingsRouter = (bookings: BookingsRepository, now: () => Date): Router => {
  const router = Router();

  // People who began to pay and stopped: a list for a person to follow up, never an automatic message.
  router.get(
    '/unfinished',
    handle(async (_req, res) => {
      const at = now();
      const found = await bookings.startedOnline(new Date(at.getTime() - UNFINISHED_DAYS * 86_400_000));
      res.json({ days: UNFINISHED_DAYS, items: leftHalfway(found, at).map(withoutToken) });
    }),
  );

  router.get(
    '/calendar',
    handle(async (req, res) => {
      const { from, to } = checkedRange(req.query);
      const found = (await bookings.between(from, to)).map(withoutToken);
      res.json({ from, to, days: buildCalendar(from, to, found) });
    }),
  );

  router.get(
    '/',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(listQuery, req.query);
      const found = await bookings.list(filter, { page, limit });
      res.json({ ...found, items: found.items.map(withoutToken) });
    }),
  );

  router.post(
    '/',
    handle(async (req, res) => {
      res.status(201).json(await bookings.create(parse(bookingInput, req.body), newReference()));
    }),
  );

  router.get(
    '/:id',
    handle(async (req, res) => {
      const booking = await bookings.findById(String(req.params.id));
      if (!booking) throw notFound('Booking');
      res.json(withoutToken(booking));
    }),
  );

  router.patch(
    '/:id',
    handle(async (req, res) => {
      const booking = await bookings.update(String(req.params.id), parse(bookingPatch, req.body));
      if (!booking) throw notFound('Booking');
      res.json(withoutToken(booking));
    }),
  );

  return router;
};
