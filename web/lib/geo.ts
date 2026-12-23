export interface GeoPoint {
  readonly latitude: number;
  readonly longitude: number;
}

type MaybePoint = { readonly latitude?: number | undefined; readonly longitude?: number | undefined };

export const hasPoint = <T extends MaybePoint>(item: T): item is T & GeoPoint =>
  item.latitude !== undefined && item.longitude !== undefined;

const EARTH_RADIUS_KM = 6371;
const radians = (degrees: number): number => (degrees * Math.PI) / 180;

/** Great-circle distance in kilometres: a straight line on the map, never the length of the road. */
export const distanceKm = (from: GeoPoint, to: GeoPoint): number => {
  const dLat = radians(to.latitude - from.latitude);
  const dLon = radians(to.longitude - from.longitude);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(radians(from.latitude)) * Math.cos(radians(to.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
};

/**
 * A distance as it may be quoted: tens of kilometres above a hundred, whole kilometres above ten, one decimal
 * below. Finer would claim more than a straight line between two points on a map can.
 */
export const roughKm = (km: number): number => {
  if (km >= 100) return Math.round(km / 10) * 10;
  return km >= 10 ? Math.round(km) : Math.max(0.1, Math.round(km * 10) / 10);
};

/** The closest other places to one place, nearest first. */
export const nearest = <T extends MaybePoint & { readonly id: string }>(
  origin: T,
  candidates: readonly T[],
  count: number,
): (T & GeoPoint)[] => {
  if (!hasPoint(origin)) return [];
  return candidates
    .filter((item) => item.id !== origin.id)
    .filter(hasPoint)
    .map((item) => ({ item, distance: distanceKm(origin, item) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, count)
    .map((entry) => entry.item);
};
