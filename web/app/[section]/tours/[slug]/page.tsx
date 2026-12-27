import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SECTIONS, absoluteUrl, pathFor, tourGraph, type SectionCode, type TourInput } from '@siyaha/seo-core';
import { BulletList, Faq, TourCard } from '@/components/blocks';
import { PageShell } from '@/components/page-shell';
import { ItineraryLinks } from '@/components/itinerary/links';
import { ThemeLinks } from '@/components/map/theme-links';
import { RelatedArticles } from '@/components/related-articles';
import { TourReviews } from '@/components/reviews';
import { PlacePhotos, placeImageUrls } from '@/components/place-photos';
import { JsonLd } from '@/components/seo';
import { StickyCta } from '@/components/sticky-cta';
import { PartyPrice } from '@/components/tour/party-price';
import { TourSide } from '@/components/tour/tour-side';
import { MakeItYours } from '@/components/trip/make-it-yours';
import { Itinerary } from '@/components/tour/itinerary';
import {
  decodeSlug,
  destinationById,
  findTour,
  listAttractions,
  listTours,
  translationsOf,
} from '@/lib/content/repository';
import { BOOK_ID } from '@/lib/booking/anchor';
import { priceListOf, type PriceList } from '@/lib/booking/price-list';
import { ratingOf, reviewsOf } from '@/lib/content/reviews';
import { bookingCopy, localeOf } from '@/lib/booking/copy';
import { dictionary } from '@/lib/i18n';
import { guideLanguageNames } from '@/lib/language';
import { photoOfPlaces, sceneOfPlaces } from '@/lib/scenes';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, organizationId, siteUrl } from '@/lib/site';

/** A tour's page sells the tour: a few ways on, not every article about its places. */
const MORE = 2;

type Props = { params: Promise<{ section: string; slug: string }> };

export const generateStaticParams = () =>
  enabledSections().flatMap((section) => listTours(section).map((tour) => ({ section, slug: tour.text.slug })));

const load = async (params: Props['params']) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const tour = findTour(section, decodeSlug(raw.slug));
  if (!tour) notFound();
  const path = pathFor(section, { type: 'tour', slug: tour.text.slug });
  const translations = translationsOf(tour.t, (text) => ({ type: 'tour', slug: text.slug }));
  return { section, tour, path, translations };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, tour, path, translations } = await load(params);
  return pageMetadata({
    section,
    path,
    title: tour.text.title,
    description: tour.text.metaDescription ?? tour.text.summary,
    translations,
  });
}

/** A price that is the same for one person and for six has nothing to draw. */
const hasPrices = ({ priceTiers = [], levels = [] }: PriceList): boolean => priceTiers.length > 1 || levels.length > 0;

/** Only the words the price figure uses, so the whole booking dictionary is not written into the page. */
const priceWords = (section: SectionCode, online: boolean) => {
  const { priceTitle, priceHint, priceEach, priceAll, priceChild, people } = bookingCopy(section);
  const priceNote = online ? bookingCopy(section).priceNote : bookingCopy(section).priceNoteAsk;
  const { levelsTitle, levelHint, levelPlus } = bookingCopy(section);
  const price = { priceTitle, priceHint, priceEach, priceAll, priceChild, priceNote, people };
  return { ...price, levelsTitle, levelHint, levelPlus };
};

function PriceFigure({ section, prices }: { section: SectionCode; prices: PriceList | undefined }) {
  if (!prices || !hasPrices(prices)) return null;
  return <PartyPrice tour={prices} words={priceWords(section, prices.online)} locale={localeOf(section)} />;
}

interface GraphFacts {
  readonly tour: Awaited<ReturnType<typeof load>>['tour'];
  readonly section: SectionCode;
  readonly path: string;
  readonly price: number | undefined;
  readonly rating: ReturnType<typeof ratingOf>;
}

/** What the tour's structured data is built from. A price and a rating go in only when they are real. */
const graphInput = ({ tour, section, path, price, rating }: GraphFacts): TourInput => ({
  name: tour.text.title,
  description: tour.text.summary,
  url: absoluteUrl(siteUrl(), path),
  images: placeImageUrls(tour.attractionIds),
  currency: SECTIONS[section].currency,
  organizationId: organizationId(),
  itinerary: tour.text.itinerary.map((stop) => ({ name: stop.name, description: stop.description })),
  availableLanguages: tour.guideLanguages,
  ...(price !== undefined ? { fromPriceMinor: price } : {}),
  ...(rating ? { rating } : {}),
});

export default async function TourPage({ params }: Props) {
  const { section, tour, path, translations } = await load(params);
  const t = dictionary(section);
  const destination = destinationById(tour.destinationId)?.t[section];
  const visited = listAttractions(section).filter((item) => tour.attractionIds.includes(item.id));
  const related = listTours(section, { destinationId: tour.destinationId })
    .filter((item) => item.id !== tour.id)
    .slice(0, 3);
  const prices = priceListOf(section, tour.id);
  const online = prices?.online ?? false;
  const reviews = reviewsOf(tour.id);
  const rating = ratingOf(reviews);
  // The price list first; the catalogue's figure is the fallback.
  const price = prices?.fromMinor ?? tour.fromPriceMinor;

  return (
    <PageShell
      section={section}
      translations={translations}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        ...(destination
          ? [{ name: destination.name, path: pathFor(section, { type: 'destination', destination: destination.slug }) }]
          : []),
        { name: tour.text.title, path },
      ]}
      intro={{
        title: tour.text.title,
        text: tour.text.summary,
        backdrop: { scene: sceneOfPlaces(tour.attractionIds), sky: 'gold' },
        photo: photoOfPlaces([...tour.attractionIds, `tour:${tour.id}`]),
        after: (
          <>
            <ul className="page-opening-facts">
              <li>
                {tour.durationHours} {t.hours}
              </li>
              <li>
                <span className="sr-only">{t.guideLanguages}: </span>
                {guideLanguageNames(section, tour.guideLanguages)
                  .map(({ name }) => name)
                  .join(' · ')}
              </li>
            </ul>
            <p className="page-opening-actions">
              <Link href={`#${BOOK_ID}`} data-measure="book_open" className="gold-button">
                {t.bookJump}
              </Link>
            </p>
          </>
        ),
      }}
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:grid-rows-[auto_1fr]">
        <article>
          <PlacePhotos section={section} placeIds={tour.attractionIds} label={t.placesInPhotos} />
          <BulletList title={t.highlights} items={tour.text.highlights} />
          <Itinerary section={section} stops={tour.text.itinerary} places={visited} />
          <BulletList title={t.included} items={tour.text.included} />
          <BulletList title={t.excluded} items={tour.text.excluded} without />
          <section className="mt-8">
            <h2 className="text-2xl font-semibold">{t.pickup}</h2>
            <p className="mt-3">{tour.text.pickup}</p>
          </section>
        </article>

        <TourSide section={section} tour={tour} path={path} price={price} prices={prices} />

        <div>
          <PriceFigure section={section} prices={prices} />
          <Faq section={section} items={tour.text.faq} />
          <TourReviews section={section} reviews={reviews} />
          <MakeItYours section={section} placeIds={tour.attractionIds} />
          <ThemeLinks section={section} themeIds={visited.flatMap((item) => item.themeIds)} />
          <ItineraryLinks section={section} tourId={tour.id} limit={MORE} />
          <RelatedArticles section={section} attractionIds={tour.attractionIds} title={t.readBefore} limit={MORE} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">{t.allTours}</h2>
          <div className="swipe-row mt-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <TourCard key={item.id} section={section} tour={item} />
            ))}
          </div>
        </section>
      )}

      <StickyCta
        section={section}
        subject={tour.text.title}
        path={path}
        priceMinor={price}
        action={{
          href: online ? '#book-online' : `#${BOOK_ID}`,
          label: online ? bookingCopy(section).bookShort : t.bookJump,
        }}
      />

      <JsonLd data={tourGraph(graphInput({ tour, section, path, price, rating }))} />
    </PageShell>
  );
}
