import type { CSSProperties } from 'react';
import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import type { ItineraryStop } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';

interface DayPreviewProps {
  readonly section: SectionCode;
  readonly tour: { readonly text: { slug: string; title: string; itinerary: readonly ItineraryStop[] } };
}

/**
 * The home page opens with a real day: the hours of one tour. It shows what is being sold more exactly than a
 * slogan would, and it is the same data the tour page shows.
 */
export function DayPreview({ section, tour }: DayPreviewProps) {
  const t = dictionary(section);
  const stops = tour.text.itinerary.filter((stop) => stop.time);
  if (stops.length === 0) return null;
  return (
    <aside className="rounded-2xl border border-line bg-paper p-6 shadow-[0_18px_40px_-28px_rgb(var(--ink)/0.45)] sm:p-7">
      <p className="text-sm text-muted">{t.dayPreview}</p>
      <p className="mt-1 text-lg font-semibold leading-snug">{tour.text.title}</p>
      <ol className="mt-5">
        {stops.map((stop, index) => (
          <li
            key={`${stop.time}-${stop.name}`}
            className="load-seq grid grid-cols-[3.25rem_1fr] gap-x-3"
            style={{ '--i': index } as CSSProperties}
          >
            <time className="pt-0.5 text-sm tabular-nums text-muted" dir="ltr">
              {stop.time}
            </time>
            <div className="relative border-s border-line pb-4 ps-5 [li:last-child_&]:pb-0">
              <span
                aria-hidden="true"
                className={`absolute -start-[5px] top-2 h-2.5 w-2.5 rounded-full ${
                  stop.kind === 'visit' ? 'bg-accent' : 'border border-muted bg-paper'
                }`}
              />
              <span className={stop.kind === 'visit' ? 'font-semibold' : 'text-muted'}>{stop.name}</span>
            </div>
          </li>
        ))}
      </ol>
      <Link
        href={pathFor(section, { type: 'tour', slug: tour.text.slug })}
        className="mt-6 inline-flex font-medium text-accent underline underline-offset-4"
      >
        {t.viewTour}
      </Link>
    </aside>
  );
}
