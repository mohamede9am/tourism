/**
 * Two brakes on the assistant, kept in memory on the web server. One stops a single address from hammering it; the
 * other caps how many answers a day are written by the paid model, after which answers come from the site's own
 * words until the next day. Both reset when the server restarts, so they are a backstop, not an account.
 */
interface Window {
  count: number;
  resetAt: number;
}

const MAX_CLIENTS = 5000;

export const createLimiter = (limit: { readonly max: number; readonly windowMs: number }) => {
  const hits = new Map<string, Window>();
  return (key: string, now: number = Date.now()): boolean => {
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      if (hits.size > MAX_CLIENTS) hits.clear();
      hits.set(key, { count: 1, resetAt: now + limit.windowMs });
      return true;
    }
    entry.count += 1;
    return entry.count <= limit.max;
  };
};

const DAY_MS = 24 * 60 * 60 * 1000;

/** The day's allowance of model answers. `take` answers whether one is left, and uses it. */
export const createDailyBudget = (max: number) => {
  let day = 0;
  let used = 0;
  return {
    take: (now: number = Date.now()): boolean => {
      const today = Math.floor(now / DAY_MS);
      if (today !== day) [day, used] = [today, 0];
      if (used >= max) return false;
      used += 1;
      return true;
    },
  };
};
