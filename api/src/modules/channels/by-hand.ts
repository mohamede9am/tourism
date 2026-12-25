import { contextFor, partiesOn, stateOf, type TourSchedule } from '../availability';
import { cairoClock, daysFrom } from '../../infra/days';
import type { Channel, Listing } from '../integrations';
import type { ChannelDeps } from './call-log';

/** Something a person does on a platform that is not connected, so that a day is not sold twice. */
export interface HandTask {
  readonly listingId: string;
  readonly channel: Channel;
  readonly title: string;
  readonly url?: string;
  readonly date: string;
  readonly action: 'close' | 'open';
}

const AHEAD_DAYS = 90;

/** Days that would normally run and cannot be sold any more: fully booked, or closed for that date by the team. */
const shutDays = async (deps: ChannelDeps, schedule: TourSchedule): Promise<ReadonlySet<string>> => {
  const dates = daysFrom(cairoClock(deps.now()).day, AHEAD_DAYS);
  const context = await contextFor(deps, schedule, dates);
  const usual = { ...schedule, exceptions: [] };
  return new Set(
    dates.filter((date) => {
      if (partiesOn(usual, date) === 0) return false;
      const state = stateOf(context, date);
      return state === 'full' || (state === 'closed' && partiesOn(schedule, date) === 0);
    }),
  );
};

const tasksFor = (listing: Listing, shut: ReadonlySet<string>, done: ReadonlySet<string>): HandTask[] => {
  const { id: listingId, channel, title, url } = listing;
  const task = (date: string, action: HandTask['action']): HandTask => ({
    ...{ listingId, channel, title, date, action },
    ...(url ? { url } : {}),
  });
  const closed = [...done].filter((key) => key.startsWith(`${listingId}|`)).map((key) => key.split('|')[1] ?? '');
  return [
    ...[...shut].filter((date) => !closed.includes(date)).map((date) => task(date, 'close')),
    // A booking was cancelled, so a day closed there earlier can be sold again.
    ...closed.filter((date) => !shut.has(date)).map((date) => task(date, 'open')),
  ];
};

/**
 * What to close and open by hand: for every listing that is live on a platform and does not sell from our calendar.
 * The list empties by itself as listings are connected.
 */
export const handTasks = async (deps: ChannelDeps): Promise<HandTask[]> => {
  const today = cairoClock(deps.now()).day;
  const [listings, closed] = await Promise.all([deps.listings.all(), deps.channels.closedByHand()]);
  const done = new Set([...closed].filter((key) => (key.split('|')[1] ?? '') >= today));
  const live = listings.filter((item) => item.status === 'live' && !item.connected);
  const tasks = await Promise.all(
    live.map(async (listing) => {
      const schedule = await deps.schedules.get(listing.itemRef);
      return schedule?.enabled ? tasksFor(listing, await shutDays(deps, schedule), done) : [];
    }),
  );
  return tasks.flat().sort((one, other) => one.date.localeCompare(other.date));
};
