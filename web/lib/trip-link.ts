import { MAX_DAYS } from './trip';

/** The address of the trip builder with some places already chosen. */
export const buildHref = (homePath: string, placeIds: readonly string[]): string =>
  placeIds.length > 0 ? `${homePath}?places=${placeIds.join(',')}#build` : `${homePath}#build`;

export interface TripLink {
  readonly placeIds: readonly string[];
  readonly stay: number | null;
}

/** Reads such an address. Only places the builder offers are taken, so a wrong link changes nothing. */
export const readTripLink = (search: string, offered: readonly string[]): TripLink => {
  const params = new URLSearchParams(search);
  const days = Number(params.get('days'));
  return {
    placeIds: (params.get('places') ?? '').split(',').filter((id) => offered.includes(id)),
    stay: Number.isInteger(days) && days >= 1 && days <= MAX_DAYS ? days : null,
  };
};
