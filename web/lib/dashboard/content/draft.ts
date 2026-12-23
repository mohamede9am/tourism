import type { Infographic } from '@/lib/content/types';
import type { SavedText } from './types';

/**
 * A section while it is being written. Its paragraphs are one text, because that is how people write; they are cut
 * at the empty lines when the article is checked or saved.
 */
export interface DraftSection {
  readonly key: string;
  readonly heading: string;
  readonly body: string;
  readonly figures: readonly Infographic[];
}
export interface DraftText extends Omit<SavedText, 'sections'> {
  readonly sections: readonly DraftSection[];
}

let count = 0;
/** A name for a section that stays with it when it moves, so React moves its fields and not their contents. */
export const newKey = (): string => `s${(count += 1)}`;

export const EMPTY_TEXT: DraftText = {
  slug: '',
  title: '',
  description: '',
  answer: '',
  focusKeyword: '',
  sections: [],
  sources: [],
  faq: [],
};
export const emptySection = (): DraftSection => ({ key: newKey(), heading: '', body: '', figures: [] });

export const toDraft = (text: SavedText): DraftText => ({
  ...text,
  sections: text.sections.map((part) => ({
    key: newKey(),
    heading: part.heading,
    body: part.paragraphs.join('\n\n'),
    figures: part.figures ?? [],
  })),
});

/** Lines inside a paragraph are joined: a page has paragraphs, not line breaks. */
export const toParagraphs = (body: string): string[] =>
  body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);

/** What is saved: rows left completely empty are dropped, half-filled ones are kept for the check to point at. */
export const fromDraft = (draft: DraftText): SavedText => ({
  ...draft,
  sections: draft.sections
    .filter((part) => part.heading.trim() || part.body.trim() || part.figures.length > 0)
    .map((part) => ({
      heading: part.heading.trim(),
      paragraphs: toParagraphs(part.body),
      ...(part.figures.length > 0 ? { figures: part.figures } : {}),
    })),
  sources: draft.sources.filter((source) => source.label.trim() || source.url.trim()),
  faq: draft.faq.filter((entry) => entry.question.trim() || entry.answer.trim()),
});

export const moved = <T>(items: readonly T[], index: number, by: -1 | 1): T[] => {
  const next = [...items];
  const [item] = next.splice(index, 1);
  if (item !== undefined) next.splice(index + by, 0, item);
  return next;
};
export const replaced = <T>(items: readonly T[], index: number, item: T): T[] =>
  items.map((old, at) => (at === index ? item : old));
export const without = <T>(items: readonly T[], index: number): T[] => items.filter((_item, at) => at !== index);
