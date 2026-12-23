import { slugify, type SectionCode } from '@siyaha/seo-core';
import type { ArticleText } from '../content';
import { AiError, type AiClient } from './ai.types';
import { buildDossier, inventedNumbers, sourcesOf, type Dossier } from './facts';
import { drawingPrompt, faqPrompt, outlinePrompt, researchPrompt, sectionPrompt, type Brief } from './prompts';
import { askFor, drawing, faq, outline, paragraphs, type Outline } from './shapes';

export type FetchLike = (url: string, init: RequestInit) => Promise<Response>;
export type Step = 'research' | 'outline' | 'sections' | 'faq' | 'figure' | 'translate' | 'saved';

/** Something a person must look at before the draft goes further. */
export interface Warning {
  readonly code: 'number_without_source' | 'number_changed';
  readonly where: string;
  readonly value: string;
}

export interface WriteDeps {
  readonly ai: AiClient;
  readonly fetch: FetchLike;
  readonly onStep: (step: Step, count: number) => Promise<void>;
}

export interface Written {
  readonly text: ArticleText;
  readonly warnings: readonly Warning[];
}

/** Fewer sourced facts than this cannot carry an article without the model filling the gaps itself. */
const MIN_FACTS = 8;

const research = async ({ ai, fetch }: WriteDeps, brief: Brief): Promise<Dossier> => {
  const dossier = await buildDossier(fetch, await ai.research(researchPrompt(brief)));
  if (dossier.facts.length < MIN_FACTS)
    throw new AiError('ai_bad_answer', `Only ${dossier.facts.length} facts came back with a source`);
  return dossier;
};

interface Body {
  readonly paragraphs: readonly string[];
  readonly factIds: readonly number[];
  readonly invented: readonly string[];
}

/** One section from its own facts. A number that is not in them sends it back once; after that a person is told. */
const writeSection = async (
  { ai }: WriteDeps,
  input: { brief: Brief; plan: Outline; dossier: Dossier; index: number },
): Promise<Body> => {
  const { brief, plan, dossier, index } = input;
  const wanted = new Set(plan.sections[index]?.factIds ?? []);
  const own = dossier.facts.filter((fact) => wanted.has(fact.id));
  const facts = own.length > 0 ? own : dossier.facts;
  const known = dossier.facts.map((fact) => fact.text).join('\n');
  const write = async (problem?: string): Promise<Body> => {
    const task = { brief, outline: plan, index, facts, ...(problem ? { problem } : {}) };
    const answer = await askFor(ai, paragraphs, sectionPrompt(task));
    return { ...answer, invented: inventedNumbers(answer.paragraphs.join('\n'), known) };
  };
  const first = await write();
  if (first.invented.length === 0) return first;
  const second = await write(`it states numbers the facts do not give (${first.invented.join(', ')}).`);
  return second.invented.length <= first.invented.length ? second : first;
};

type Figure = NonNullable<ArticleText['sections'][number]['figures']>[number];

/** The model's figure in the site's own form; null when it chose none or drew a number nobody gave. */
export const toFigure = (answer: ReturnType<typeof drawing.check.parse>, known: string): Figure | null => {
  const { kind, title, items } = answer;
  if (kind === 'none' || !title || items.length < 3) return null;
  if (inventedNumbers(JSON.stringify(answer), known).length > 0) return null;
  if (kind === 'steps') return { type: kind, title, items: items.map((i) => ({ title: i.first, text: i.second })) };
  if (kind === 'stats') return { type: kind, title, items: items.map((i) => ({ value: i.first, label: i.second })) };
  return {
    type: kind,
    title,
    items: items.map((i) => ({ label: i.first, period: i.second, ...(i.note ? { note: i.note } : {}) })),
  };
};

const collectWarnings = (plan: Outline, bodies: readonly Body[], known: string): Warning[] => {
  const warn = (where: string, numbers: readonly string[]): Warning[] =>
    numbers.map((value) => ({ code: 'number_without_source', where, value }));
  return [
    ...warn(plan.title, inventedNumbers(`${plan.title} ${plan.description} ${plan.answer}`, known)),
    ...bodies.flatMap((body, index) => warn(plan.sections[index]?.heading ?? '', body.invented)),
  ];
};

/** Everything after the plan: the sections one by one, the questions and one figure. */
const writeBody = async (deps: WriteDeps, brief: Brief, input: { plan: Outline; dossier: Dossier }) => {
  const { plan, dossier } = input;
  const bodies: Body[] = [];
  for (const index of plan.sections.keys()) {
    bodies.push(await writeSection(deps, { brief, plan, dossier, index }));
    await deps.onStep('sections', index + 1);
  }
  const known = dossier.facts.map((fact) => fact.text).join('\n');
  const answers = plan.faqQuestions.length > 0 ? (await askFor(deps.ai, faq, faqPrompt(brief, plan, dossier))).faq : [];
  const questions = answers.filter((entry) => inventedNumbers(entry.answer, known).length === 0);
  await deps.onStep('faq', questions.length);
  const figure = toFigure(await askFor(deps.ai, drawing, drawingPrompt(brief, plan, dossier)), known);
  await deps.onStep('figure', figure ? 1 : 0);
  return { bodies, questions, figure, warnings: collectWarnings(plan, bodies, known) };
};

/**
 * Hena's staged writer (plan, then each section on its own, then the questions) with one thing put in front of it:
 * research. The facts are gathered first with their pages, every step writes from that list only, and the sources
 * under the article are the pages of the facts it used.
 */
export const writeArticle = async (deps: WriteDeps, brief: Brief): Promise<Written> => {
  const dossier = await research(deps, brief);
  await deps.onStep('research', dossier.facts.length);
  const plan = await askFor(deps.ai, outline, outlinePrompt(brief, dossier));
  await deps.onStep('outline', plan.sections.length);
  const { bodies, questions, figure, warnings } = await writeBody(deps, brief, { plan, dossier });
  const used = [...plan.sections.flatMap((part) => part.factIds), ...bodies.flatMap((body) => body.factIds)];
  const section = brief.section as SectionCode;
  const text: ArticleText = {
    slug: slugify(plan.slug, section) || slugify(plan.title, section) || slugify(brief.subject, section),
    title: plan.title.slice(0, 160),
    description: plan.description.slice(0, 300),
    answer: plan.answer.slice(0, 1200),
    focusKeyword: brief.focusKeyword,
    sections: plan.sections.map((part, index) => ({
      heading: part.heading.slice(0, 300),
      paragraphs: [...(bodies[index]?.paragraphs ?? [])],
      ...(figure && index === Math.min(1, plan.sections.length - 1) ? { figures: [figure] } : {}),
    })),
    sources: sourcesOf(dossier, used).slice(0, 30),
    faq: questions.map((entry) => ({ question: entry.question.slice(0, 300), answer: entry.answer.slice(0, 1500) })),
  };
  return { text, warnings };
};
