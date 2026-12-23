import { pathFor, type SectionCode } from '@siyaha/seo-core';
import type { CardItem } from './card-item';
import { placesCardPhoto } from './card-photo';
import { tourById, type listItineraries } from './content/repository';

type ItineraryView = ReturnType<typeof listItineraries>[number];

/** Every place an itinerary goes to, in the order its tours name them. */
export const itineraryPlaces = (section: SectionCode, item: ItineraryView): string[] =>
  item.dayTourIds.flatMap((id) => tourById(section, id)?.attractionIds ?? []);

/** Plans as cards. Each shows what it adds to the one before it, so five plans are not five times the pyramids. */
export const itineraryCards = (section: SectionCode, items: readonly ItineraryView[]): CardItem[] =>
  items.map((item) => {
    const last = item.dayTourIds.at(-1) ?? '';
    return {
      key: item.id,
      title: item.text.title,
      note: item.text.intro,
      path: pathFor(section, { type: 'itinerary', slug: item.text.slug }),
      photo: placesCardPhoto(section, [...(tourById(section, last)?.attractionIds ?? []), `tour:${last}`]),
    };
  });
