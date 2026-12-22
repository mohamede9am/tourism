import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { PlaceMap } from '@/components/map/place-map';
import { attractionsById, type tourById } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';

type TourView = NonNullable<ReturnType<typeof tourById>>;

/** One day of an itinerary: the tour that fills it, its stops on a map, and the way to the tour's own page. */
export function ItineraryDay({ section, tour, day }: { section: SectionCode; tour: TourView; day: number }) {
  const t = dictionary(section);
  const places = attractionsById(section, tour.attractionIds);
  return (
    <section className="mt-12 border-t border-line pt-8">
      <p className="text-sm font-medium text-accent">
        {t.day} {day}
      </p>
      <h2 className="mt-1 text-2xl font-semibold">{tour.text.title}</h2>
      <p className="mt-3 max-w-prose text-muted">{tour.text.summary}</p>
      <p className="mt-2 text-sm text-muted">
        {tour.durationHours} {t.hours}
      </p>
      {places.length > 0 && (
        <div className="mt-6">
          <PlaceMap section={section} places={places} route label={tour.text.title} />
        </div>
      )}
      <p className="mt-6">
        <Link
          href={pathFor(section, { type: 'tour', slug: tour.text.slug })}
          className="font-medium text-accent underline underline-offset-4"
        >
          {t.itineraryDayTour}
        </Link>
      </p>
    </section>
  );
}
