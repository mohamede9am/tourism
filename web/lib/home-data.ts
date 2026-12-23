import { SECTIONS, pathFor, type SectionCode } from '@siyaha/seo-core';
import { PHOTO_WIDTHS, altOf, leadPhoto, photoUrl } from './content/images';
import {
  cairoClimate,
  listArticles,
  listAttractions,
  listItineraries,
  listMapThemes,
  listTours,
} from './content/repository';
import { tourCardData, type CardPhoto } from './tour-card';

/**
 * What the home page's interactive blocks show, built on the server in the page's language. The blocks in the
 * browser only choose between things that are already here, so nothing they show is fetched or made up later.
 */
export interface PlannerDay {
  readonly id: string;
  readonly title: string;
  readonly path: string;
  readonly durationText: string;
  readonly stops: readonly string[];
  readonly photo?: CardPhoto;
}
export interface PlannerPlan {
  readonly days: number;
  readonly name: string;
  readonly path: string;
}
export interface PlannerMonth {
  readonly name: string;
  readonly low: number;
  readonly high: number;
}
export interface PlannerData {
  /** The days in the order they are added: the plan for N days is the first N of them. */
  readonly days: readonly PlannerDay[];
  readonly plans: readonly PlannerPlan[];
  readonly months: readonly PlannerMonth[];
  readonly climateSource: { readonly label: string; readonly url: string };
  readonly askPath: string;
}

export const plannerData = (section: SectionCode): PlannerData | null => {
  const itineraries = [...listItineraries(section)].sort((a, b) => a.dayTourIds.length - b.dayTourIds.length);
  const longest = itineraries.at(-1);
  if (!longest) return null;
  const tours = listTours(section);
  const days = longest.dayTourIds.flatMap((id): PlannerDay[] => {
    const tour = tours.find((item) => item.id === id);
    if (!tour) return [];
    const card = tourCardData(section, tour);
    return [
      {
        id,
        title: card.title,
        path: card.path,
        durationText: card.durationText,
        stops: card.stops,
        ...(card.photo ? { photo: card.photo } : {}),
      },
    ];
  });
  const monthName = new Intl.DateTimeFormat(SECTIONS[section].language, { month: 'long', timeZone: 'UTC' });
  const { normals, source } = cairoClimate();
  return {
    days,
    plans: itineraries
      .filter((item) => item.dayTourIds.length <= days.length)
      .map((item) => ({
        days: item.dayTourIds.length,
        name: item.text.name,
        path: pathFor(section, { type: 'itinerary', slug: item.text.slug }),
      })),
    months: normals.map(([low, high], index) => ({
      name: monthName.format(new Date(Date.UTC(2026, index, 1))),
      low,
      high,
    })),
    climateSource: {
      label: SECTIONS[section].dir === 'rtl' ? (source.labelAr ?? source.label) : source.label,
      url: source.url,
    },
    askPath: pathFor(section, { type: 'planYourTrip' }),
  };
};

export interface ExplorerPlace {
  readonly id: string;
  readonly name: string;
  readonly path: string;
  readonly photo?: CardPhoto;
}
export interface ExplorerTheme {
  readonly id: string;
  readonly name: string;
  readonly intro: string;
  readonly mapPath: string;
  readonly places: readonly ExplorerPlace[];
}

const tilePhoto = (placeId: string, section: SectionCode): CardPhoto | undefined => {
  const photo = leadPhoto(placeId);
  if (!photo) return undefined;
  return {
    src: photoUrl(photo, 480),
    srcSet: PHOTO_WIDTHS.map((width) => `${photoUrl(photo, width)} ${width}w`).join(', '),
    alt: altOf(photo, section),
    width: photo.width,
    height: photo.height,
  };
};

/** The theme's introduction was written for its map page; its first sentence is the part that is true anywhere. */
const firstSentence = (text: string): string => {
  const end = text.indexOf('. ');
  return end === -1 ? text : text.slice(0, end + 1);
};

/** The map's themes, each with its places. A place with a photo comes before one without. */
export const explorerThemes = (section: SectionCode): ExplorerTheme[] =>
  listMapThemes(section).map((theme) => {
    const places = listAttractions(section, { themeId: theme.id }).map((place): ExplorerPlace => {
      const photo = tilePhoto(place.id, section);
      return {
        id: place.id,
        name: place.text.name,
        path: pathFor(section, { type: 'attraction', slug: place.text.slug }),
        ...(photo ? { photo } : {}),
      };
    });
    return {
      id: theme.id,
      name: theme.text.name,
      intro: firstSentence(theme.text.intro),
      mapPath: pathFor(section, { type: 'mapTheme', slug: theme.text.slug }),
      places: [...places.filter((place) => place.photo), ...places.filter((place) => !place.photo)],
    };
  });

export interface HomeQuestion {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly path: string;
}

/** The questions people ask before they book a flight, each with the opening answer of the guide that covers it. */
export const homeQuestions = (section: SectionCode, articleIds: readonly string[]): HomeQuestion[] => {
  const guides = listArticles(section, 'guide');
  return articleIds.flatMap((id) => {
    const item = guides.find((guide) => guide.id === id);
    if (!item) return [];
    return [
      {
        id,
        question: item.text.title,
        answer: item.text.answer,
        path: pathFor(section, { type: 'guideArticle', slug: item.text.slug }),
      },
    ];
  });
};
