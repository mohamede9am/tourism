export type Length = 'all' | 'half' | 'full';

/** A tour of up to this many hours counts as a half day. */
export const HALF_DAY_HOURS = 5;

export interface Filterable {
  readonly hours: number;
  readonly categoryIds: readonly string[];
}

/** Whether a tour matches the chosen type and length. `all` matches everything. */
export const fits = (tour: Filterable, category: string, length: Length): boolean =>
  (category === 'all' || tour.categoryIds.includes(category)) &&
  (length === 'all' || (length === 'half') === tour.hours <= HALF_DAY_HOURS);
