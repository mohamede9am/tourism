import { foldText } from './article-check';

/**
 * One page per keyword, ported from Hena (editorial/topic.ts): two pages that answer the same search compete with each
 * other. These helpers say whether a new title asks the same thing as a page we already have.
 */
const STOP = new Set(
  (
    'في من علي الي عن مع كيف ما ماذا هل او لماذا متي كل بين عند هو هي اي دليل طريقه افضل ' +
    'a an the to for of on in with and or how what why when is are your you my our best guide vs do does can'
  ).split(' '),
);

/** A word without the prefixes and the plural that do not change the subject. */
const stem = (word: string): string => {
  const bare = word.length > 4 ? word.replace(/^(وال|بال|فال|كال|لل|ال)/, '') : word;
  return /^[a-z]{4,}$/.test(bare) && bare.endsWith('s') && !bare.endsWith('ss') ? bare.slice(0, -1) : bare;
};

export const topicWords = (text: string): Set<string> =>
  new Set(
    foldText(text)
      .split(/[^\p{L}\p{N}]+/u)
      .filter((word) => word && !STOP.has(word))
      .map(stem)
      .filter((word) => (word.length > 1 || /\d/.test(word)) && !STOP.has(word)),
  );

/** The same words, or at least four in five of them. A different number ("2 days", "4 days") is another topic. */
export const sameTopic = (a: string, b: string): boolean => {
  const left = topicWords(a);
  const right = topicWords(b);
  if (left.size === 0 || right.size === 0) return false;
  const numbers = (words: Set<string>) =>
    [...words]
      .filter((word) => /^\d+$/.test(word))
      .sort()
      .join();
  if (numbers(left) !== numbers(right)) return false;
  const shared = [...left].filter((word) => right.has(word)).length;
  return shared / (left.size + right.size - shared) >= 0.8;
};

export interface KeywordHolder {
  readonly id: string;
  readonly title: string;
  readonly focusKeyword?: string | undefined;
}

const subjectOf = (item: Omit<KeywordHolder, 'id'>): string => item.focusKeyword?.trim() || item.title;

/** The page that already answers this search, if there is one. */
export const holderOf = (
  candidate: Omit<KeywordHolder, 'id'>,
  holders: readonly KeywordHolder[],
): KeywordHolder | undefined =>
  holders.find(
    (holder) => sameTopic(subjectOf(candidate), subjectOf(holder)) || sameTopic(candidate.title, holder.title),
  );
