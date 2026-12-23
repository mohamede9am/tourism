import type { Infographic } from '../types';
import { monuments } from './monuments';
import { attractions as sites } from './places';

type MapFigure = Extract<Infographic, { type: 'map' }>;

interface Stop {
  /** A place that has a page here: its coordinates are read from that page, so the figure and the map agree. */
  readonly id: string;
  readonly label: string;
  readonly note?: string;
}

interface MapSpec {
  readonly title: string;
  readonly stops: readonly Stop[];
  /** Lines between stops, by their position in `stops`. Each one is labelled with its straight-line length. */
  readonly routes: readonly (readonly [from: number, to: number])[];
  readonly caption: string;
}

const PLACES = [...sites, ...monuments];

const pointOf = (id: string): { lat: number; lng: number } => {
  const place = PLACES.find((item) => item.id === id);
  if (place?.latitude === undefined || place.longitude === undefined) throw new Error(`No coordinates for "${id}"`);
  return { lat: place.latitude, lng: place.longitude };
};

/** The line under a map drawn from our own points, in each language. */
export const MAP_NOTE = {
  en: 'Straight-line distances between the points on our map. By road it is longer.',
  ar: 'المسافات بخط مستقيم بين النقاط على خريطتنا، والطريق الفعلي أطول.',
} as const;

/** A map figure of places that have a page here, drawn from the same coordinates as their pages. */
export const mapOfPlaces = (spec: MapSpec): MapFigure => ({
  type: 'map',
  title: spec.title,
  caption: spec.caption,
  items: spec.stops.map((stop) => ({
    label: stop.label,
    ...pointOf(stop.id),
    ...(stop.note ? { note: stop.note } : {}),
  })),
  routes: spec.routes.map(([from, to]) => ({ from, to })),
});
