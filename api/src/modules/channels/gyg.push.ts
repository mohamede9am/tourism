import { setTimeout as wait } from 'node:timers/promises';
import { cairoClock, daysFrom } from '../../infra/days';
import { writeDown } from './call-log';
import { productsOf, slotsOf, type Product, type Slot } from './calendar';
import type { GygDeps } from './gyg.routes';

export type PushFetch = (url: string, init: RequestInit) => Promise<Response>;

const URL_BASE = 'https://supplier-api.getyourguide.com/1/notify-availability-update';
/** How far ahead a change is told at once. Later days are read when they ask for them. */
const AHEAD_DAYS = 120;
const TIMEOUT_MS = 10_000;
/** Well under the 1000 calls in ten minutes they allow. */
const PAUSE_MS = 700;

interface News {
  readonly product: Product;
  readonly slots: readonly Slot[];
}

const tell = async (deps: GygDeps, { product, slots }: News, http: PushFetch): Promise<boolean> => {
  const { gygOutbound } = deps.config;
  if (!gygOutbound) return false;
  const began = Date.now();
  const finish = (ok: boolean, code?: string): boolean => {
    const facts = { ok, ms: Date.now() - began, product: product.id, ...(code ? { code } : {}) };
    writeDown(deps, { channel: 'getyourguide', direction: 'out', call: 'notify-availability-update' }, facts);
    return ok;
  };
  const availabilities = slots.map(({ startsAt, places }) => ({ dateTime: startsAt, vacancies: places }));
  try {
    const response = await http(URL_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${Buffer.from(`${gygOutbound.user}:${gygOutbound.password}`).toString('base64')}`,
      },
      body: JSON.stringify({ data: { productId: product.id, availabilities } }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return finish(response.ok, response.ok ? undefined : `http_${response.status}`);
  } catch {
    return finish(false, 'unreachable');
  }
};

/**
 * Tells GetYourGuide about every day whose free places changed since it was last told, whatever changed them: a
 * booking on the site, one from another platform, a day somebody closed. A day is remembered as told only once they
 * accept it, so a failed call is made again on the next round.
 */
export const pushChanges = async (deps: GygDeps, http: PushFetch, pauseMs = PAUSE_MS): Promise<number> => {
  if (!deps.config.gygOutbound) return 0;
  const today = cairoClock(deps.now()).day;
  const dates = daysFrom(today, AHEAD_DAYS);
  let told = 0;
  for (const product of await productsOf(deps, 'getyourguide')) {
    const before = await deps.channels.sent('getyourguide', product.id);
    const slots = await slotsOf(deps, product, dates);
    const changed = slots.filter(({ date, places }) => before[date] !== places);
    if (changed.length === 0) continue;
    if (await tell(deps, { product, slots: changed }, http)) {
      const days = Object.fromEntries(slots.map(({ date, places }) => [date, places]));
      await deps.channels.saveSent({ channel: 'getyourguide', product: product.id }, days);
      told += changed.length;
    }
    await wait(pauseMs);
  }
  return told;
};
