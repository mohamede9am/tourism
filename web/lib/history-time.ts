import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { listArticles } from './content/repository';
import { parsePeriod, type Span } from './period';

/** A history page as the dates it gives: every dated line of its timelines, in years. */
export interface DatedArticle {
  readonly id: string;
  readonly title: string;
  readonly path: string;
  readonly spans: readonly Span[];
}

/**
 * Every history page that dates its story, earliest first. The years come from the timelines printed on the pages
 * themselves, so this line of time holds no date that a page does not state and source.
 */
export const datedArticles = (section: SectionCode): DatedArticle[] =>
  listArticles(section, 'history')
    .map((article) => {
      const periods = article.text.sections.flatMap((part) =>
        (part.figures ?? []).flatMap((figure) => (figure.type === 'timeline' ? figure.items : [])),
      );
      const spans = periods.flatMap((item) => parsePeriod(item.period) ?? []);
      return {
        id: article.id,
        title: article.text.title,
        path: pathFor(section, { type: 'historyArticle', slug: article.text.slug }),
        spans,
      };
    })
    .filter((article) => article.spans.length > 0)
    .sort((a, b) => Math.min(...a.spans.map((span) => span.from)) - Math.min(...b.spans.map((span) => span.from)));
