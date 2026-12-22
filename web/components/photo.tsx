import type { SectionCode } from '@siyaha/seo-core';
import { PHOTO_WIDTHS, altOf, licenceUrl, photoPage, photoUrl, type Photo } from '@/lib/content/images';
import { dictionary } from '@/lib/i18n';

const srcSet = (photo: Photo): string => PHOTO_WIDTHS.map((width) => `${photoUrl(photo, width)} ${width}w`).join(', ');

interface ImageProps {
  readonly photo: Photo;
  readonly section: SectionCode;
  /** How wide the picture is shown, for the browser to pick the smallest file that fills it. */
  readonly sizes: string;
  /** Only for the one picture at the top of a page, which should not wait. */
  readonly eager?: boolean;
  readonly className?: string;
}

/** The picture alone. Width and height are set, so the page does not move when it arrives. */
export function PhotoImage({ photo, section, sizes, eager = false, className }: ImageProps) {
  return (
    <img
      src={photoUrl(photo, 960)}
      srcSet={srcSet(photo)}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={altOf(photo, section)}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  );
}

/** Who took the photo and under which licence, linked to both. The licences ask for exactly this. */
export function PhotoCredit({ photo, section }: { photo: Photo; section: SectionCode }) {
  const t = dictionary(section);
  return (
    <small className="block text-xs text-muted">
      {t.photoBy}{' '}
      <a href={photoPage(photo)} rel="noopener nofollow" className="underline underline-offset-2">
        <bdi>{photo.author}</bdi>
      </a>
      {' · '}
      <a href={licenceUrl(photo)} rel="noopener nofollow license" className="underline underline-offset-2">
        <bdi dir="ltr">{photo.licence}</bdi>
      </a>
    </small>
  );
}

/** One photo with its caption and credit: the picture at the top of a place or an article. */
export function PhotoFigure({ photo, section, eager }: { photo: Photo; section: SectionCode; eager?: boolean }) {
  return (
    <figure className="mt-6">
      <PhotoImage
        photo={photo}
        section={section}
        eager={eager ?? false}
        sizes="(min-width: 768px) 720px, 100vw"
        className="aspect-[3/2] w-full rounded-xl bg-line object-cover"
      />
      <figcaption className="mt-2 text-sm text-muted">
        {altOf(photo, section)}
        <PhotoCredit photo={photo} section={section} />
      </figcaption>
    </figure>
  );
}

export interface StripItem {
  readonly photo: Photo;
  /** A line under the picture instead of its description: the place's name, usually. */
  readonly label?: string;
  readonly href?: string;
}

/**
 * A row of photos to swipe through. It scrolls and snaps with CSS alone, so it costs no JavaScript, works with the
 * keyboard and follows the page's direction in Arabic.
 */
export function PhotoStrip({
  items,
  section,
  label,
}: {
  items: readonly StripItem[];
  section: SectionCode;
  label: string;
}) {
  if (items.length === 0) return null;
  return (
    <ul
      aria-label={label}
      tabIndex={0}
      className="photo-strip -mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3"
    >
      {items.map(({ photo, label: name, href }) => (
        <li key={photo.file} className="w-[82%] shrink-0 snap-center sm:w-[46%] lg:w-[31%]">
          <figure>
            <PhotoImage
              photo={photo}
              section={section}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 82vw"
              className="aspect-[4/3] w-full rounded-xl bg-line object-cover"
            />
            <figcaption className="mt-2 text-sm">
              {href ? (
                <a href={href} className="font-medium underline-offset-4 hover:underline">
                  {name}
                </a>
              ) : (
                <span className="text-muted">{name ?? altOf(photo, section)}</span>
              )}
              <PhotoCredit photo={photo} section={section} />
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
