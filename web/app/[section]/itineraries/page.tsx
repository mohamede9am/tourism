import { pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import {
  LinkList,
  ListingPage,
  listingMetadata,
  type ListingCopy,
  type SectionParams,
} from '@/components/listing-page';
import { listArticles, listItineraries } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';

const ROUTE: Route = { type: 'itinerariesIndex' };
/** Guides filed under this topic are the ones that help choose between the plans. */
const PLANNING_TOPIC = 'planning-guide';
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
  const guides = listArticles(section, 'guide')
    .filter((item) => item.topicIds.includes(PLANNING_TOPIC))
    .map((item) => ({
      key: item.id,
      title: item.text.title,
      path: pathFor(section, { type: 'guideArticle', slug: item.text.slug }),
      note: item.text.description,
    }));
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <LinkList items={items} />
      {guides.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">{dictionary(section).planningReading}</h2>
          <div className="mt-2">
            <LinkList items={guides} />
          </div>
        </section>
      )}
    </ListingPage>
  );
}
