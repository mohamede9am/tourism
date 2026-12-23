import { Router } from 'express';
import { z } from 'zod';
import { HttpError, handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import type { RedirectsRepository } from '../redirects';
import { toPublicAttraction, type AttractionsRepository } from './attractions.types';
import { followSlugs } from './catalog.moves';
import {
  TOUR_SECTIONS,
  TOUR_STATUSES,
  TourConflict,
  toPublicTour,
  tourInput,
  tourPatch,
  type ToursRepository,
} from './catalog.types';

const listQuery = pageQuery.extend({
  status: z.enum(TOUR_STATUSES).optional(),
  search: z.string().trim().min(1).max(100).optional(),
});

/** A taken reference or slug is the editor's to fix, so it is a 409 with a code the dashboard can translate. */
const saving = async <T>(save: () => Promise<T>): Promise<T> => {
  try {
    return await save();
  } catch (error) {
    if (error instanceof TourConflict) throw new HttpError(409, `${error.field}_taken`, error.message);
    throw error;
  }
};

/** The tour catalogue: what the public site sells, edited from the dashboard. */
export const catalogRouter = (tours: ToursRepository, redirects: RedirectsRepository): Router => {
  const router = Router();

  router.get('/options', (_req, res) => {
    res.json({ sections: TOUR_SECTIONS, statuses: TOUR_STATUSES });
  });

  router.get(
    '/tours',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(listQuery, req.query);
      res.json(await tours.list(filter, { page, limit }));
    }),
  );

  router.post(
    '/tours',
    handle(async (req, res) => {
      const input = parse(tourInput, req.body);
      res.status(201).json(await saving(() => tours.create(input)));
    }),
  );

  router.get(
    '/tours/:id',
    handle(async (req, res) => {
      const tour = await tours.findById(String(req.params.id));
      if (!tour) throw notFound('Tour');
      res.json(tour);
    }),
  );

  router.patch(
    '/tours/:id',
    handle(async (req, res) => {
      const patch = parse(tourPatch, req.body);
      const before = await tours.findById(String(req.params.id));
      const after = before && (await saving(() => tours.update(before.id, patch)));
      if (!before || !after) throw notFound('Tour');
      await followSlugs(redirects, 'tour', { before, after });
      res.json(after);
    }),
  );

  router.delete(
    '/tours/:id',
    handle(async (req, res) => {
      if (!(await tours.remove(String(req.params.id)))) throw notFound('Tour');
      res.status(204).end();
    }),
  );

  return router;
};

/**
 * Read-only and open: the published tours and places, for the public site's build. Drafts never leave the admin routes.
 */
export const publicCatalogRouter = (tours: ToursRepository, places: AttractionsRepository): Router => {
  const router = Router();
  router.get(
    '/tours',
    handle(async (req, res) => {
      const page = parse(pageQuery, req.query);
      const found = await tours.list({ status: 'published' }, page);
      res.set('Cache-Control', 'public, max-age=60').json({ ...found, items: found.items.map(toPublicTour) });
    }),
  );
  router.get(
    '/attractions',
    handle(async (req, res) => {
      const page = parse(pageQuery, req.query);
      const found = await places.list({ status: 'published' }, page);
      res.set('Cache-Control', 'public, max-age=60').json({ ...found, items: found.items.map(toPublicAttraction) });
    }),
  );
  return router;
};
