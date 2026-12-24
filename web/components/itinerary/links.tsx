import { type SectionCode } from '@siyaha/seo-core';
import { LinkCards } from '@/components/link-cards';
import { itineraryCards } from '@/lib/itinerary-cards';
import { listItineraries } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';

interface ItineraryLinksProps {
  readonly section: SectionCode;
  readonly tourId?: string;
  /** At most this many. All of them when left out. */
  readonly limit?: number;
}

/** The day-by-day plans that include one tour, or all of them when no tour is given. Renders nothing when empty. */
export function ItineraryLinks({ section, tourId, limit }: ItineraryLinksProps) {
  const t = dictionary(section);
  const items = listItineraries(section)
    .filter((item) => !tourId || item.dayTourIds.includes(tourId))
    .slice(0, limit);
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{tourId ? t.itinerariesWithTour : t.itinerariesTitle}</h2>
      <div className="mt-4">
        <LinkCards items={itineraryCards(section, items)} compact />
      </div>
    </section>
  );
}
