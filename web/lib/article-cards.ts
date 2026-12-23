import { pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import type { CardItem } from './card-item';
import { cardPhoto } from './card-photo';
import type { listArticles } from './content/repository';
import type { Article } from './content/types';
import { backdropOfArticle } from './scenes';

export const articleRoute = (kind: Article['kind'], slug: string): Route =>
  kind === 'guide' ? { type: 'guideArticle', slug } : { type: 'historyArticle', slug };

/** An article as a card: its own photo when it has one, and the drawing its page opens with when it has not. */
export const articleCard = (section: SectionCode, item: ReturnType<typeof listArticles>[number]): CardItem => ({
  key: item.id,
  title: item.text.title,
  note: item.text.description,
  path: pathFor(section, articleRoute(item.kind, item.text.slug)),
  photo: cardPhoto(`article:${item.id}`, section),
  backdrop: backdropOfArticle(item),
});
