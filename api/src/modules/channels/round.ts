import type { GygDeps } from './gyg.routes';
import { pushChanges, type PushFetch } from './gyg.push';

const MINUTE = 60_000;
const LOOK_BACK_MS = 24 * 60 * MINUTE;

/** Cancels the places platforms held and never paid for, so they do not stay on the team's list as waiting. */
export const dropExpired = async (deps: GygDeps): Promise<number> => {
  const now = deps.now();
  const changed = await deps.bookings.changedSince(new Date(now.getTime() - LOOK_BACK_MS));
  const over = changed.filter(
    ({ status, channel }) =>
      status === 'pending' && channel?.holdExpiresAt && Date.parse(channel.holdExpiresAt) <= now.getTime(),
  );
  for (const { id } of over) await deps.bookings.settle(id, { status: 'cancelled' });
  return over.length;
};

export const channelRound = async (deps: GygDeps, http: PushFetch): Promise<void> => {
  await dropExpired(deps);
  await pushChanges(deps, http);
};

/** Runs a round every minute, one at a time. Answers how to stop it. */
export const startChannels = (deps: GygDeps, http: PushFetch, everyMs = MINUTE): (() => void) => {
  let running = false;
  const timer = setInterval(() => {
    if (running) return;
    running = true;
    channelRound(deps, http)
      .catch((error: unknown) => deps.logger.error({ err: error }, 'Channel round failed'))
      .finally(() => {
        running = false;
      });
  }, everyMs);
  timer.unref();
  return () => clearInterval(timer);
};
