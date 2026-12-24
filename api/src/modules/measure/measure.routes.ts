import { Router, type RequestHandler } from 'express';
import { handle, parse } from '../../infra/http';
import { eventInput, measureQuery, type MeasureStore } from './measure.types';

/** Open and write-only: it adds one to a count and says nothing back. */
export const publicMeasureRouter = (store: MeasureStore, limiter: RequestHandler, now: () => Date): Router => {
  const router = Router();
  router.post(
    '/',
    limiter,
    handle(async (req, res) => {
      await store.add(parse(eventInput, req.body), now().toISOString().slice(0, 10));
      res.status(204).end();
    }),
  );
  return router;
};

export const measureRouter = (store: MeasureStore): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (req, res) => {
      res.json({ items: await store.byPage(parse(measureQuery, req.query)) });
    }),
  );
  return router;
};
