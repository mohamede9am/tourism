import type { SectionCode } from '@siyaha/seo-core';
import { altOf, type Photo } from '@/lib/content/images';
import { GalleryNav } from './gallery-nav';
import { PhotoImage } from './photo';

export interface GalleryItem {
  readonly photo: Photo;
  /** The place in the picture, as a link to its page. */
  readonly name?: string;
  readonly href?: string;
}

interface GalleryProps {
  readonly items: readonly GalleryItem[];
  readonly section: SectionCode;
  readonly label: string;
  readonly previous: string;
  readonly next: string;
  /** False when the page's opening already shows its main picture. */
  readonly eager?: boolean;
}

/**
 * Photos one at a time, as wide as the text. The list scrolls and snaps with CSS, so it can be swiped and tabbed to
 * with no script at all; the arrows and the count are a small layer on top. The first picture is the page's main
 * image and loads at once, the rest when they are scrolled to.
 */
export function Gallery({ items, section, label, previous, next, eager = true }: GalleryProps) {
  if (items.length === 0) return null;
  return (
    <div className="relative mt-6" data-gallery>
      <ul
        aria-label={label}
        tabIndex={0}
        className="photo-strip flex snap-x snap-mandatory overflow-x-auto rounded-xl [scrollbar-width:none]"
      >
        {items.map(({ photo, name, href }, index) => (
          <li key={photo.file} className="w-full shrink-0 snap-center">
            <figure>
              <PhotoImage
                photo={photo}
                section={section}
                eager={eager && index === 0}
                sizes="(min-width: 768px) 720px, 100vw"
                className="aspect-[4/3] w-full bg-line object-cover sm:aspect-[16/10]"
              />
              <figcaption className="mt-2 text-sm text-muted">
                {name && href ? (
                  <a href={href} className="font-medium text-ink underline-offset-4 hover:underline">
                    {name}
                  </a>
                ) : null}
                {name && href ? ' · ' : ''}
                {altOf(photo, section)}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {items.length > 1 && <GalleryNav count={items.length} previous={previous} next={next} />}
    </div>
  );
}
