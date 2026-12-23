import { SECTIONS, pathFor, type SectionCode } from '@siyaha/seo-core';
import { cairoClimate, listAttractions, listTours } from './content/repository';
import { cardPhoto, type CardPhoto } from './card-photo';
import { hasPoint } from './geo';
import type { AreaId, TripPlace } from './trip';

/** The tours whose places the builder offers, each with the side of the city it covers. */
const TOUR_AREAS: readonly (readonly [tourId: string, area: AreaId])[] = [
  ['pyramids-gem', 'giza'],
  ['pyramid-fields', 'south'],
  ['old-city', 'old-city'],
  ['museums-day', 'museums'],
];
const DAY_TRIP = 'alexandria-day';

export interface BuilderPlace extends TripPlace {
  readonly name: string;
  readonly photo?: CardPhoto;
  /** Absent for a day trip out of the city: it is off the map. */
  readonly at?: { readonly lat: number; readonly lng: number };
}

export interface MonthNormal {
  readonly name: string;
  readonly low: number;
  readonly high: number;
}

export interface TripData {
  readonly places: readonly BuilderPlace[];
  readonly months: readonly MonthNormal[];
  readonly climateUrl: string;
  readonly askPath: string;
}

const cityPlaces = (section: SectionCode): BuilderPlace[] => {
  const pages = new Map(listAttractions(section).map((place) => [place.id, place]));
  const tours = new Map(listTours(section).map((tour) => [tour.id, tour]));
  return TOUR_AREAS.flatMap(([tourId, area]) =>
    (tours.get(tourId)?.text.itinerary ?? []).flatMap((stop): BuilderPlace[] => {
      const page = pages.get(stop.attractionId ?? '');
      if (!page || !stop.minutes) return [];
      const photo = cardPhoto(page.id, section);
      return [
        {
          id: page.id,
          area,
          minutes: stop.minutes,
          name: page.text.name,
          ...(photo ? { photo } : {}),
          ...(hasPoint(page) ? { at: { lat: page.latitude, lng: page.longitude } } : {}),
        },
      ];
    }),
  );
};

const dayTrip = (section: SectionCode): BuilderPlace[] => {
  const tour = listTours(section).find((item) => item.id === DAY_TRIP);
  const name = tour?.text.itinerary.find((stop) => stop.kind === 'visit')?.name;
  if (!name) return [];
  const photo = cardPhoto(`tour:${DAY_TRIP}`, section);
  return [{ id: 'alexandria', area: 'alexandria', minutes: 0, wholeDay: true, name, ...(photo ? { photo } : {}) }];
};

/** Everything the trip builder chooses between, in the page's language. The browser adds nothing of its own. */
export const tripData = (section: SectionCode): TripData => {
  const month = new Intl.DateTimeFormat(SECTIONS[section].language, { month: 'long', timeZone: 'UTC' });
  const { normals, source } = cairoClimate();
  return {
    places: [...cityPlaces(section), ...dayTrip(section)],
    months: normals.map(([low, high], index) => ({ name: month.format(Date.UTC(2026, index, 1)), low, high })),
    climateUrl: source.url,
    askPath: pathFor(section, { type: 'planYourTrip' }),
  };
};
