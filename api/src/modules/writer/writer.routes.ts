import { Router } from 'express';
import { z } from 'zod';
import { HttpError, handle, parse } from '../../infra/http';
import { AiError } from './ai.types';
import { jobInput } from './jobs.types';
import { snippetPrompt } from './prompts';
import { askFor, snippets } from './shapes';
import { budgetOf, createWriter, type WriterDeps } from './writer.service';

const snippetInput = z.object({
  section: z.string().regex(/^[a-z]{2}$/),
  kind: z.enum(['guide', 'history']),
  focusKeyword: z.string().trim().max(120).default(''),
  text: z.string().trim().min(100).max(8000),
});

const AI_STATUS = { ai_key_refused: 502, ai_unavailable: 503, ai_bad_answer: 502 } as const;
const answering = async <T>(work: () => Promise<T>): Promise<T> => {
  try {
    return await work();
  } catch (error) {
    if (error instanceof AiError) throw new HttpError(AI_STATUS[error.code], error.code, 'The AI did not answer');
    throw error;
  }
};

/** Writing with AI: jobs that run in the background and end as drafts, and quick help with titles. */
export const writerRouter = (deps: WriterDeps): Router => {
  const router = Router();
  const writer = createWriter(deps);
  router.get(
    '/',
    handle(async (_req, res) => {
      const [jobs, budget] = await Promise.all([deps.jobs.recent(20), budgetOf(deps)]);
      res.json({ configured: deps.ai !== null, budget, jobs });
    }),
  );
  router.post(
    '/jobs',
    handle(async (req, res) => {
      res.status(202).json(await writer.start(parse(jobInput, req.body)));
    }),
  );
  router.post(
    '/snippets',
    handle(async (req, res) => {
      const { ai } = deps;
      if (!ai) throw new HttpError(503, 'ai_not_configured', 'No AI key is set on the server');
      const { text, ...brief } = parse(snippetInput, req.body);
      res.json(await answering(() => askFor(ai, snippets, snippetPrompt(brief, text))));
    }),
  );
  return router;
};
