import type { Route } from '@siyaha/seo-core';
import { ArticleIndex } from '@/components/article-index';
import { TimeExplorer } from '@/components/history/time-explorer';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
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
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <div className="mb-10">
        <TimeExplorer section={section} />
      </div>
      <ArticleIndex section={section} kind="history" />
    </ListingPage>
  );
}
