import { pathFor, type Route } from '@siyaha/seo-core';
import {
  LinkList,
  ListingPage,
  listingMetadata,
  type ListingCopy,
  type SectionParams,
} from '@/components/listing-page';
import { listAttractions } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';

const ROUTE: Route = { type: 'attractionsIndex' };
const copy = (section: Parameters<typeof dictionary>[0]): ListingCopy => {
  const t = dictionary(section);
  return { name: t.attractions, title: t.attractionsTitle, intro: t.attractionsIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function IndexPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const items = listAttractions(section).map((item) => ({
    key: item.id,
    title: item.text.title,
    path: pathFor(section, { type: 'attraction', slug: item.text.slug }),
  }));
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <LinkList items={items} />
    </ListingPage>
  );
}
