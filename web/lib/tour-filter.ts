export type Length = 'all' | 'half' | 'full';
export const SORTS = ['ours', 'short', 'long', 'price'] as const;
export type Sort = (typeof SORTS)[number];

/** A tour of up to this many hours counts as a half day. */
export const HALF_DAY_HOURS = 5;

export interface Filterable {
  readonly hours: number;
  readonly categoryIds: readonly string[];
  readonly guideLanguages?: readonly string[];
  readonly priceMinor?: number | undefined;
}

/** What the visitor has picked on the tours page. `all` and `ours` are "nothing picked". */
export interface Choice {
  readonly category: string;
  readonly length: Length;
  readonly language: string;
  readonly sort: Sort;
}

export const NO_CHOICE: Choice = { category: 'all', length: 'all', language: 'all', sort: 'ours' };

/** Whether a tour matches the chosen type and length. `all` matches everything. */
export const fits = (tour: Filterable, category: string, length: Length): boolean =>
  (category === 'all' || tour.categoryIds.includes(category)) &&
  (length === 'all' || (length === 'half') === tour.hours <= HALF_DAY_HOURS);

/** Whether a tour matches everything picked: type, length and the language of the guide. */
export const matches = (tour: Filterable, choice: Choice): boolean =>
  fits(tour, choice.category, choice.length) &&
  (choice.language === 'all' || (tour.guideLanguages ?? []).includes(choice.language));

/**
 * The tours in the order asked for. `ours` keeps the order the team set. By price, a tour with no price yet goes
 * last instead of pretending to be the cheapest.
 */
export const sorted = <T extends Filterable>(tours: readonly T[], sort: Sort): T[] => {
  const list = [...tours];
  if (sort === 'short') return list.sort((a, b) => a.hours - b.hours);
  if (sort === 'long') return list.sort((a, b) => b.hours - a.hours);
  if (sort === 'price') return list.sort((a, b) => (a.priceMinor ?? Infinity) - (b.priceMinor ?? Infinity));
  return list;
};

const KEYS = { category: 'type', length: 'length', language: 'guide', sort: 'sort' } as const;

/** The choice as a query string, so a filtered list can be shared. Nothing picked is an empty string. */
export const toQuery = (choice: Choice): string => {
  const params = new URLSearchParams();
  for (const key of Object.keys(KEYS) as (keyof Choice)[]) {
    if (choice[key] !== NO_CHOICE[key]) params.set(KEYS[key], choice[key]);
  }
  const text = params.toString();
  return text ? `?${text}` : '';
};

export interface Allowed {
  readonly categories: readonly string[];
  readonly languages: readonly string[];
}

/** The choice a link carries. Anything it names that this page does not offer is ignored, never trusted. */
export const fromQuery = (search: string, allowed: Allowed): Choice => {
  const params = new URLSearchParams(search);
  const pick = <T extends string>(name: string, options: readonly T[], fallback: T): T => {
    const value = params.get(name);
    return options.includes(value as T) ? (value as T) : fallback;
  };
  return {
    category: pick(KEYS.category, allowed.categories, NO_CHOICE.category),
    length: pick<Length>(KEYS.length, ['half', 'full'], NO_CHOICE.length),
    language: pick(KEYS.language, allowed.languages, NO_CHOICE.language),
    sort: pick<Sort>(KEYS.sort, SORTS, NO_CHOICE.sort),
  };
};
