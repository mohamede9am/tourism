import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { attractionById, listArticles, listItineraries, tourById } from './repository';

/**
 * Links inside article text. A paragraph stays a plain string; a link is written as `[[kind:id|words]]`, for example
 * `[[itinerary:cairo-2-days|two days in Cairo]]`. The words are optional: without them the page's own title is used.
 * A link whose page does not exist in the section is shown as its words only, so a missing translation never
 * leaves a broken link.
 */
export type InlineKind = 'article' | 'attraction' | 'itinerary' | 'tour';
export type InlinePart =
  | { readonly type: 'text'; readonly text: string }
  | { readonly type: 'link'; readonly kind: InlineKind; readonly id: string; readonly label?: string };

const PATTERN = /\[\[(article|attraction|itinerary|tour):([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;

export const parseInline = (paragraph: string): InlinePart[] => {
  const parts: InlinePart[] = [];
  let last = 0;
  for (const match of paragraph.matchAll(PATTERN)) {
    if (match.index > last) parts.push({ type: 'text', text: paragraph.slice(last, match.index) });
    const label = match[3]?.trim();
    parts.push({ type: 'link', kind: match[1] as InlineKind, id: match[2] ?? '', ...(label ? { label } : {}) });
    last = match.index + match[0].length;
  }
  if (last < paragraph.length) parts.push({ type: 'text', text: paragraph.slice(last) });
  return parts;
};

interface Target {
  readonly href: string;
  readonly title: string;
}

/** One finder per kind. A new linkable kind is one new line here and one in `InlineKind`. */
const FINDERS: { readonly [K in InlineKind]: (section: SectionCode, id: string) => Target | null } = {
  article: (section, id) => {
    const item = [...listArticles(section, 'history'), ...listArticles(section, 'guide')].find((a) => a.id === id);
    if (!item) return null;
    const type = item.kind === 'guide' ? 'guideArticle' : 'historyArticle';
    return { href: pathFor(section, { type, slug: item.text.slug }), title: item.text.title };
  },
  attraction: (section, id) => {
    const item = attractionById(section, id);
    return item && { href: pathFor(section, { type: 'attraction', slug: item.text.slug }), title: item.text.name };
  },
  itinerary: (section, id) => {
    const item = listItineraries(section).find((entry) => entry.id === id);
    return item
      ? { href: pathFor(section, { type: 'itinerary', slug: item.text.slug }), title: item.text.title }
      : null;
  },
  tour: (section, id) => {
    const item = tourById(section, id);
    return item && { href: pathFor(section, { type: 'tour', slug: item.text.slug }), title: item.text.title };
  },
};

export interface ResolvedPart {
  readonly text: string;
  readonly href?: string;
}

/** A paragraph as text and links for one section. An unknown target keeps its words and loses the link. */
export const resolveInline = (section: SectionCode, paragraph: string): ResolvedPart[] =>
  parseInline(paragraph).map((part) => {
    if (part.type === 'text') return { text: part.text };
    const target = FINDERS[part.kind](section, part.id);
    if (!target) return { text: part.label ?? '' };
    return { text: part.label ?? target.title, href: target.href };
  });

/** The paragraph with every link reduced to its words: for descriptions, structured data and plain-text outputs. */
export const plainInline = (section: SectionCode, paragraph: string): string =>
  resolveInline(section, paragraph)
    .map((part) => part.text)
    .join('');
