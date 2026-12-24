export type SearchKind = 'tour' | 'package' | 'itinerary' | 'attraction' | 'article';

/** One findable page: what it is called, a line about it, and where it lives in the reader's language. */
export interface SearchEntry {
  readonly kind: SearchKind;
  readonly title: string;
  readonly note: string;
  readonly path: string;
  /** More words to match on that are not shown: an article's section headings and questions. */
  readonly text?: string;
}

const MARKS = /[\u064B-\u065F\u0670\u0640]/g;

/**
 * Text as people type it: lower case, no accents, no Arabic vowel marks or stretching, and the letters Arabic
 * writers swap freely (the forms of alef, final yeh, teh marbuta, hamza carriers) folded into one. The Arabic
 * definite article is dropped from the start of a word, so a word matches with or without it.
 */
export const normalize = (text: string): string =>
  text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(MARKS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[’‘'`]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(^| )ال(?=[^ ]{2})/g, '$1');

/** Every word of the query must appear in the title, the note or the extra text. A match in the title ranks first. */
export const search = (entries: readonly SearchEntry[], query: string): SearchEntry[] => {
  const words = normalize(query).split(' ').filter(Boolean);
  if (words.length === 0) return [];
  return entries
    .map((entry) => {
      const title = normalize(entry.title);
      const all = `${title} ${normalize(entry.note)} ${normalize(entry.text ?? '')}`;
      if (!words.every((word) => all.includes(word))) return null;
      return { entry, score: words.filter((word) => title.includes(word)).length };
    })
    .filter((hit) => hit !== null)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.entry);
};
