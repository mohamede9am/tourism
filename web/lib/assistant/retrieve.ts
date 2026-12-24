import type { Language } from '../language';
import type { Passage } from './passages';
import { tokens } from './words';

interface Indexed {
  readonly passage: Passage;
  readonly counts: ReadonlyMap<string, number>;
  readonly length: number;
}

interface Index {
  readonly docs: readonly Indexed[];
  readonly frequency: ReadonlyMap<string, number>;
  readonly averageLength: number;
}

const INDEXES = new WeakMap<readonly Passage[], Index>();

const countWords = (words: readonly string[]): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
  return counts;
};

const buildIndex = (passages: readonly Passage[], language: Language | undefined): Index => {
  // The page's title counts twice: a passage from the page about the thing asked beats one that mentions it.
  const docs = passages.map((passage) => {
    const words = tokens(`${passage.title} ${passage.title} ${passage.heading} ${passage.text}`, language);
    return { passage, counts: countWords(words), length: words.length };
  });
  const frequency = new Map<string, number>();
  for (const doc of docs) for (const word of doc.counts.keys()) frequency.set(word, (frequency.get(word) ?? 0) + 1);
  const total = docs.reduce((sum, doc) => sum + doc.length, 0);
  return { docs, frequency, averageLength: total / Math.max(docs.length, 1) };
};

/** One list of passages is in one language, so the list alone is enough to find its index again. */
const indexOf = (passages: readonly Passage[], language: Language | undefined): Index => {
  const cached = INDEXES.get(passages);
  if (cached) return cached;
  const built = buildIndex(passages, language);
  INDEXES.set(passages, built);
  return built;
};

// The usual BM25 constants.
const K1 = 1.4;
// Length counts for less than usual: a short passage here is a list of what is included, not a better answer.
const B = 0.4;

const rarityOf = (index: Index, word: string): number => {
  const seen = index.frequency.get(word) ?? 0;
  return Math.log(1 + (index.docs.length - seen + 0.5) / (seen + 0.5));
};

const scoreOf = (index: Index, doc: Indexed, words: readonly string[]): number =>
  words.reduce((score, word) => {
    const count = doc.counts.get(word);
    if (!count) return score;
    const weight = (count * (K1 + 1)) / (count + K1 * (1 - B + (B * doc.length) / index.averageLength));
    return score + rarityOf(index, word) * weight;
  }, 0);

/**
 * How much of the question the passage speaks to, 0 to 1, with a rare word weighing more than a common one. A word
 * no page uses weighs the most: a question about "flights" is not answered by a page that only shares "Cairo".
 */
const coverageOf = (index: Index, doc: Indexed, words: readonly string[]): number => {
  const total = words.reduce((sum, word) => sum + rarityOf(index, word), 0);
  const met = words.reduce((sum, word) => sum + (doc.counts.has(word) ? rarityOf(index, word) : 0), 0);
  return total > 0 ? met / total : 0;
};

export interface Hit {
  readonly passage: Passage;
  readonly score: number;
  /** How much of the question the passage's own question shares, for passages that are answers. 0 to 1. */
  readonly overlap: number;
  /** How much of the question the passage speaks to. 0 to 1. */
  readonly coverage: number;
}

const overlapOf = (passage: Passage, words: readonly string[], language: Language | undefined): number => {
  if (!passage.isAnswer || words.length === 0) return 0;
  const asked = new Set(tokens(passage.heading, language));
  return words.filter((word) => asked.has(word)).length / Math.max(words.length, asked.size);
};

export interface Query {
  readonly question: string;
  /** The page the visitor is on. Its own passages get a lift: "what is included?" means this tour. */
  readonly path?: string | undefined;
  /** The language of the passages. Needed for German; the others are told apart by their letters. */
  readonly language?: Language | undefined;
  readonly limit?: number;
}

const ON_PAGE_LIFT = 1.6;
const TOUR_LIFT = 1.5;
/** Asking for a tour, a price or a booking is asking for a tour page. The words are in their matched form. */
const TOUR_WORDS = new Set([
  ...tokens('tour price book pay جولة سعر حجز دفع رحلة'),
  ...tokens('Tour Preis buchen bezahlen', 'de'),
]);

/** The address bar shows an Arabic path encoded; the site's own paths are compared in one form. */
const plainPath = (path: string | undefined): string | undefined => {
  if (!path) return undefined;
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
};

/** The passages most likely to answer the question, best first. Empty when nothing on the site speaks to it. */
export const retrieve = (passages: readonly Passage[], query: Query): Hit[] => {
  const words = [...new Set(tokens(query.question, query.language))];
  if (words.length === 0) return [];
  const index = indexOf(passages, query.language);
  const here = plainPath(query.path);
  const onPage = (passage: Passage): boolean => here !== undefined && plainPath(passage.path) === here;
  const wantsTour = words.some((word) => TOUR_WORDS.has(word));
  return index.docs
    .map((doc) => {
      const overlap = overlapOf(doc.passage, words, query.language);
      const coverage = coverageOf(index, doc, words);
      const lift = (onPage(doc.passage) ? ON_PAGE_LIFT : 1) * (wantsTour && doc.passage.isTour ? TOUR_LIFT : 1);
      // A passage that speaks to all of the question outranks one that says a lot about half of it.
      const score = scoreOf(index, doc, words) * lift * (1 + overlap) * (0.5 + coverage / 2);
      return { passage: doc.passage, score, overlap, coverage };
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, query.limit ?? 6);
};
