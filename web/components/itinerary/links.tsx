import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { LinkList } from '@/components/listing-page';
import { listItineraries } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';

/** The day-by-day plans that include one tour, or all of them when no tour is given. Renders nothing when empty. */
export function ItineraryLinks({ section, tourId }: { section: SectionCode; tourId?: string }) {
  const t = dictionary(section);
  const items = listItineraries(section)
    .filter((item) => !tourId || item.dayTourIds.includes(tourId))
    .map((item) => ({
      key: item.id,
      title: item.text.title,
      path: pathFor(section, { type: 'itinerary', slug: item.text.slug }),
    }));
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{tourId ? t.itinerariesWithTour : t.itinerariesTitle}</h2>
      <div className="mt-2">
        <LinkList items={items} />
      </div>
    </section>
  );
}
