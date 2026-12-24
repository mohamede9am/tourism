import type { Attraction, PerSection, Tour } from './types';
import { PLACES_GIZA_DE } from './seed/german-places-giza';
import { PLACES_MUSEUMS_DE } from './seed/german-places-museums';
import { PLACES_OLD_CITY_DE } from './seed/german-places-old-city';
import { TOURS_DE } from './seed/german-tours';
import type { PlaceText } from './seed/place-kit';

/** A place page in German: its short words and its long text together. */
export interface GermanPlace extends PlaceText {
  readonly slug: string;
  readonly name: string;
  readonly summary: string;
}

/** One item with its text in each section. */
interface Worded<X> {
  readonly id: string;
  readonly t: PerSection<X>;
}

/**
 * The German texts, joined on by id after the catalogue's version of an item is chosen, so copying the site's
 * content into the dashboard cannot lose them. German typed in the dashboard later wins over the text here.
 */
const joined = <X, T extends Worded<X>>(items: readonly T[], textOf: (item: T) => X | undefined): readonly T[] =>
  items.map((item) => {
    const de = item.t.de ?? textOf(item);
    return de ? { ...item, t: { ...item.t, de } } : item;
  });

/** For the kinds whose German text is written whole, under the item's id. */
export const withGerman = <X, T extends Worded<X>>(items: readonly T[], texts: Readonly<Record<string, X>>) =>
  joined<X, T>(items, (item) => texts[item.id]);

/** The day's times and places are the tour's. A stop added in the dashboard hides the German until it is written. */
const tourText = (tour: Tour): Tour['t']['de'] | undefined => {
  const german = TOURS_DE[tour.id];
  const stops = tour.t.en?.itinerary;
  if (!german || !stops || stops.length !== german.stops.length) return undefined;
  const { stops: words, ...text } = german;
  const itinerary = stops.map((stop, index) => {
    const [name, description] = words[index] ?? [stop.name, stop.description];
    return { ...stop, name, description };
  });
  return { ...text, itinerary };
};

const PLACES = { ...PLACES_GIZA_DE, ...PLACES_MUSEUMS_DE, ...PLACES_OLD_CITY_DE };

const placeText = ({ id }: Attraction): Attraction['t']['de'] | undefined => {
  const page: GermanPlace | undefined = PLACES[id];
  return (
    page && {
      ...page,
      facts: page.facts.map(([label, value]) => ({ label, value })),
      faq: page.faq.map(([question, answer]) => ({ question, answer })),
    }
  );
};

export const toursWithGerman = (items: readonly Tour[]): readonly Tour[] => joined(items, tourText);

/** A place's sources are the same pages in every language. */
export const placesWithGerman = (items: readonly Attraction[]): readonly Attraction[] =>
  joined(items, placeText).map((place) =>
    place.t.de && !place.sources.de && place.sources.en
      ? { ...place, sources: { ...place.sources, de: place.sources.en } }
      : place,
  );
