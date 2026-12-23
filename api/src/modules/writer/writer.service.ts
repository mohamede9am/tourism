import { holderOf } from '@siyaha/seo-core';
import type { Logger } from 'pino';
import { HttpError, notFound } from '../../infra/http';
import { createArticle, readArticle, updateArticle, type ArticleDeps, type ArticleText } from '../content';
import { AiError, type AiClient } from './ai.types';
import { metered } from './cost';
import type { JobInput, JobsRepository, WritingJob } from './jobs.types';
import { translateArticle } from './translate-article';
import { writeArticle, type FetchLike, type Warning } from './write-article';

export interface WriterDeps extends ArticleDeps {
  readonly jobs: JobsRepository;
  /** Null until a key is set on the server. */
  readonly ai: AiClient | null;
  readonly fetch: FetchLike;
  /** The most the writer may cost in a calendar month, in US cents. */
  readonly monthlyBudgetCents: number;
  readonly logger: Logger;
}

const MICROS_PER_CENT = 10_000;
const monthStart = (now: Date): string => `${now.toISOString().slice(0, 7)}-01T00:00:00.000Z`;

export const budgetOf = async ({ jobs, now, monthlyBudgetCents }: WriterDeps) => ({
  spentCents: Math.ceil((await jobs.spentSince(monthStart(now()))) / MICROS_PER_CENT),
  limitCents: monthlyBudgetCents,
});

type WriteJob = Extract<JobInput, { type: 'write' }>;
type TranslateJob = Extract<JobInput, { type: 'translate' }>;

/** A second page on one search would compete with the first, so it is refused before a cent is spent. */
const assertFree = async ({ articles }: WriterDeps, input: WriteJob): Promise<void> => {
  if (await articles.findByRef(input.ref)) throw new HttpError(409, 'ref_taken', 'Another article uses this code');
  const written = (await articles.live()).flatMap((item) => {
    const text = item.texts[input.section];
    return text ? [{ id: item.id, title: text.title, focusKeyword: text.focusKeyword }] : [];
  });
  const holder = holderOf({ title: input.subject, focusKeyword: input.focusKeyword }, written);
  if (holder) throw new HttpError(409, 'keyword_taken', `"${holder.title}" already answers this search`);
};

const titleOf = async (deps: WriterDeps, input: JobInput): Promise<string> => {
  if (input.type === 'write') return input.subject;
  const { article } = await readArticle(deps, input.articleId);
  const text = article.texts[input.from];
  if (!text) throw notFound('That language of the article');
  if (article.texts[input.to]) throw new HttpError(409, 'already_translated', 'This language is already written');
  // A published article may not gain an unread language: it would go live the moment the machine finished.
  if (article.status === 'published')
    throw new HttpError(409, 'article_live', 'Move the article back to draft before adding a language');
  return text.title;
};

interface Outcome {
  readonly articleId: string;
  readonly warnings: readonly Warning[];
}

const runWrite = async (deps: WriterDeps, ai: AiClient, job: WritingJob & { input: WriteJob }): Promise<Outcome> => {
  const { input } = job;
  const { text, warnings } = await writeArticle(
    { ai, fetch: deps.fetch, onStep: (name, count) => deps.jobs.update(job.id, { step: { name, count } }) },
    input,
  );
  const { article } = await createArticle(deps, {
    ref: input.ref,
    kind: input.kind,
    status: 'draft',
    topicIds: input.topicIds,
    attractionIds: input.attractionIds,
    primaryTourId: input.primaryTourId,
    photos: [],
    reviewAt: '',
    texts: { [input.section]: text },
  });
  return { articleId: article.id, warnings };
};

const runTranslate = async (deps: WriterDeps, ai: AiClient, input: TranslateJob): Promise<Outcome> => {
  const { article } = await readArticle(deps, input.articleId);
  const original = article.texts[input.from] as ArticleText;
  const { text, warnings } = await translateArticle(ai, original, [input.from, input.to]);
  // Read again: the article may have been edited in the minutes the translation took.
  const { article: latest } = await readArticle(deps, input.articleId);
  await updateArticle(deps, latest.id, { texts: { ...latest.texts, [input.to]: text } });
  return { articleId: latest.id, warnings };
};

const errorCode = (error: unknown): string =>
  error instanceof AiError || error instanceof HttpError ? error.code : 'failed';

const runJob = async (deps: WriterDeps, client: AiClient, job: WritingJob): Promise<void> => {
  const { ai, spent } = metered(client);
  await deps.jobs.update(job.id, { status: 'running' });
  const finish = { finishedAt: deps.now().toISOString() };
  try {
    const { input } = job;
    const outcome =
      input.type === 'write' ? await runWrite(deps, ai, { ...job, input }) : await runTranslate(deps, ai, input);
    await deps.jobs.update(job.id, {
      ...outcome,
      ...finish,
      status: 'done',
      step: { name: 'saved', count: 1 },
      costMicros: spent(),
    });
  } catch (error) {
    // The message names the step that failed; it holds no key and nothing the model wrote.
    deps.logger.warn({ job: job.id, code: errorCode(error), reason: (error as Error).message }, 'Writing job failed');
    await deps.jobs.update(job.id, { ...finish, status: 'failed', error: errorCode(error), costMicros: spent() });
  }
};

/** Runs jobs one after the other, so two clicks cannot spend the month's budget twice at once. */
export const createWriter = (deps: WriterDeps) => {
  let line: Promise<void> = Promise.resolve();
  return {
    start: async (input: JobInput): Promise<WritingJob> => {
      const { ai } = deps;
      if (!ai) throw new HttpError(503, 'ai_not_configured', 'No AI key is set on the server');
      const budget = await budgetOf(deps);
      if (budget.spentCents >= budget.limitCents)
        throw new HttpError(409, 'ai_budget_spent', 'This month’s writing budget is spent');
      if (input.type === 'write') await assertFree(deps, input);
      const job = await deps.jobs.create(input, await titleOf(deps, input));
      line = line.then(() => runJob(deps, ai, job));
      return job;
    },
    /** For tests: resolves when every job started so far has finished. */
    idle: (): Promise<void> => line,
  };
};
export type Writer = ReturnType<typeof createWriter>;
