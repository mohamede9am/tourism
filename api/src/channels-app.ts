import type { Express } from 'express';
import type { AppDeps } from './app';
import { rateLimit } from './infra/rate-limit';
import { gygRouter, octoRouter, startChannels, type ChannelDeps, type PushFetch } from './modules/channels';

type Parts = Pick<
  AppDeps,
  'bookings' | 'schedules' | 'tours' | 'listings' | 'channels' | 'channelsConfig' | 'logger' | 'now'
>;

/** Platforms read a year of days for every tour, several times an hour. */
const CHANNEL_LIMIT = { windowMs: 60 * 1000, max: 1200 };

export const channelDeps = (parts: Parts): ChannelDeps => {
  const { bookings, schedules, tours, listings, channels, logger, now = () => new Date() } = parts;
  return { bookings, schedules, tours, listings, channels, logger, now };
};

/** The addresses the platforms call. Each checks its own caller, so they stand outside the dashboard's guard. */
export const useChannels = (app: Express, parts: Parts): void => {
  const deps = { ...channelDeps(parts), config: parts.channelsConfig };
  app.use('/api/channels/gyg', gygRouter(deps, rateLimit(CHANNEL_LIMIT)));
  app.use('/api/channels/octo', octoRouter(deps, rateLimit(CHANNEL_LIMIT)));
};

/** Starts the rounds that keep the platforms up to date. Answers how to stop them. */
export const runChannels = (parts: Parts, http: PushFetch = (url, init) => fetch(url, init)): (() => void) =>
  startChannels({ ...channelDeps(parts), config: parts.channelsConfig }, http);
