import { Router } from 'express';
import { z } from 'zod';
import { handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import { addRedirect } from './redirects.service';
import { normalisePath, redirectInput, type RedirectsRepository } from './redirects.types';

const listQuery = pageQuery.extend({
  search: z.string().trim().min(1).max(200).transform(normalisePath).optional(),
});

/** Old addresses and where they lead. Most are written by the editors' own slug changes; the rest by hand. */
export const redirectsRouter = (redirects: RedirectsRepository): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (req, res) => {
      const { search, ...page } = parse(listQuery, req.query);
      res.json(await redirects.list(search, page));
    }),
  );
  router.post(
    '/',
    handle(async (req, res) => {
      res.status(201).json(await addRedirect(redirects, parse(redirectInput, req.body), 'manual'));
    }),
  );
  router.delete(
    '/:id',
    handle(async (req, res) => {
      if (!(await redirects.remove(String(req.params.id)))) throw notFound('Redirect');
      res.status(204).end();
    }),
  );
  return router;
};

/** For the site's build: old address to new address, nothing else. */
export const publicRedirectsRouter = (redirects: RedirectsRepository): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (_req, res) => {
      const all = await redirects.all();
      res.json({ items: Object.fromEntries(all.map((item) => [item.from, item.to])) });
    }),
  );
  return router;
};
