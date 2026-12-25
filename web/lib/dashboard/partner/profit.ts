import { nameOf } from '@/lib/booking/words';
import type { PriceTier, TourSchedule } from '../types';
import type { AccountTrip, PartnerRate } from './types';

/** What a trip leaves us, or null while one of its numbers is missing. */
export const leftOf = ({ soldMinor, netMinor, commissionMinor }: AccountTrip): number | null =>
  soldMinor === null || netMinor === null || commissionMinor === null ? null : soldMinor - netMinor - commissionMinor;

export interface ProfitRow {
  readonly key: string;
  readonly label: string;
  readonly trips: number;
  readonly guests: number;
  readonly soldMinor: number;
  readonly netMinor: number;
  readonly commissionMinor: number;
  readonly leftMinor: number;
}

export type Grouping = 'tour' | 'level' | 'source';

export interface GroupWords {
  readonly locale: string;
  readonly noLevel: string;
  readonly sources: Readonly<Record<AccountTrip['source'], string>>;
}

const keyOf = (trip: AccountTrip, by: Grouping, words: GroupWords): readonly [string, string] => {
  if (by === 'tour') return [trip.itemRef, trip.itemTitle];
  if (by === 'source') return [trip.source, words.sources[trip.source]];
  return trip.level ? [trip.level.id, nameOf(trip.level, words.locale)] : ['none', words.noLevel];
};

const add = (one: ProfitRow, other: ProfitRow): ProfitRow => ({
  ...one,
  trips: one.trips + other.trips,
  guests: one.guests + other.guests,
  soldMinor: one.soldMinor + other.soldMinor,
  netMinor: one.netMinor + other.netMinor,
  commissionMinor: one.commissionMinor + other.commissionMinor,
  leftMinor: one.leftMinor + other.leftMinor,
});

/** One trip as a row, or null when a number is missing: it would make its group look better or worse than it is. */
const rowOf = (trip: AccountTrip, by: Grouping, words: GroupWords): ProfitRow | null => {
  const { soldMinor, netMinor, commissionMinor, partySize: guests } = trip;
  const leftMinor = leftOf(trip);
  if (soldMinor === null || netMinor === null || commissionMinor === null || leftMinor === null) return null;
  const [key, label] = keyOf(trip, by, words);
  return { key, label, trips: 1, guests, soldMinor, netMinor, commissionMinor, leftMinor };
};

/** The month's trips added up by tour, by level or by where they came from, the most left first. */
export const profitBy = (trips: readonly AccountTrip[], by: Grouping, words: GroupWords): ProfitRow[] => {
  const rows = new Map<string, ProfitRow>();
  for (const trip of trips.filter(({ status }) => status !== 'cancelled')) {
    const row = rowOf(trip, by, words);
    const before = row && rows.get(row.key);
    if (row) rows.set(row.key, before ? add(before, row) : row);
  }
  return [...rows.values()].sort((one, other) => other.leftMinor - one.leftMinor);
};

const priceAt = (tiers: readonly PriceTier[], people: number): number | null =>
  tiers.find(({ upTo }) => people <= upTo)?.perPersonMinor ?? null;

export interface Margin {
  readonly soldMinor: number;
  /** Null when the partner gave no price for this size or this level. */
  readonly netMinor: number | null;
}

interface MarginInput {
  readonly schedule: TourSchedule;
  readonly rate: PartnerRate;
  readonly level: string | null;
}

/** The partner's price for a party, or null when they gave none for this size or this level. */
const netFor = ({ tiers, addOns }: PartnerRate, level: string | null, people: number): number | null => {
  const each = priceAt(tiers, people);
  const addOn = addOns.find(({ kind, id }) => kind === 'level' && id === level);
  if (each === null || (level !== null && !addOn)) return null;
  return each * people + (addOn ? addOn.netMinor * (addOn.per === 'person' ? people : 1) : 0);
};

/** What a party of adults pays on an ordinary day and what it costs us, before anyone has booked. */
export const marginFor = ({ schedule, rate, level }: MarginInput, people: number): Margin | null => {
  const each = priceAt(schedule.priceTiers, people) ?? schedule.priceTiers.at(-1)?.perPersonMinor;
  if (each === undefined) return null;
  const plus = schedule.levels.find(({ id }) => id === level)?.addPerPersonMinor ?? 0;
  return { soldMinor: (each + plus) * people, netMinor: netFor(rate, level, people) };
};

/** The price in force today for each item: the latest one that has started. */
export const ratesToday = (rates: readonly PartnerRate[], today: string): readonly PartnerRate[] => {
  const latest = new Map<string, PartnerRate>();
  for (const rate of rates.filter(({ startsOn }) => startsOn <= today)) {
    const known = latest.get(rate.itemRef);
    if (!known || known.startsOn < rate.startsOn) latest.set(rate.itemRef, rate);
  }
  return [...latest.values()];
};
