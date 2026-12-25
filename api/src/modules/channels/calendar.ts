import {
  contextFor,
  levelOf,
  partiesOn,
  totalFor,
  isOpen,
  stateOf,
  type ScheduleInput,
  type SchedulesRepository,
  type TourSchedule,
} from '../availability';
import type { BookingsRepository } from '../bookings';
import type { Tour, ToursRepository } from '../catalog';
import type { Channel, Listing, ListingsRepository } from '../integrations';
import { cairoMoment } from '../../infra/days';

export interface CalendarDeps {
  readonly bookings: BookingsRepository;
  readonly schedules: SchedulesRepository;
  readonly tours: ToursRepository;
  readonly listings: ListingsRepository;
  readonly now: () => Date;
}

/** A tour at one level, as a platform sells it. */
export interface Product {
  readonly id: string;
  readonly level: string | undefined;
  readonly schedule: TourSchedule;
  readonly tour: Tour;
  readonly listing: Listing;
}

/** Between the tour and its level. Safe in an address, and never part of either name. */
const JOINT = '~';

export const productIdOf = (tourRef: string, level: string | undefined): string =>
  level ? `${tourRef}${JOINT}${level}` : tourRef;

/** Every way a tour is sold: once for each level, or once when it has none. */
export const productIds = ({ tourRef, levels }: TourSchedule): string[] =>
  levels.length === 0 ? [tourRef] : levels.map(({ id }) => productIdOf(tourRef, id));

/** A tour sold at levels is always sold at one of them, so a platform cannot leave the choice open. */
const namesItsLevel = (schedule: TourSchedule, level: string | undefined): boolean =>
  level === undefined ? schedule.levels.length === 0 : Boolean(levelOf(schedule, level));

/**
 * What a platform may sell under an id: a published tour that is open for booking, and that someone connected to this
 * platform. Anything else is as if it did not exist.
 */
export const findProduct = async (deps: CalendarDeps, channel: Channel, id: string): Promise<Product | null> => {
  const [tourRef = '', level, ...rest] = id.split(JOINT);
  if (rest.length > 0) return null;
  const [schedule, tour, listings] = await Promise.all([
    deps.schedules.get(tourRef),
    deps.tours.findPublishedByRef(tourRef),
    deps.listings.all(),
  ]);
  const listing = listings.find((item) => item.channel === channel && item.itemRef === tourRef && item.connected);
  if (!tour || !listing || !schedule?.enabled || schedule.priceTiers.length === 0) return null;
  return namesItsLevel(schedule, level) ? { id, level, schedule, tour, listing } : null;
};

export const productsOf = async (deps: CalendarDeps, channel: Channel): Promise<Product[]> => {
  const connected = (await deps.listings.all()).filter((item) => item.channel === channel && item.connected);
  const schedules = await Promise.all(connected.map(({ itemRef }) => deps.schedules.get(itemRef)));
  const ids = schedules.flatMap((schedule) => (schedule ? productIds(schedule) : []));
  const found = await Promise.all(ids.map((id) => findProduct(deps, channel, id)));
  return found.filter((product) => product !== null);
};

/** What a person pays in a party of `from` to `to` people. `to` is null for the largest party. */
export interface PriceStep {
  readonly from: number;
  readonly to: number | null;
  readonly minor: number;
}

export interface Slot {
  readonly date: string;
  /** The start in Cairo, with its offset. */
  readonly startsAt: string;
  /** People that can still be sold. A tour is private, so this is whole parties, each at its largest. */
  readonly places: number;
  readonly cutoffSeconds: number;
  readonly adult: readonly PriceStep[];
  readonly child: readonly PriceStep[];
}

const priceFor = (schedule: ScheduleInput, party: { adults: number; children: number; level?: string }, date: string) =>
  totalFor(schedule, party, date) ?? 0;

/** The price list as steps of party size, for a person on a date. */
const stepsOf = ({ schedule, level }: Product, date: string): Pick<Slot, 'adult' | 'child'> => {
  const picked = level ? { level } : {};
  const tiers = schedule.priceTiers.filter(
    (tier, at) => at === 0 || (schedule.priceTiers[at - 1]?.upTo ?? 0) < tier.upTo,
  );
  const steps = tiers.map((tier, at) => {
    const adults = tier.upTo;
    const minor = Math.round(priceFor(schedule, { adults, children: 0, ...picked }, date) / adults);
    return { from: (tiers[at - 1]?.upTo ?? 0) + 1, to: at === tiers.length - 1 ? null : tier.upTo, minor };
  });
  // A child never travels alone, so one child is already a party of two.
  const child = steps
    .filter(({ to }) => to === null || to > 1)
    .map(({ from, to, minor }) => ({
      from: Math.max(from - 1, 1),
      to: to === null ? null : to - 1,
      minor: Math.round((minor * schedule.childPercent) / 100),
    }));
  return { adult: steps, child };
};

/** The days of a range as a platform sees them. A day with nothing left is there too, with no places. */
export const slotsOf = async (deps: CalendarDeps, product: Product, dates: readonly string[]): Promise<Slot[]> => {
  const { schedule } = product;
  const context = await contextFor(deps, schedule, dates);
  return dates.map((date) => {
    const left = isOpen(stateOf(context, date)) ? partiesOn(schedule, date) - (context.taken.get(date) ?? 0) : 0;
    return {
      date,
      startsAt: cairoMoment(date, schedule.startTime),
      places: Math.max(left, 0) * schedule.maxPartySize,
      cutoffSeconds: schedule.cutoffHours * 3600,
      ...stepsOf(product, date),
    };
  });
};
