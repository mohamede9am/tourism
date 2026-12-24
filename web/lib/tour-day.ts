import type { DayState } from './booking/api';

/** How a tour stands on the day a visitor asked about. */
export type OnDay =
  | { readonly kind: 'open'; readonly totalMinor: number; readonly startTime: string }
  /** The tour does not run that day, or the day is gone. */
  | { readonly kind: 'shut' }
  /** Not booked on the site, so only a person can say. */
  | { readonly kind: 'ask' };

interface Answer {
  readonly tourRef: string;
  readonly startTime: string;
  readonly state: DayState;
  readonly totalMinor?: number;
}

export const standingOn = (tourId: string, bookable: boolean, answers: readonly Answer[]): OnDay => {
  if (!bookable) return { kind: 'ask' };
  const found = answers.find((item) => item.tourRef === tourId);
  if (found?.totalMinor === undefined) return { kind: 'shut' };
  return { kind: 'open', totalMinor: found.totalMinor, startTime: found.startTime };
};

const ORDER = { open: 0, ask: 1, shut: 2 } as const;

/** Tours that run on the day come first, then the ones to ask about; the list keeps its order inside each. */
export const byDay = <T extends { readonly id: string }>(
  tours: readonly T[],
  standing: ReadonlyMap<string, OnDay>,
): T[] => {
  const rank = ({ id }: T): number => ORDER[standing.get(id)?.kind ?? 'ask'];
  return [...tours].sort((one, other) => rank(one) - rank(other)).filter((tour) => rank(tour) < ORDER.shut);
};
