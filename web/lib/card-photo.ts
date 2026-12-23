import type { SectionCode } from '@siyaha/seo-core';
import { PHOTO_WIDTHS, altOf, leadPhoto, photoUrl, type Photo } from './content/images';

export interface CardPhoto {
  readonly src: string;
  readonly srcSet: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/** A photo as plain data, for blocks that are drawn in the browser. */
export const photoCard = (photo: Photo, section: SectionCode): CardPhoto => ({
  src: photoUrl(photo, 480),
  srcSet: PHOTO_WIDTHS.map((width) => `${photoUrl(photo, width)} ${width}w`).join(', '),
  alt: altOf(photo, section),
  width: photo.width,
  height: photo.height,
});

/** A page's first photo in the same form. */
export const cardPhoto = (pageId: string, section: SectionCode): CardPhoto | undefined => {
  const photo = leadPhoto(pageId);
  return photo ? photoCard(photo, section) : undefined;
};

/** The first photo among several places, for a card about all of them. */
export const placesCardPhoto = (section: SectionCode, placeIds: readonly string[]): CardPhoto | undefined => {
  const id = placeIds.find((placeId) => leadPhoto(placeId));
  return id ? cardPhoto(id, section) : undefined;
};
