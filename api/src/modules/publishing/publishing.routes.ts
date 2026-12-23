import { Router } from 'express';
import type { Logger } from 'pino';
import { HttpError, handle } from '../../infra/http';

type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

/** What the dashboard's Publish button needs: the last time it was pressed, and the newest change to compare it to. */
export interface PublishingStore {
  lastPublishedAt(): Promise<string | null>;
  setPublishedAt(at: string): Promise<void>;
}

export interface PublishingDeps {
  readonly store: PublishingStore;
  /** The address that rebuilds the site (the host's deploy hook). Empty until the site is hosted. */
  readonly deployHookUrl: string;
  /** Things that changed after a moment and will be new on the site, by kind. */
  readonly changedSince: (at: string | null) => Promise<Readonly<Record<string, number>>>;
  readonly fetch: FetchLike;
  readonly now: () => Date;
  readonly logger: Logger;
}

export class MemoryPublishingStore implements PublishingStore {
  private at: string | null = null;

  async lastPublishedAt(): Promise<string | null> {
    return this.at;
  }

  async setPublishedAt(at: string): Promise<void> {
    this.at = at;
  }
}

/**
 * Publishing is one press for the whole site: its pages are built once and served as files, which is what keeps them
 * fast. The button calls the host, and the host syncs, builds and swaps the site in.
 */
export const publishingRouter = (deps: PublishingDeps): Router => {
  const router = Router();
  const state = async () => {
    const lastPublishedAt = await deps.store.lastPublishedAt();
    return {
      configured: deps.deployHookUrl !== '',
      lastPublishedAt,
      changes: await deps.changedSince(lastPublishedAt),
    };
  };
  router.get(
    '/',
    handle(async (_req, res) => {
      res.json(await state());
    }),
  );
  router.post(
    '/',
    handle(async (_req, res) => {
      if (!deps.deployHookUrl) throw new HttpError(409, 'publishing_not_configured', 'No deploy hook is set');
      // Taken before the call: something saved while the site builds still counts as waiting.
      const at = deps.now().toISOString();
      const response = await deps
        .fetch(deps.deployHookUrl, { method: 'POST', signal: AbortSignal.timeout(20_000) })
        .catch(() => null);
      if (!response?.ok) {
        deps.logger.error({ status: response?.status ?? 0 }, 'The deploy hook did not accept the build');
        throw new HttpError(502, 'publishing_failed', 'The host did not start the build');
      }
      await deps.store.setPublishedAt(at);
      res.status(202).json(await state());
    }),
  );
  return router;
};
