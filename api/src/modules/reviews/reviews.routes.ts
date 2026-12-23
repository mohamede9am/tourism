import { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import type { Booking } from '../bookings';
import { cairoClock } from '../../infra/days';
import { HttpError, handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import {
  AlreadyReviewed,
  REVIEW_STATUSES,
  displayName,
  importedReview,
  reviewPatch,
  toPublicReview,
  travellerReview,
  type ReviewsRepository,
} from './reviews.types';

const listQuery = pageQuery.extend({
  status: z.enum(REVIEW_STATUSES).optional(),
  tourRef: z.string().trim().max(80).optional(),
});

/** The team's side: read what travellers wrote, publish it, answer it, and copy in reviews published elsewhere. */
export const reviewsRouter = (reviews: ReviewsRepository): Router => {
  const router = Router();

  router.get(
    '/',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(listQuery, req.query);
      res.json(await reviews.list(filter, { page, limit }));
    }),
  );

  router.post(
    '/',
    handle(async (req, res) => {
      const input = parse(importedReview, req.body);
      // The team has read it already, so a review they copy in is published at once, with its source.
      res.status(201).json(await reviews.create({ ...input, source: 'imported', status: 'published' }));
    }),
  );

  router.patch(
    '/:id',
    handle(async (req, res) => {
      const review = await reviews.update(String(req.params.id), parse(reviewPatch, req.body));
      if (!review) throw notFound('Review');
      res.json(review);
    }),
  );

  router.delete(
    '/:id',
    handle(async (req, res) => {
      if (!(await reviews.remove(String(req.params.id)))) throw notFound('Review');
      res.status(204).end();
    }),
  );

  return router;
};

export interface PublicReviewsDeps {
  readonly reviews: ReviewsRepository;
  /** The booking behind a traveller's link, or null when the link is wrong. */
  readonly findOwnBooking: (reference: string, token: string) => Promise<Booking | null>;
  readonly now: () => Date;
}

const HONOURED: readonly string[] = ['confirmed', 'completed'];
const SYNC_LIMIT = 1000;

const languageOf = (booking: Booking): string => {
  const section = booking.online?.section ?? 'en';
  return section === 'eg' ? 'ar' : section;
};

/**
 * The visitor's side. Writing takes the link of a booking that went ahead and whose day has passed, once; reading
 * gives the published reviews, which is what the site is built from.
 */
export const publicReviewsRouter = (deps: PublicReviewsDeps, limiter: RequestHandler): Router => {
  const router = Router();

  router.get(
    '/',
    handle(async (_req, res) => {
      const items = (await deps.reviews.published(SYNC_LIMIT)).map(toPublicReview);
      res.set('Cache-Control', 'public, max-age=60').json({ items });
    }),
  );

  router.post(
    '/',
    limiter,
    handle(async (req, res) => {
      const input = parse(travellerReview, req.body);
      const booking = await deps.findOwnBooking(input.reference, input.token);
      if (!booking) throw new HttpError(404, 'not_found', 'Booking not found');
      const over = booking.date < cairoClock(deps.now()).day;
      if (!over || !HONOURED.includes(booking.status)) {
        throw new HttpError(409, 'not_reviewable', 'A tour can be rated after it has taken place');
      }
      try {
        const review = await deps.reviews.create({
          tourRef: booking.itemRef,
          rating: input.rating,
          text: input.text,
          authorName: input.name ?? displayName(booking.customerName),
          language: languageOf(booking),
          tripDate: booking.date,
          source: 'verified',
          bookingReference: booking.reference,
          status: 'pending',
        });
        res.status(201).json({ status: review.status });
      } catch (error) {
        if (error instanceof AlreadyReviewed) throw new HttpError(409, 'already_reviewed', 'This booking was rated');
        throw error;
      }
    }),
  );

  return router;
};
