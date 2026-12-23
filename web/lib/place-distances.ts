import type { SectionCode } from '@siyaha/seo-core';
import { listAttractions } from './content/repository';
import { distanceKm, hasPoint, nearest } from './geo';

type Place = ReturnType<typeof listAttractions>[number];

export interface NearbySite {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  /** In a straight line: one decimal below ten kilometres, whole kilometres above. */
  readonly km: number;
}

/** Finer than this would claim more than a straight line between two points on a map can. */
const rounded = (km: number): number => (km < 10 ? Math.max(0.1, Math.round(km * 10) / 10) : Math.round(km));

/** The site a monument stands on, or a place inside this one: the same visit, so not "nearby". */
const sameVisit = (place: Place, other: Place): boolean =>
  other.id === place.partOf || (place.holds ?? []).includes(other.id) || (other.holds ?? []).includes(place.id);

/**
 * The sites around a place, nearest first, with the straight-line distance to each. Only whole sites are listed: a
 * monument that stands on another site, or a place inside one, is reached by visiting that site.
 */
export const nearbySites = (section: SectionCode, place: Place, count = 5): readonly NearbySite[] => {
  if (!hasPoint(place)) return [];
  const all = listAttractions(section);
  const inside = new Set(all.flatMap((item) => item.holds ?? []));
  const sites = all.filter((other) => !other.partOf && !inside.has(other.id) && !sameVisit(place, other));
  return nearest(place, sites, count).map((other) => ({
    id: other.id,
    name: other.text.name,
    slug: other.text.slug,
    km: rounded(distanceKm(place, other)),
  }));
};
