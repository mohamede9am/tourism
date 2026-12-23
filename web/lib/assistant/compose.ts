import type { Hit } from './retrieve';

export interface AssistantLink {
  readonly title: string;
  readonly path: string;
}

/** A part of a page shown as it is written, under the heading it sits under, so the visitor sees what was matched. */
export interface AssistantQuote {
  /** The page's own title, when the heading is a part of the page and not the page itself. */
  readonly title?: string;
  readonly heading: string;
  readonly text: string;
  readonly path: string;
}

export interface AssistantReply {
  readonly answer: string;
  /** The site's own words the answer rests on. Filled when no language model wrote the answer. */
  readonly quotes: readonly AssistantQuote[];
  /** The pages to read the whole of. */
  readonly links: readonly AssistantLink[];
  /** `model` when a language model wrote it from the passages, `search` when it is the passages' own words. */
  readonly mode: 'model' | 'search';
  /** True when the site could not answer and a person should: the panel then leads with WhatsApp. */
  readonly handoff: boolean;
}

/** A passage must speak to this much of the question to be shown as an answer to it. */
const COVERS = 0.58;
/** A stored question this close to the one asked answers it even when one of its words is missing. */
const SAME_QUESTION = 0.6;
const PARTLY = 0.4;
/** A second passage is shown when it is nearly as good as the first. */
const NEARLY = 0.7;
const MAX_LINKS = 3;
const MAX_CHARS = 420;

export const linksOf = (hits: readonly Hit[]): AssistantLink[] => {
  const seen = new Set<string>();
  return hits
    .filter((hit) => !seen.has(hit.passage.path) && Boolean(seen.add(hit.passage.path)))
    .slice(0, MAX_LINKS)
    .map((hit) => ({ title: hit.passage.title, path: hit.passage.path }));
};

/** The opening of a passage, cut at a sentence end so it never stops mid-thought. */
const opening = (text: string): string => {
  if (text.length <= MAX_CHARS) return text;
  const cut = text.slice(0, MAX_CHARS);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('؟ '), cut.lastIndexOf('! '));
  return end > 120 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

const answers = (hit: Hit): boolean =>
  hit.coverage >= COVERS || (hit.overlap >= SAME_QUESTION && hit.coverage >= PARTLY);

/** The hits good enough to answer from, best first. Empty means the site does not speak to the question. */
export const strongHits = (hits: readonly Hit[]): Hit[] => hits.filter(answers);

const quoteOf = (hit: Hit): AssistantQuote => ({
  ...(hit.passage.title === hit.passage.heading ? {} : { title: hit.passage.title }),
  heading: hit.passage.heading,
  text: opening(hit.passage.text),
  path: hit.passage.path,
});

export interface SearchWords {
  readonly found: string;
  readonly nothing: string;
}

/**
 * An answer made of the site's own words, with no language model: the best passage under its own heading, and a
 * second one when it is nearly as good. It is what the assistant says when no model is connected, and what it falls
 * back to when one fails. Showing the heading keeps it honest: the visitor sees which question was answered.
 */
export const searchReply = (hits: readonly Hit[], words: SearchWords): AssistantReply => {
  const strong = strongHits(hits);
  const [best] = strong;
  if (!best) return { answer: words.nothing, quotes: [], links: [], mode: 'search', handoff: true };
  const second = strong.find((hit) => hit !== best && hit.passage.heading !== best.passage.heading);
  const shown = second && second.score >= best.score * NEARLY ? [best, second] : [best];
  return { answer: words.found, quotes: shown.map(quoteOf), links: linksOf(strong), mode: 'search', handoff: false };
};
