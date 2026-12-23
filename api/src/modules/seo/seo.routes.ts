import { Router } from 'express';
import { z } from 'zod';
import type { KeywordHolder } from '@siyaha/seo-core';
import { handle, parse } from '../../infra/http';
import type { TaskRunner } from '../../infra/tasks';
import { connectedConsole, connectionState, finishConnect, startConnect, type SeoDeps } from './google-connect';
import { announce, checkIndex } from './index-check';
import { buildSearchReport } from './search-report';
import { auditSite } from './site-audit';

export interface SeoRouteDeps extends SeoDeps {
  readonly tasks: TaskRunner;
  /** Titles and keywords of every article, from the content module. */
  readonly holders: () => Promise<readonly KeywordHolder[]>;
  /** The brand's names, so searches for us are not mistaken for searches to win. */
  readonly brandNames: () => Promise<readonly string[]>;
}

const finishInput = z.object({ state: z.string().min(20).max(200), code: z.string().min(4).max(2000) });

const brandPattern = (names: readonly string[]): RegExp => {
  const words = names.map((name) => name.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).filter(Boolean);
  return words.length > 0 ? new RegExp(words.join('|'), 'i') : /(?!)/;
};

const refreshSearch = async (deps: SeoRouteDeps): Promise<void> => {
  const google = await connectedConsole(deps);
  const report = await buildSearchReport({
    google,
    now: deps.now(),
    siteUrl: deps.config.siteUrl,
    brandPattern: brandPattern(await deps.brandNames()),
    holders: await deps.holders(),
  });
  await deps.store.write('search', report);
};

const connectionRoutes = (router: Router, deps: SeoRouteDeps): void => {
  router.get(
    '/connection',
    handle(async (_req, res) => {
      res.json(await connectionState(deps));
    }),
  );
  router.post(
    '/google/start',
    handle(async (_req, res) => {
      res.json({ url: await startConnect(deps) });
    }),
  );
  router.post(
    '/google/finish',
    handle(async (req, res) => {
      await finishConnect(deps, parse(finishInput, req.body));
      res.json(await connectionState(deps));
    }),
  );
  router.delete(
    '/google',
    handle(async (_req, res) => {
      await deps.store.clear('connection');
      res.status(204).end();
    }),
  );
};

/** Search results, indexing and the page audit. Each report is saved, so opening the screen costs Google nothing. */
export const seoRouter = (deps: SeoRouteDeps): Router => {
  const router = Router();
  connectionRoutes(router, deps);
  const { store, tasks } = deps;
  const work = {
    search: () => refreshSearch(deps),
    index: async () => checkIndex(deps, await connectedConsole(deps)),
    audit: async () =>
      store.write('audit', await auditSite({ fetch: deps.fetch, siteUrl: deps.config.siteUrl, now: deps.now })),
  };
  for (const kind of ['search', 'index', 'audit'] as const) {
    router.get(
      `/${kind}`,
      handle(async (_req, res) => {
        res.json({ report: await store.read(kind), task: tasks.state(`seo:${kind}`) });
      }),
    );
    router.post(
      `/${kind}`,
      handle(async (_req, res) => {
        // A missing connection is said at once instead of failing in the background.
        if (kind !== 'audit') await connectedConsole(deps);
        res.status(202).json({ task: tasks.start(`seo:${kind}`, work[kind]) });
      }),
    );
  }
  router.post(
    '/announce',
    handle(async (_req, res) => {
      const { connected } = await connectionState(deps);
      res.json(await announce(deps, connected ? await connectedConsole(deps) : null));
    }),
  );
  return router;
};
