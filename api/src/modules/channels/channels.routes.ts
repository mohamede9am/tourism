import { Router } from 'express';
import { z } from 'zod';
import { handle, parse } from '../../infra/http';
import { isoDay } from '../bookings';
import { handTasks } from './by-hand';
import type { ChannelDeps } from './call-log';
import type { ConnectionStatus } from './channels.config';

const doneInput = z.object({
  listingId: z.string().min(1).max(60),
  date: isoDay,
  action: z.enum(['close', 'open']),
});
const DAY_MS = 24 * 60 * 60 * 1000;
const LOG_LINES = 50;

export type ChannelsAdminDeps = ChannelDeps & { readonly statuses: readonly ConnectionStatus[] };

/** The team's view of the connections: what is ready, how the last day went, and what still has to be done by hand. */
export const channelsRouter = (deps: ChannelsAdminDeps): Router => {
  const router = Router();

  router.get(
    '/',
    handle(async (_req, res) => {
      const [counts, listings] = await Promise.all([
        deps.channels.counts(new Date(deps.now().getTime() - DAY_MS)),
        deps.listings.all(),
      ]);
      const items = deps.statuses.map((status) => {
        const { ok = 0, failed = 0, lastAt = null } = counts.find(({ channel }) => channel === status.channel) ?? {};
        const connected = listings.filter((item) => item.channel === status.channel && item.connected).length;
        return { ...status, connected, day: { ok, failed, lastAt } };
      });
      res.json({ items });
    }),
  );

  router.get(
    '/log',
    handle(async (_req, res) => {
      res.json({ items: await deps.channels.recent(LOG_LINES) });
    }),
  );

  router.get(
    '/by-hand',
    handle(async (_req, res) => {
      res.json({ items: await handTasks(deps) });
    }),
  );

  router.post(
    '/by-hand/done',
    handle(async (req, res) => {
      const { listingId, date, action } = parse(doneInput, req.body);
      await (action === 'close'
        ? deps.channels.markClosed(listingId, date)
        : deps.channels.unmarkClosed(listingId, date));
      res.status(204).end();
    }),
  );

  return router;
};
