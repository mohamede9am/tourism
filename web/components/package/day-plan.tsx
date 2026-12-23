import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { PlaceMap, type MappedPlace } from '@/components/map/place-map';
import type { ItineraryStop } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';

export interface PackageDay {
  readonly title: string;
  readonly description: string;
  /** The tour run that day, with the places it visits. Absent on arrival, departure and free days. */
  readonly tour?: {
    readonly slug: string;
    readonly title: string;
    readonly stops: readonly ItineraryStop[];
    readonly places: readonly MappedPlace[];
  };
}

function DayTour({ section, tour }: { section: SectionCode; tour: NonNullable<PackageDay['tour']> }) {
  const t = dictionary(section);
  const byId = new Map(tour.places.map((place) => [place.id, place]));
  const route = tour.stops.flatMap((stop) => byId.get(stop.attractionId ?? '') ?? []);
  return (
    <div className="mt-4">
      <ul className="space-y-1.5 text-sm">
        {tour.stops.map((stop) => (
          <li key={`${stop.time ?? ''}-${stop.name}`} className="grid grid-cols-[3.25rem_1fr] gap-3">
            <time className="tabular-nums text-muted" dir="ltr">
              {stop.time ?? ''}
            </time>
            <span>{stop.name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm">
        <Link href={pathFor(section, { type: 'tour', slug: tour.slug })} className="underline underline-offset-4">
          {t.dayDetails}: {tour.title}
        </Link>
      </p>
      {route.length > 0 && (
        <div className="mt-4">
          <PlaceMap section={section} places={route} route list={false} label={tour.title} />
        </div>
      )}
    </div>
  );
}

/** A package day by day. A day with a tour shows its hours and its route on a map. */
export function DayPlan({ section, days }: { section: SectionCode; days: readonly PackageDay[] }) {
  const t = dictionary(section);
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{t.itinerary}</h2>
      <ol className="mt-4 space-y-4">
        {days.map((day, index) => (
          <li key={day.title} className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
            <p className="text-sm font-medium text-accent">
              {t.day} {index + 1}
            </p>
            <h3 className="mt-1 text-lg font-semibold">{day.title}</h3>
            <p className="mt-1 text-muted">{day.description}</p>
            {day.tour && <DayTour section={section} tour={day.tour} />}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-muted">{t.timesNote}</p>
    </section>
  );
}
