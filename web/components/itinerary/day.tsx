import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { PlaceMap } from '@/components/map/place-map';
import { attractionsById, type tourById } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';

type TourView = NonNullable<ReturnType<typeof tourById>>;

/**
 * One day of an itinerary: the tour that fills it, its stops on a map, and the way to the tour's own page. It has no
 * number, because the visitor takes the days in any order.
 */
export function ItineraryDay({ section, tour }: { section: SectionCode; tour: TourView }) {
  const t = dictionary(section);
  const places = attractionsById(section, tour.attractionIds);
  return (
    <section className="mt-12 border-t border-line pt-8">
      <h2 className="text-2xl font-semibold">{tour.text.title}</h2>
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
          className="inline-block py-2.5 font-medium text-accent underline underline-offset-4"
        >
          {t.itineraryDayTour}
        </Link>
      </p>
    </section>
  );
}
