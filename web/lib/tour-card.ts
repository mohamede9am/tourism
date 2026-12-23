import { SECTIONS, pathFor, type SectionCode } from '@siyaha/seo-core';
import { bookableTour } from './booking/bookable';
import { formatUsd } from './booking/dates';
import { PHOTO_WIDTHS, altOf, leadPhoto, leadPhotos, photoUrl } from './content/images';
import { ratingOf, reviewsOf } from './content/reviews';
import type { Tour, TourText } from './content/types';
import { dictionary } from './i18n';

export interface CardPhoto {
  readonly src: string;
  readonly srcSet: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/**
 * Everything a tour card shows, already in the page's language. Built on the server, so the card itself is plain
 * markup that a server page and the filter in the browser can both draw.
 */
export interface TourCardData {
  readonly id: string;
  readonly title: string;
  readonly path: string;
  readonly summary: string;
  readonly hours: number;
  readonly categoryIds: readonly string[];
  readonly guideLanguages: readonly string[];
  readonly durationText: string;
  /** Undefined until the tour has a real price. */
  readonly priceMinor?: number | undefined;
  readonly priceText: string;
  /** Set when the tour is booked and paid for on the site. */
  readonly onlineText?: string;
  /** Set only when travellers have reviewed the tour. */
  readonly rating?: { readonly value: string; readonly label: string };
  readonly photo?: CardPhoto;
  /** The places the day visits, in order: drawn as a small route when the tour has no photo yet. */
  readonly stops: readonly string[];
}

type TourView = Tour & { text: TourText };

const MAX_STOPS = 4;

const photoOf = (tour: TourView, section: SectionCode): CardPhoto | undefined => {
  // The first place it visits that has a photo; a tour with no place pages yet may have photos of its own.
  const photo = leadPhotos(tour.attractionIds)[0]?.photo ?? leadPhoto(`tour:${tour.id}`);
  if (!photo) return undefined;
  return {
    src: photoUrl(photo, 480),
    srcSet: PHOTO_WIDTHS.map((width) => `${photoUrl(photo, width)} ${width}w`).join(', '),
    alt: altOf(photo, section),
    width: photo.width,
    height: photo.height,
  };
};

const ratingText = (tour: TourView, section: SectionCode): TourCardData['rating'] => {
  const rating = ratingOf(reviewsOf(tour.id));
  if (!rating) return undefined;
  const t = dictionary(section);
  const value = new Intl.NumberFormat(SECTIONS[section].language, { maximumFractionDigits: 1 }).format(rating.value);
  return {
    value,
    label: `${t.outOfFive.replace('{value}', value)} · ${t.reviewsCount.replace('{count}', String(rating.count))}`,
  };
};

export const tourCardData = (section: SectionCode, tour: TourView): TourCardData => {
  const t = dictionary(section);
  const online = bookableTour(tour.id);
  // A tour booked online shows the price its schedule charges; any other shows the price the catalogue gives it.
  const priceMinor = online?.fromMinor ?? tour.fromPriceMinor;
  const photo = photoOf(tour, section);
  const rating = ratingText(tour, section);
  return {
    id: tour.id,
    title: tour.text.title,
    path: pathFor(section, { type: 'tour', slug: tour.text.slug }),
    summary: tour.text.summary,
    hours: tour.durationHours,
    categoryIds: tour.categoryIds,
    guideLanguages: tour.guideLanguages,
    durationText: `${tour.durationHours} ${t.hours}`,
    priceMinor,
    priceText: priceMinor === undefined ? t.askPrice : `${t.priceFrom} ${formatUsd(priceMinor)} ${t.perPerson}`,
    ...(online ? { onlineText: t.cardOnline } : {}),
    ...(rating ? { rating } : {}),
    ...(photo ? { photo } : {}),
    stops: tour.text.itinerary
      .filter((stop) => stop.kind === 'visit')
      .map((stop) => stop.name)
      .slice(0, MAX_STOPS),
  };
};
