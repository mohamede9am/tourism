import type { SectionCode } from '@siyaha/seo-core';
import { linksOf, searchReply, strongHits, type AssistantReply } from './compose';
import { languageOf } from '../language';
import { assistantCopy } from './copy';
import { askModel, withoutContacts, type ModelConfig, type Turn } from './model';
import { passagesOf } from './passages';
import { retrieve, type Hit } from './retrieve';
import { tokens } from './words';

export interface Question {
  readonly section: SectionCode;
  readonly question: string;
  /** Earlier turns of the same chat, oldest first, so "and how long is it?" still means something. */
  readonly history: readonly Turn[];
  readonly path?: string | undefined;
}

export interface AnswerDeps {
  /** Null when no model is connected. */
  readonly model: ModelConfig | null;
  /** Asked just before the model is called; false means the day's allowance of model answers is used up. */
  readonly allowModel?: () => boolean;
  readonly fetch?: (url: string, init: RequestInit) => Promise<Response>;
}

/** The most passages a model is given to answer from. */
const MAX_NOTES = 6;

interface Found {
  /** The passages the question is answered from. */
  readonly hits: readonly Hit[];
  /** Those and the ones its context brought in, for a model that can tell which of them the question means. */
  readonly notes: readonly Hit[];
}

/**
 * A question of one meaningful word is a follow-up ("and what is included?"), so it is searched together with the
 * question before it. A fuller question stands on its own: the earlier one would only pull the answer off course.
 */
const find = (question: Question): Found => {
  const passages = passagesOf(question.section);
  const page = { path: question.path, language: languageOf(question.section) };
  const asked = withoutContacts(question.question);
  const previous = [...question.history].reverse().find((turn) => turn.role === 'user')?.text;
  const alone = retrieve(passages, { question: asked, ...page });
  if (!previous) return { hits: alone, notes: strongHits(alone).slice(0, MAX_NOTES) };
  const inContext = retrieve(passages, { question: `${asked} ${withoutContacts(previous)}`, ...page });
  const [hits, others] = tokens(asked, page.language).length <= 1 ? [inContext, alone] : [alone, inContext];
  const strong = strongHits(hits);
  const extra = strongHits(others).filter((hit) => !strong.some((kept) => kept.passage === hit.passage));
  return { hits, notes: [...strong, ...extra].slice(0, MAX_NOTES) };
};

/**
 * Answers a visitor from the site's pages. The passages are found first; a model, when one is connected, words the
 * answer from those passages and nothing else. With no model, or when it fails, the answer is the passages' own
 * words. Either way the pages it rests on come back with it.
 */
export const answerQuestion = async (question: Question, deps: AnswerDeps): Promise<AssistantReply> => {
  const copy = assistantCopy(question.section);
  const { hits, notes } = find(question);
  const fallback = searchReply(hits, { found: copy.found, nothing: copy.nothing });
  if (!deps.model || notes.length === 0 || deps.allowModel?.() === false) return fallback;
  const turns: Turn[] = [...question.history.slice(-4), { role: 'user', text: question.question }];
  const written = await askModel(deps.model, { turns, hits: notes }, deps.fetch);
  if (!written) return fallback;
  return { answer: written, quotes: [], links: linksOf(notes), mode: 'model', handoff: false };
};
