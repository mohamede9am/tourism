import { Router } from 'express';
import { z } from 'zod';
import { HttpError, handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import type { RedirectsRepository } from '../redirects';
import { followSlugs } from './catalog.moves';
import { TOUR_STATUSES } from './catalog.types';
import { PackageConflict, packageInput, toPublicPackage, type PackagesRepository } from './packages.types';

const listQuery = pageQuery.extend({
  status: z.enum(TOUR_STATUSES).optional(),
  search: z.string().trim().min(1).max(100).optional(),
});

const saving = async <T>(save: () => Promise<T>): Promise<T> => {
  try {
    return await save();
  } catch (error) {
    if (error instanceof PackageConflict) throw new HttpError(409, `${error.field}_taken`, error.message);
    throw error;
  }
};

/** Packages of several days, edited from the dashboard. A package is saved whole, so its parts always agree. */
export const packagesRouter = (packages: PackagesRepository, redirects: RedirectsRepository): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(listQuery, req.query);
      res.json(await packages.list(filter, { page, limit }));
    }),
  );
  router.post(
    '/',
    handle(async (req, res) => {
      const input = parse(packageInput, req.body);
      res.status(201).json(await saving(() => packages.create(input)));
    }),
  );
  router.patch(
    '/:id',
    handle(async (req, res) => {
      const id = String(req.params.id);
      const before = await packages.findById(id);
      if (!before) throw notFound('Package');
      // What the form leaves out stays as it was; the whole is then checked again.
      const input = parse(packageInput, { ...before, ...(req.body as object), ref: before.ref });
      const after = await saving(() => packages.replace(id, input));
      if (!after) throw notFound('Package');
      await followSlugs(redirects, 'package', { before, after });
      res.json(after);
    }),
  );
  router.delete(
    '/:id',
    handle(async (req, res) => {
      if (!(await packages.remove(String(req.params.id)))) throw notFound('Package');
      res.status(204).end();
    }),
  );
  return router;
};

export const publicPackagesRouter = (packages: PackagesRepository): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (req, res) => {
      const found = await packages.list({ status: 'published' }, parse(pageQuery, req.query));
      res.json({ ...found, items: found.items.map(toPublicPackage) });
    }),
  );
  /** The ones sent back to draft: the site must stop showing them, even those it ships with. */
  router.get(
    '/hidden',
    handle(async (_req, res) => {
      const drafts = await packages.list({ status: 'draft' }, { page: 1, limit: 1000 });
      res.json({ items: drafts.items.map((item) => item.ref) });
    }),
  );
  return router;
};
