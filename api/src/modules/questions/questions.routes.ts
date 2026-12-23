import { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import { handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import { questionInput, type QuestionsRepository } from './questions.types';

const listQuery = pageQuery.extend({
  answered: z.enum(['true', 'false']).optional(),
  section: z.string().trim().max(5).optional(),
});

/** The team's side: what visitors ask, most asked first, and what the site could not answer. */
export const questionsRouter = (questions: QuestionsRepository): Router => {
  const router = Router();

  router.get(
    '/',
    handle(async (req, res) => {
      const { page, limit, answered, section } = parse(listQuery, req.query);
      const filter = { answered: answered === undefined ? undefined : answered === 'true', section };
      res.json(await questions.list(filter, { page, limit }));
    }),
  );

  router.delete(
    '/:id',
    handle(async (req, res) => {
      if (!(await questions.remove(parse(z.string().max(64), req.params.id)))) throw notFound('Question');
      res.status(204).end();
    }),
  );

  return router;
};

/** Where the site's assistant reports a question it was asked. It answers nothing back. */
export const publicQuestionsRouter = (questions: QuestionsRepository, limiter: RequestHandler): Router => {
  const router = Router();
  router.post(
    '/',
    limiter,
    handle(async (req, res) => {
      await questions.record(parse(questionInput, req.body), new Date());
      res.status(204).end();
    }),
  );
  return router;
};
