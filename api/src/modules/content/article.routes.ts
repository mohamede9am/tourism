import { Router } from 'express';
import { z } from 'zod';
import { handle, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import { createArticle, readArticle, removeArticle, updateArticle, type ArticleDeps } from './article.service';
import {
  ARTICLE_KINDS,
  ARTICLE_STATUSES,
  articleInput,
  articlePatch,
  toPublicArticle,
  type Article,
} from './article.types';

const listQuery = pageQuery.extend({
  status: z.enum(ARTICLE_STATUSES).optional(),
  kind: z.enum(ARTICLE_KINDS).optional(),
  search: z.string().trim().min(1).max(100).optional(),
});

/** One line of the list: the whole text of a hundred articles is not sent to draw their titles. */
const toRow = (article: Article) => ({
  id: article.id,
  ref: article.ref,
  kind: article.kind,
  status: article.status,
  primaryTourId: article.primaryTourId,
  reviewAt: article.reviewAt,
  updatedAt: article.updatedAt,
  texts: Object.fromEntries(
    Object.entries(article.texts).map(([section, text]) => [
      section,
      { slug: text.slug, title: text.title, focusKeyword: text.focusKeyword },
    ]),
  ),
});

export const articlesRouter = (deps: ArticleDeps): Router => {
  const router = Router();
  router.get(
    '/articles',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(listQuery, req.query);
      const found = await deps.articles.list(filter, { page, limit });
      res.json({ ...found, items: found.items.map(toRow) });
    }),
  );
  router.post(
    '/articles',
    handle(async (req, res) => {
      res.status(201).json(await createArticle(deps, parse(articleInput, req.body)));
    }),
  );
  router.get(
    '/articles/:id',
    handle(async (req, res) => {
      res.json(await readArticle(deps, String(req.params.id)));
    }),
  );
  router.patch(
    '/articles/:id',
    handle(async (req, res) => {
      res.json(await updateArticle(deps, String(req.params.id), parse(articlePatch, req.body)));
    }),
  );
  router.delete(
    '/articles/:id',
    handle(async (req, res) => {
      await removeArticle(deps, String(req.params.id));
      res.status(204).end();
    }),
  );
  return router;
};

/** Published articles for the site's build, and the ones taken down, which the site must stop showing. */
export const publicArticlesRouter = ({ articles }: Pick<ArticleDeps, 'articles'>): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (req, res) => {
      const page = parse(pageQuery, req.query);
      const found = await articles.list({ status: 'published' }, page);
      res.json({ ...found, items: found.items.map(toPublicArticle) });
    }),
  );
  router.get(
    '/archived',
    handle(async (_req, res) => {
      const found = await articles.list({ status: 'archived' }, { page: 1, limit: 1000 });
      res.json({ items: found.items.map((article) => article.ref) });
    }),
  );
  return router;
};
