import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { leadPhotos, photoUrl } from '@/lib/content/images';
import { attractionsById } from '@/lib/content/repository';
import { PhotoStrip } from './photo';

/** The places of a tour, a day or an article as a row of photos, each named and linked to its own page. */
export function PlacePhotos({
  section,
  placeIds,
  label,
}: {
  section: SectionCode;
  placeIds: readonly string[];
  label: string;
}) {
  const places = new Map(attractionsById(section, placeIds).map((place) => [place.id, place]));
  const items = leadPhotos([...new Set(placeIds)]).flatMap(({ placeId, photo }) => {
    const place = places.get(placeId);
    return place
      ? [{ photo, label: place.text.name, href: pathFor(section, { type: 'attraction', slug: place.text.slug }) }]
      : [];
  });
  return <PhotoStrip items={items} section={section} label={label} />;
}

/** The same photos as addresses, for structured data. */
export const placeImageUrls = (placeIds: readonly string[]): string[] =>
  leadPhotos([...new Set(placeIds)]).map(({ photo }) => photoUrl(photo, 1920));
