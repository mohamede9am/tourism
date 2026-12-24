import Link from 'next/link';
import type { TourCardData } from '@/lib/tour-card';

const STAR = 'M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z';

function Rating({ rating }: { rating: TourCardData['rating'] }) {
  if (!rating) return null;
  return (
    <li className="flex items-center gap-1" aria-label={rating.label}>
      <svg viewBox="0 0 20 20" className="h-4 w-4 text-gold" aria-hidden="true">
        <path d={STAR} fill="currentColor" />
      </svg>
      <span aria-hidden="true">{rating.value}</span>
    </li>
  );
}

interface TourCardProps {
  readonly tour: TourCardData;
  /** The card's title is a heading of the list it sits in: h2 on a listing page, h3 under a section title. */
  readonly level?: 'h2' | 'h3';
  /** Only for cards at the very top of a page. */
  readonly eager?: boolean;
  /** What the card says about the day the visitor picked. */
  readonly note?: string | undefined;
}

/**
 * A tour as a card: the place it goes, what it is, how long it takes and what it costs. No hooks, so a server page
 * draws it as HTML and the filter draws the same card in the browser. The whole card is one link target by its title.
 */
export function TourCard({ tour, level: Heading = 'h3', eager = false, note }: TourCardProps) {
  return (
    <article className="lift group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-paper">
      {tour.photo && (
        <div className="aspect-[3/2] overflow-hidden bg-line">
          <img
            src={tour.photo.src}
            srcSet={tour.photo.srcSet}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            width={tour.photo.width}
            height={tour.photo.height}
            alt={tour.photo.alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>
      )}
      {!tour.photo && tour.stops.length > 0 && (
        <div className="flex aspect-[3/2] items-center bg-canvas px-7">
          <ol className="space-y-2.5 border-s-2 border-accent/40 ps-5 text-sm font-medium">
            {tour.stops.map((name) => (
              <li key={name} className="relative">
                <span className="absolute -start-[1.72rem] top-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ol>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Heading className="text-lg font-semibold leading-snug">
          <Link href={tour.path} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
            {tour.title}
          </Link>
        </Heading>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted">{tour.summary}</p>
        <ul className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-sm">
          <li className="font-medium">{tour.durationText}</li>
          <Rating rating={tour.rating} />
          {tour.onlineText && <li className="text-accent">{tour.onlineText}</li>}
        </ul>
        <p className={tour.priceMinor === undefined ? 'text-sm text-muted' : 'font-semibold'}>{tour.priceText}</p>
        {note && <p className="rounded-lg bg-accent/10 px-3 py-2 text-sm font-medium">{note}</p>}
      </div>
    </article>
  );
}
