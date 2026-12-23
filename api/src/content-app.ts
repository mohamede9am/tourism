import express, { Router } from 'express';
import type { AppDeps } from './app';
import type { FetchLike } from './modules/seo';
import { TaskRunner } from './infra/tasks';
import { articlesRouter, publicArticlesRouter } from './modules/content';
import { packagesRouter, publicPackagesRouter } from './modules/catalog';
import { mediaRouter, publicMediaRouter } from './modules/media';
import { publicRedirectsRouter, redirectsRouter } from './modules/redirects';
import { publishingRouter } from './modules/publishing';
import { seoRouter } from './modules/seo';
import { DEFAULT_SETTINGS } from './modules/settings';
import { writerRouter } from './modules/writer';

/** An article in two languages with its figures is larger than the API's usual limit. */
const ARTICLE_LIMIT = '1mb';
const EVERYTHING = { page: 1, limit: 100 } as const;

const holdersOf = (deps: AppDeps) => async () =>
  (await deps.articles.live()).flatMap((article) =>
    Object.values(article.texts).map((text) => ({
      id: article.id,
      title: text.title,
      focusKeyword: text.focusKeyword,
    })),
  );

const brandNames = (deps: AppDeps) => async () => {
  const { brandName, brandNameAr } = (await deps.settings.get()) ?? DEFAULT_SETTINGS;
  return [brandName, brandNameAr];
};

/** How many published things are newer than the last build, by kind. The newest hundred are enough to say so. */
const changedSince = (deps: AppDeps) => async (at: string | null) => {
  const newer = (items: readonly { updatedAt: string }[]): number =>
    items.filter((item) => at === null || item.updatedAt > at).length;
  const [articles, taken, tours, places, packages, settings] = await Promise.all([
    deps.articles.list({ status: 'published' }, EVERYTHING),
    deps.articles.list({ status: 'archived' }, EVERYTHING),
    deps.tours.list({ status: 'published' }, EVERYTHING),
    deps.attractions.list({ status: 'published' }, EVERYTHING),
    deps.packages.list({ status: 'published' }, EVERYTHING),
    deps.settings.get(),
  ]);
  return {
    articles: newer(articles.items) + newer(taken.items),
    tours: newer(tours.items),
    places: newer(places.items),
    packages: newer(packages.items),
    settings: newer(settings ? [settings] : []),
  };
};

/** The routes of everything the team writes and measures. Kept beside `app.ts`, which only decides who may enter. */
export const contentAdminRoutes = (deps: AppDeps): Router => {
  const router = Router();
  const now = deps.now ?? (() => new Date());
  const doFetch: FetchLike = deps.contentHttp ?? ((url, init) => fetch(url, init));
  const { config, articles, redirects, logger } = { ...deps, config: deps.contentConfig };
  const writing = { articles, redirects, now };
  router.use('/content', express.json({ limit: ARTICLE_LIMIT }), articlesRouter(writing));
  router.use('/media', mediaRouter({ media: deps.media, store: deps.mediaStore }));
  // Everything below takes small JSON, under the API's usual limit.
  router.use(express.json({ limit: '100kb' }));
  router.use('/redirects', redirectsRouter(redirects));
  router.use('/packages', packagesRouter(deps.packages, redirects));
  router.use(
    '/seo',
    seoRouter({
      config: config.seo,
      store: deps.seo,
      fetch: doFetch,
      now,
      tasks: new TaskRunner(logger),
      holders: holdersOf(deps),
      brandNames: brandNames(deps),
    }),
  );
  router.use(
    '/writer',
    writerRouter({
      ...writing,
      jobs: deps.writingJobs,
      ai: deps.ai,
      fetch: doFetch,
      monthlyBudgetCents: config.monthlyBudgetCents,
      logger,
    }),
  );
  router.use(
    '/publishing',
    publishingRouter({
      store: deps.publishing,
      deployHookUrl: config.deployHookUrl,
      changedSince: changedSince(deps),
      fetch: doFetch,
      now,
      logger,
    }),
  );
  return router;
};

/** What the site's build reads. Only published things leave here. */
export const contentPublicRoutes = (deps: AppDeps): Router => {
  const router = Router();
  router.use('/articles', publicArticlesRouter({ articles: deps.articles }));
  router.use('/packages', publicPackagesRouter(deps.packages));
  router.use('/media', publicMediaRouter({ media: deps.media, store: deps.mediaStore }));
  router.use('/redirects', publicRedirectsRouter(deps.redirects));
  return router;
};
