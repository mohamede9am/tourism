import generatedArticles from './generated/articles.json';
import generatedPackages from './generated/packages.json';
import { articles as ownArticles, packages as ownPackages } from './seed';
import type { Article, Package } from './types';
import { keepDates } from './dates';

/** The dashboard's version wins over the site's own, a new id is added, and a hidden one is left out. */
export const mergeById = <T extends { readonly id: string }>(
  own: readonly T[],
  edited: readonly T[],
  hidden: readonly string[] = [],
): readonly T[] => {
  const byId = new Map([...own, ...edited].map((item) => [item.id, item]));
  for (const id of hidden) byId.delete(id);
  return [...byId.values()];
};

// The files are checked when `pnpm sync:catalog` writes them, so they are trusted here.
export const articles = mergeById<Article>(
  ownArticles,
  generatedArticles.items as unknown as readonly Article[],
  generatedArticles.hidden,
);
export const packages = mergeById<Package>(
  ownPackages,
  keepDates(ownPackages, generatedPackages.items as unknown as readonly Package[]),
  generatedPackages.hidden,
);
