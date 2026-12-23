import { type Route, type SectionCode } from '@siyaha/seo-core';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { LinkCards } from '@/components/link-cards';
import { MakeItYours } from '@/components/trip/make-it-yours';
import { articleCard } from '@/lib/article-cards';
import { itineraryCards } from '@/lib/itinerary-cards';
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
  const guides = listArticles(section, 'guide').filter((item) => item.topicIds.includes(PLANNING_TOPIC));
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <LinkCards items={itineraryCards(section, listItineraries(section))} />
      <MakeItYours section={section} placeIds={[]} />
      {guides.length > 0 && (
        <section className="mt-12">
          <h2 className="home-title">{dictionary(section).planningReading}</h2>
          <div className="mt-5">
            <LinkCards items={guides.map((item) => articleCard(section, item))} />
          </div>
        </section>
      )}
    </ListingPage>
  );
}
