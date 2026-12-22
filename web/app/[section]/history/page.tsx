import { pathFor, type Route } from '@siyaha/seo-core';
import {
  LinkList,
  ListingPage,
  listingMetadata,
  type ListingCopy,
  type SectionParams,
} from '@/components/listing-page';
import { TopicLinks } from '@/components/topic-page';
import { listArticles } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';

const ROUTE: Route = { type: 'historyIndex' };
const copy = (section: Parameters<typeof dictionary>[0]): ListingCopy => {
  const t = dictionary(section);
  return { name: t.history, title: t.historyTitle, intro: t.historyIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function IndexPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const items = listArticles(section, 'history').map((item) => ({
    key: item.id,
    title: item.text.title,
    note: item.text.description,
    path: pathFor(section, { type: 'historyArticle', slug: item.text.slug }),
  }));
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <TopicLinks section={section} kind="history" label={t.topics} />
      <LinkList items={items} />
    </ListingPage>
  );
}
