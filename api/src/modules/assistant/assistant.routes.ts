import { Router } from 'express';
import { z } from 'zod';
import { HttpError, handle, parse } from '../../infra/http';
import { collectKnowledge, type AssistantModel, type KnowledgeProvider } from './assistant.types';

const askBody = z.object({ question: z.string().trim().min(2).max(2000) });

export interface AssistantDeps {
  readonly providers: readonly KnowledgeProvider[];
  /** Null until a language model is configured; asking then answers 503 instead of guessing. */
  readonly model: AssistantModel | null;
}

/** The admin's assistant. Today it can show what it would know; answering starts when a model is connected. */
export const assistantRouter = ({ providers, model }: AssistantDeps): Router => {
  const router = Router();

  router.get(
    '/knowledge',
    handle(async (_req, res) => {
      res.json({ configured: model !== null, sections: await collectKnowledge(providers) });
    }),
  );

  router.post(
    '/ask',
    handle(async (req, res) => {
      const { question } = parse(askBody, req.body);
      if (!model) throw new HttpError(503, 'assistant_not_configured', 'No language model is connected yet');
      res.json({ answer: await model.answer(question, await collectKnowledge(providers)) });
    }),
  );

  return router;
};
