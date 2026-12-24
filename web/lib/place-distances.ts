import type { SectionCode } from '@siyaha/seo-core';
import { findAttraction, listAttractions, toursVisiting } from './content/repository';
import { distanceKm, hasPoint, nearest, roughKm } from './geo';

type Place = ReturnType<typeof listAttractions>[number];

export interface NearbySite {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  /** In a straight line: one decimal below ten kilometres, whole kilometres above. */
  readonly km: number;
}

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
    km: roughKm(distanceKm(place, other)),
  }));
};

/**
 * The tour to offer on a place's page: one that goes there or, when none does, the one that visits the closest site.
 * `near` says which, so the page never promises a stop the tour does not make.
 */
export const tourFor = (section: SectionCode, place: Place) => {
  const [here] = toursVisiting(section, place);
  if (here) return { tour: here, near: false };
  const tours = nearbySites(section, place).flatMap(({ slug }) => {
    const site = findAttraction(section, slug);
    return site ? toursVisiting(section, site) : [];
  });
  return { tour: tours[0], near: true };
};
