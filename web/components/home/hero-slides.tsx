import type { CSSProperties } from 'react';
import type { SectionCode } from '@siyaha/seo-core';
import { PhotoImage } from '@/components/photo';
import { leadPhotos } from '@/lib/content/images';
import { attractionsById } from '@/lib/content/repository';

/** The keyframes in globals.css are written for exactly this many slides. */
const SLIDES = 4;

/**
 * The places the tours go, one after another: four photos that cross-fade with a slow push-in, each named. It is
 * drawn with CSS alone, so it costs no JavaScript. The first photo is on screen from the first paint and loads
 * first; a visitor who asked for reduced motion sees that one photo, still.
 */
export function HeroSlides({
  section,
  placeIds,
  label,
}: {
  section: SectionCode;
  placeIds: readonly string[];
  label: string;
}) {
  const names = new Map(attractionsById(section, placeIds).map((place) => [place.id, place.text.name]));
  const slides = leadPhotos(placeIds).slice(0, SLIDES);
  if (slides.length < SLIDES) return null;
  return (
    <div
      role="group"
      aria-label={label}
      className="hero-slides relative aspect-[4/3] overflow-hidden rounded-2xl bg-line sm:aspect-[16/9] lg:aspect-[21/8]"
    >
      {slides.map(({ placeId, photo }, index) => (
        <figure
          key={photo.file}
          // Only the first photo is part of the first load. The others stay out of the page, and so unfetched,
          // until the page has finished loading (see `components/motion/figure-motion.tsx`).
          hidden={index > 0}
          className="hero-slide absolute inset-0"
          style={{ '--i': index } as CSSProperties}
        >
          <PhotoImage
            photo={photo}
            section={section}
            eager={index === 0}
            sizes="(min-width: 1200px) 1120px, 100vw"
            className="h-full w-full object-cover"
          />
          <figcaption className="absolute bottom-4 start-4 rounded-full bg-ink/75 px-4 py-1.5 text-sm font-medium text-paper">
            {names.get(placeId)}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
