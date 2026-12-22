import type { Route } from '@siyaha/seo-core';
import { TourCard } from '@/components/blocks';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { listTours } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';

const ROUTE: Route = { type: 'toursIndex' };
const copy = (section: Parameters<typeof dictionary>[0]): ListingCopy => {
  const t = dictionary(section);
  return { name: t.tours, title: t.toursTitle, intro: t.toursIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function ToursIndexPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {listTours(section).map((tour) => (
          <TourCard key={tour.id} section={section} tour={tour} />
        ))}
      </div>
    </ListingPage>
  );
}
