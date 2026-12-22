import { absoluteUrl, itemList, pathFor, type Route } from '@siyaha/seo-core';
import { formatPrice } from '@/components/blocks';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { TourFilter } from '@/components/tour/tour-filter';
import { listCategories, listDestinations, listTours } from '@/lib/content/repository';
import { JsonLd } from '@/components/seo';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { siteUrl } from '@/lib/site';

const ROUTE: Route = { type: 'toursIndex' };
const copy = (section: Parameters<typeof dictionary>[0]): ListingCopy => {
  const t = dictionary(section);
  return { name: t.tours, title: t.toursTitle, intro: t.toursIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function ToursIndexPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const tours = listTours(section).map((tour) => ({
    id: tour.id,
    title: tour.text.title,
    path: pathFor(section, { type: 'tour', slug: tour.text.slug }),
    hours: tour.durationHours,
    categoryIds: tour.categoryIds,
    summary: tour.text.summary,
    durationText: `${t.duration}: ${tour.durationHours} ${t.hours}`,
    priceText:
      tour.fromPriceMinor === undefined
        ? t.askPrice
        : `${t.priceFrom} ${formatPrice(tour.fromPriceMinor)} ${t.perPerson}`,
  }));
  const categories = listDestinations(section).flatMap((destination) =>
    listCategories(section, destination.id).map((category) => ({ id: category.id, name: category.text.name })),
  );
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <TourFilter
        tours={tours}
        categories={categories}
        copy={{
          all: t.filterAll,
          type: t.categories,
          length: t.duration,
          halfDay: t.halfDay,
          fullDay: t.fullDay,
          none: t.filterNone,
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
