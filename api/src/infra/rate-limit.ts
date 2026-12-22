import type { RequestHandler } from 'express';
import { HttpError } from './http';

interface Options {
  readonly windowMs: number;
  readonly max: number;
  /** Injected in tests so time can be moved by hand. */
  readonly now?: () => number;
}

/**
 * A small fixed-window limiter kept in memory, per client address. It is a backstop against a script hammering an
 * open endpoint from one address; it is per process and resets on restart, so the real limit belongs at the edge
 * (the proxy or CDN in front of the API). The table is pruned as it is used and never grows past `MAX_CLIENTS`.
 */
const MAX_CLIENTS = 10_000;

export const rateLimit = ({ windowMs, max, now = Date.now }: Options): RequestHandler => {
  const hits = new Map<string, { count: number; resetAt: number }>();
  const prune = (time: number): void => {
    for (const [key, entry] of hits) if (entry.resetAt <= time) hits.delete(key);
    if (hits.size > MAX_CLIENTS) hits.clear();
  };

  return (req, res, next) => {
    const time = now();
    const key = req.ip ?? 'unknown';
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= time) {
      prune(time);
      hits.set(key, { count: 1, resetAt: time + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count <= max) return next();
    res.set('Retry-After', String(Math.ceil((entry.resetAt - time) / 1000)));
    return next(new HttpError(429, 'too_many_requests', 'Too many requests. Try again shortly.'));
  };
};
