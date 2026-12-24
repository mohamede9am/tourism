import { SECTIONS, absoluteUrl, itemList, pathFor, type Route } from '@siyaha/seo-core';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { TourFilter } from '@/components/tour/tour-filter';
import { listCategories, listDestinations, listTours } from '@/lib/content/repository';
import { JsonLd } from '@/components/seo';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { siteUrl } from '@/lib/site';
import { tourCardData } from '@/lib/tour-card';

const ROUTE: Route = { type: 'toursIndex' };
const copy = (section: Parameters<typeof dictionary>[0]): ListingCopy => {
  const t = dictionary(section);
  return { name: t.tours, title: t.toursTitle, intro: t.toursIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function ToursIndexPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const tours = listTours(section).map((tour) => tourCardData(section, tour));
  // Only the languages a tour is really guided in are offered, in the order the first tours list them.
  const names = new Intl.DisplayNames([SECTIONS[section].language], { type: 'language' });
  const languages = [...new Set(tours.flatMap((tour) => tour.guideLanguages))].map((code) => ({
    id: code,
    name: names.of(code) ?? code,
  }));
  const categories = listDestinations(section).flatMap((destination) =>
    listCategories(section, destination.id).map((category) => ({ id: category.id, name: category.text.name })),
  );
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <TourFilter
        tours={tours}
        categories={categories}
        languages={languages}
        copy={{
          all: t.filterAll,
          type: t.categories,
          length: t.duration,
          halfDay: t.halfDay,
          fullDay: t.fullDay,
          none: t.filterNone,
          guide: t.guideLanguages,
          anyLanguage: t.filterAnyLanguage,
          sortBy: t.sortBy,
          sorts: { ours: t.sortOurs, short: t.sortShort, long: t.sortLong, price: t.sortPrice },
          clear: t.filterClear,
          count: t.toursCount,
          day: { label: t.dayLabel, people: t.dayPeople, open: t.dayOpen, ask: t.dayAsk, failed: t.dayFailed },
        }}
      />
      <JsonLd
        data={itemList(
          copy(section).title,
          listTours(section).map((item) => ({
            name: item.text.title,
            url: absoluteUrl(siteUrl(), pathFor(section, { type: 'tour', slug: item.text.slug })),
          })),
        )}
      />
    </ListingPage>
  );
}
