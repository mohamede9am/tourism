import { pathFor, type SectionCode } from '@siyaha/seo-core';
import type { GalleryItem } from '@/components/gallery';
import { photosOf } from '@/lib/content/images';
import { attractionsById } from '@/lib/content/repository';

/** The most pictures the slider at the top holds; the rest are placed between the sections further down. */
const GALLERY_MAX = 6;

/**
 * Every photo of the places an article is about, each named and linked to its place. They are dealt in rounds, one
 * photo of each place before the second of any, so an article about five places opens with five different places.
 */
export const articlePhotos = (section: SectionCode, placeIds: readonly string[], articleId?: string) => {
  // An article's own pictures, filed under `article:` and its id, open the slider; its places' pictures follow.
  const own: GalleryItem[] = articleId ? photosOf(`article:${articleId}`).map((photo) => ({ photo })) : [];
  const places = attractionsById(section, [...new Set(placeIds)]);
  const stacks = places.map((place) => ({
    name: place.text.name,
    href: pathFor(section, { type: 'attraction', slug: place.text.slug }),
    photos: photosOf(place.id),
  }));
  const rounds = Math.max(0, ...stacks.map((stack) => stack.photos.length));
  const dealt: GalleryItem[] = [...own];
  for (let round = 0; round < rounds; round += 1) {
    for (const stack of stacks) {
      const photo = stack.photos[round];
      if (photo) dealt.push({ photo, name: stack.name, href: stack.href });
    }
  }
  // The cover may be a place's own photo too: it is shown once, first, with the place's name when it has one.
  const once = [...new Map(dealt.map((item) => [item.photo.file, item])).values()];
  return { gallery: once.slice(0, GALLERY_MAX), breaks: once.slice(GALLERY_MAX) };
};
