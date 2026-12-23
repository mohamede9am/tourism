import { blocksArticle, checkArticle, holderOf, pathFor, type ArticleIssue, type SectionCode } from '@siyaha/seo-core';
import { DetailedError, HttpError, notFound } from '../../infra/http';
import { movesBetween, recordMoves, type RedirectsRepository } from '../redirects';
import {
  ArticleConflict,
  toRecord,
  type Article,
  type ArticleCreate,
  type ArticlePatch,
  type ArticleRecord,
  type ArticlesRepository,
} from './article.types';

export interface ArticleDeps {
  readonly articles: ArticlesRepository;
  readonly redirects: RedirectsRepository;
  readonly now: () => Date;
}

/** An article with what the editor shows beside it: what it still needs, and any page already on its keyword. */
export interface ArticleDetail {
  readonly article: Article;
  readonly issues: readonly ArticleIssue[];
  readonly holders: Readonly<Record<string, { readonly id: string; readonly title: string }>>;
}

const saving = async <T>(save: () => Promise<T>): Promise<T> => {
  try {
    return await save();
  } catch (error) {
    if (error instanceof ArticleConflict) throw new HttpError(409, `${error.field}_taken`, error.message);
    throw error;
  }
};

const articlePath = (kind: Article['kind'], section: string, slug: string): string =>
  pathFor(section as SectionCode, kind === 'guide' ? { type: 'guideArticle', slug } : { type: 'historyArticle', slug });

/** A published article has everything it needs, checked on every save and not only on the first. */
const assertReady = (record: ArticleRecord): void => {
  if (record.status !== 'published') return;
  const issues = checkArticle(record);
  if (blocksArticle(issues))
    throw new DetailedError(
      { status: 422, code: 'article_not_ready', message: 'The article still needs work before it is published' },
      issues.filter((issue) => issue.level === 'error'),
    );
};

const holdersOf = async (articles: ArticlesRepository, article: Article): Promise<ArticleDetail['holders']> => {
  const others = (await articles.live()).filter((item) => item.id !== article.id);
  return Object.fromEntries(
    Object.entries(article.texts).flatMap(([section, text]) => {
      const written = others.flatMap((item) => {
        const theirs = item.texts[section as SectionCode];
        return theirs ? [{ id: item.id, title: theirs.title, focusKeyword: theirs.focusKeyword }] : [];
      });
      const holder = holderOf(text, written);
      return holder ? [[section, { id: holder.id, title: holder.title }]] : [];
    }),
  );
};

const detailOf = async ({ articles }: ArticleDeps, article: Article): Promise<ArticleDetail> => ({
  article,
  issues: checkArticle(article),
  holders: await holdersOf(articles, article),
});

export const createArticle = async (deps: ArticleDeps, input: ArticleCreate): Promise<ArticleDetail> => {
  const now = deps.now().toISOString();
  const published = input.status === 'published' ? { publishedAt: input.publishedAt ?? now } : {};
  const record: ArticleRecord = { ...input, ...published, contentUpdatedAt: input.contentUpdatedAt ?? now };
  assertReady(record);
  return detailOf(deps, await saving(() => deps.articles.create(record)));
};

export const readArticle = async (deps: ArticleDeps, id: string): Promise<ArticleDetail> => {
  const article = await deps.articles.findById(id);
  if (!article) throw notFound('Article');
  return detailOf(deps, article);
};

/** An emptied name means the editorial team, which is how the site reads an article with no writer at all. */
const withoutEmptyAuthor = (record: ArticleRecord): ArticleRecord => {
  const { author, ...rest } = record;
  return author ? record : rest;
};

const merge = (current: Article, patch: ArticlePatch, now: string): ArticleRecord => {
  const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
  const next = { ...toRecord(current), ...defined } as ArticleRecord;
  // "Updated" moves only when the words change, so the date a reader sees is never faked by a status change.
  const changed = JSON.stringify(next.texts) !== JSON.stringify(current.texts);
  return {
    ...withoutEmptyAuthor(next),
    contentUpdatedAt: changed ? now : current.contentUpdatedAt,
    ...(next.status === 'published' ? { publishedAt: next.publishedAt ?? now } : {}),
  };
};

export const updateArticle = async (deps: ArticleDeps, id: string, patch: ArticlePatch): Promise<ArticleDetail> => {
  const current = await deps.articles.findById(id);
  if (!current) throw notFound('Article');
  const record = merge(current, patch, deps.now().toISOString());
  assertReady(record);
  const saved = await saving(() => deps.articles.update(id, record));
  if (!saved) throw notFound('Article');
  // An address visitors and search engines know keeps working after it changes.
  if (current.publishedAt) {
    const kinds = { before: current.kind, after: saved.kind };
    const pathOf = (section: string, slug: string, version: 'before' | 'after') =>
      articlePath(kinds[version], section, slug);
    await recordMoves(deps.redirects, movesBetween(current.texts, saved.texts, pathOf));
  }
  return detailOf(deps, saved);
};

/** Articles that were on the site once and are not now, whether archived or sent back to draft. */
export const takenDown = async (articles: ArticleDeps['articles']): Promise<Article[]> => {
  const everything = { page: 1, limit: 1000 };
  const [drafts, archived] = await Promise.all([
    articles.list({ status: 'draft' }, everything),
    articles.list({ status: 'archived' }, everything),
  ]);
  return [...drafts.items, ...archived.items].filter((article) => article.publishedAt);
};

/** Only an article that was never on the site can be deleted; one that was is archived, so its address is kept. */
export const removeArticle = async (deps: ArticleDeps, id: string): Promise<void> => {
  const article = await deps.articles.findById(id);
  if (!article) throw notFound('Article');
  if (article.publishedAt) throw new HttpError(409, 'article_live', 'Archive the article instead of deleting it');
  await deps.articles.remove(id);
};
