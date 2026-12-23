import { allContent } from '@/lib/content/repository';
import type { Attraction, Package, SourceLink, Tour } from '@/lib/content/types';

/** One thing to send to the API: where it goes, what it is called, and its body. */
export interface ImportItem {
  readonly path: string;
  readonly name: string;
  readonly body: object;
}

const tourBody = ({ id, t, updatedAt: _updated, ...tour }: Tour) => {
  void _updated;
  return { ...tour, ref: id, status: 'published', texts: t };
};

const placeBody = (place: Attraction) => ({
  ref: place.id,
  status: 'published',
  ...(place.latitude === undefined ? {} : { latitude: place.latitude, longitude: place.longitude }),
  themeIds: place.themeIds,
  sources: (Object.values(place.sources)[0] as readonly SourceLink[] | undefined)?.map(({ label, labelAr, url }) => ({
    label,
    labelAr,
    url,
  })),
  texts: Object.fromEntries(
    Object.entries(place.t).map(([section, { slug, name, title, summary }]) => [
      section,
      { slug, name, title, summary },
    ]),
  ),
});

const packageBody = ({ id, t, updatedAt: _updated, tourIds: _tours, ...item }: Package) => {
  void [_updated, _tours];
  return { ...item, ref: id, status: 'published', texts: t };
};

/**
 * Everything the site publishes today, ready for the catalogue. Tours and places go first, because packages and
 * articles name them. An article keeps its own dates: moving it is not writing it.
 */
export const importItems = (): ImportItem[] => {
  const { tours, attractions, packages, articles } = allContent();
  return [
    ...tours.map((tour) => ({ path: 'catalog/tours', name: tour.id, body: tourBody(tour) })),
    ...attractions.map((place) => ({ path: 'catalog/attractions', name: place.id, body: placeBody(place) })),
    ...packages.map((item) => ({ path: 'packages', name: item.id, body: packageBody(item) })),
    ...articles.map(({ id, t, updatedAt, ...article }) => ({
      path: 'content/articles',
      name: id,
      body: { ...article, ref: id, status: 'published', contentUpdatedAt: updatedAt, texts: t },
    })),
  ];
};
