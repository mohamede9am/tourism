import type { Route, SectionCode } from '@siyaha/seo-core';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { SearchBox } from '@/components/search-box';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { searchIndex } from '@/lib/search-index';

const ROUTE: Route = { type: 'search' };
const copy = (section: SectionCode): ListingCopy => {
  const t = dictionary(section);
  return { name: t.search, title: t.searchTitle, intro: t.searchIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function SearchPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <SearchBox
        entries={searchIndex(section)}
        copy={{
          label: t.search,
          placeholder: t.searchPlaceholder,
          empty: t.searchEmpty,
          start: t.searchStart,
          count: t.searchCount,
          kinds: {
            tour: t.searchKindTour,
            package: t.searchKindPackage,
            itinerary: t.searchKindItinerary,
            attraction: t.searchKindAttraction,
            article: t.searchKindArticle,
          },
        }}
      />
    </ListingPage>
  );
}
