import { slugify, type SectionCode } from '@siyaha/seo-core';
import type { ArticleText } from '../content';
import { AiError, type AiClient } from './ai.types';
import { inventedNumbers } from './facts';
import { LANGUAGES, translatePrompt } from './prompts';
import { askFor, lines } from './shapes';
import type { Warning, Written } from './write-article';

/** Lines sent in one call: enough context to read well, short enough that none is skipped. */
const BATCH = 25;

/** Keys whose text is a code or a measurement, not words to translate. */
const KEEP = new Set(['type', 'slug', 'url', 'labelAr', 'focusKeyword']);

type Visit = (text: string) => string;

/** Rebuilds a value with every translatable string passed through `visit`, in a fixed order. */
const mapText = (value: unknown, visit: Visit, key = ''): unknown => {
  if (typeof value === 'string') return KEEP.has(key) || !/\p{L}/u.test(value) ? value : visit(value);
  if (Array.isArray(value)) return value.map((item) => mapText(item, visit, key));
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, mapText(item, visit, name)]));
  return value;
};

const translateAll = async (ai: AiClient, texts: readonly string[], [from, to]: readonly [string, string]) => {
  const done: string[] = [];
  for (let start = 0; start < texts.length; start += BATCH) {
    const batch = texts.slice(start, start + BATCH);
    const answer = await askFor(ai, lines, translatePrompt(LANGUAGES[from] ?? from, to, batch));
    if (answer.lines.length !== batch.length) throw new AiError('ai_bad_answer', 'The translation skipped a line');
    done.push(...answer.lines.map((line) => line.trim()));
  }
  return done;
};

/**
 * One language of an article from another, figures included. Sources stay as they are: they name real pages. Every
 * number is compared with the original line, because a changed date is the mistake nobody notices.
 */
export const translateArticle = async (
  ai: AiClient,
  original: ArticleText,
  [from, to]: readonly [string, string],
): Promise<Written> => {
  const { sources, slug: _slug, ...words } = original;
  void _slug;
  const texts: string[] = [];
  mapText(words, (text) => {
    texts.push(text);
    return text;
  });
  const translated = await translateAll(ai, texts, [from, to]);
  let next = 0;
  const result = mapText(words, () => translated[next++] ?? '') as Omit<ArticleText, 'sources' | 'slug'>;
  const warnings = texts.flatMap((text, index): Warning[] =>
    [...inventedNumbers(translated[index] ?? '', text), ...inventedNumbers(text, translated[index] ?? '')].map(
      (value) => ({ code: 'number_changed', where: (translated[index] ?? '').slice(0, 80), value }),
    ),
  );
  const section = to as SectionCode;
  return {
    text: { ...result, focusKeyword: '', sources, slug: slugify(result.title, section) || original.slug },
    warnings,
  };
};
