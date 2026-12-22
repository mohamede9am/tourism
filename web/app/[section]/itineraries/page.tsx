import { pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import {
  LinkList,
  ListingPage,
  listingMetadata,
  type ListingCopy,
  type SectionParams,
} from '@/components/listing-page';
import { listItineraries } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';

const ROUTE: Route = { type: 'itinerariesIndex' };
const copy = (section: SectionCode): ListingCopy => {
  const t = dictionary(section);
  return { name: t.itineraries, title: t.itinerariesTitle, intro: t.itinerariesIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function ItinerariesPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const items = listItineraries(section).map((item) => ({
    key: item.id,
    title: item.text.title,
    path: pathFor(section, { type: 'itinerary', slug: item.text.slug }),
    note: item.text.intro,
  }));
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <LinkList items={items} />
    </ListingPage>
  );
}
