import { Router } from 'express';
import { z } from 'zod';
import { handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import {
  CHANNELS,
  LISTING_STATUSES,
  listingInput,
  listingPatch,
  summarise,
  type ListingsRepository,
} from './integrations.types';

const listQuery = pageQuery.extend({
  channel: z.enum(CHANNELS).optional(),
  status: z.enum(LISTING_STATUSES).optional(),
});

/** Tracks where each of our tours stands on each booking platform. Kept by hand until a channel manager feeds it. */
export const integrationsRouter = (listings: ListingsRepository): Router => {
  const router = Router();

  router.get(
    '/summary',
    handle(async (_req, res) => {
      res.json({ channels: CHANNELS, statuses: LISTING_STATUSES, summary: summarise(await listings.statuses()) });
    }),
  );

  router.get(
    '/listings',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(listQuery, req.query);
      res.json(await listings.list(filter, { page, limit }));
    }),
  );

  router.post(
    '/listings',
    handle(async (req, res) => {
      res.status(201).json(await listings.create(parse(listingInput, req.body)));
    }),
  );

  router.patch(
    '/listings/:id',
    handle(async (req, res) => {
      const listing = await listings.update(String(req.params.id), parse(listingPatch, req.body));
      if (!listing) throw notFound('Listing');
      res.json(listing);
    }),
  );

  router.delete(
    '/listings/:id',
    handle(async (req, res) => {
      if (!(await listings.remove(String(req.params.id)))) throw notFound('Listing');
      res.status(204).end();
    }),
  );

  return router;
};
