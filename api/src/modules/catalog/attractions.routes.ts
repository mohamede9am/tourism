import { Router } from 'express';
import { z } from 'zod';
import { HttpError, handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import type { RedirectsRepository } from '../redirects';
import { AttractionConflict, attractionInput, attractionPatch, type AttractionsRepository } from './attractions.types';
import { followSlugs } from './catalog.moves';
import { TOUR_STATUSES } from './catalog.types';

const listQuery = pageQuery.extend({
  status: z.enum(TOUR_STATUSES).optional(),
  search: z.string().trim().min(1).max(100).optional(),
});

const saving = async <T>(save: () => Promise<T>): Promise<T> => {
  try {
    return await save();
  } catch (error) {
    if (error instanceof AttractionConflict) throw new HttpError(409, `${error.field}_taken`, error.message);
    throw error;
  }
};

/** The places the site writes about and puts on its maps, edited from the dashboard. */
export const attractionsRouter = (places: AttractionsRepository, redirects: RedirectsRepository): Router => {
  const router = Router();

  router.get(
    '/',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(listQuery, req.query);
      res.json(await places.list(filter, { page, limit }));
    }),
  );

  router.post(
    '/',
    handle(async (req, res) => {
      const input = parse(attractionInput, req.body);
      res.status(201).json(await saving(() => places.create(input)));
    }),
  );

  router.get(
    '/:id',
    handle(async (req, res) => {
      const place = await places.findById(String(req.params.id));
      if (!place) throw notFound('Place');
      res.json(place);
    }),
  );

  router.patch(
    '/:id',
    handle(async (req, res) => {
      const patch = parse(attractionPatch, req.body);
      const before = await places.findById(String(req.params.id));
      const after = before && (await saving(() => places.update(before.id, patch)));
      if (!before || !after) throw notFound('Place');
      await followSlugs(redirects, 'attraction', { before, after });
      res.json(after);
    }),
  );

  router.delete(
    '/:id',
    handle(async (req, res) => {
      if (!(await places.remove(String(req.params.id)))) throw notFound('Place');
      res.status(204).end();
    }),
  );

  return router;
};
