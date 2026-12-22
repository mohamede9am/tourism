import { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import { handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import { LEAD_STATUSES, leadInput, leadPatch, type LeadsRepository } from './leads.types';

const listQuery = pageQuery.extend({
  status: z.enum(LEAD_STATUSES).optional(),
  search: z.string().trim().min(1).max(40).optional(),
});

/** The team's side: read the requests, mark what happened to each. */
export const leadsRouter = (leads: LeadsRepository): Router => {
  const router = Router();

  router.get(
    '/',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(listQuery, req.query);
      const [found, counts] = await Promise.all([leads.list(filter, { page, limit }), leads.countByStatus()]);
      res.json({ ...found, counts });
    }),
  );

  router.patch(
    '/:id',
    handle(async (req, res) => {
      const lead = await leads.update(String(req.params.id), parse(leadPatch, req.body));
      if (!lead) throw notFound('Request');
      res.json(lead);
    }),
  );

  router.delete(
    '/:id',
    handle(async (req, res) => {
      if (!(await leads.remove(String(req.params.id)))) throw notFound('Request');
      res.status(204).end();
    }),
  );

  return router;
};

/**
 * The visitor's side: open, write-only and rate-limited. It answers with the code alone, never with stored data, so
 * the endpoint cannot be used to read anything back.
 */
export const publicLeadsRouter = (leads: LeadsRepository, limiter: RequestHandler): Router => {
  const router = Router();
  router.post(
    '/',
    limiter,
    handle(async (req, res) => {
      const lead = await leads.create(parse(leadInput, req.body));
      res.status(201).json({ code: lead.code });
    }),
  );
  return router;
};
