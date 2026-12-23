import { ItineraryLinks } from '@/components/itinerary/links';
import { pathFor, type Route } from '@siyaha/seo-core';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { LinkCards } from '@/components/link-cards';
import { MakeItYours } from '@/components/trip/make-it-yours';
import { placesCardPhoto } from '@/lib/card-photo';
import { listPackages, tourById } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';

const ROUTE: Route = { type: 'packages' };
const copy = (section: Parameters<typeof dictionary>[0]): ListingCopy => {
  const t = dictionary(section);
  return { name: t.packages, title: t.packagesTitle, intro: t.packagesIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function IndexPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const items = listPackages(section).map((item) => ({
    key: item.id,
    title: item.text.title,
    note: `${item.days} ${dictionary(section).days} · ${item.nights} ${dictionary(section).nights}. ${item.text.summary}`,
    photo: placesCardPhoto(
      section,
      item.tourIds.flatMap((id) => tourById(section, id)?.attractionIds ?? []),
    ),
    path: pathFor(section, { type: 'package', slug: item.text.slug }),
  }));
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <LinkCards items={items} stack />
      <MakeItYours section={section} placeIds={[]} />
      <ItineraryLinks section={section} />
    </ListingPage>
  );
}
