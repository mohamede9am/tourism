import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SECTIONS, absoluteUrl, pathFor, tourGraph, type SectionCode, type TourInput } from '@siyaha/seo-core';
import { BulletList, Faq, PriceLine, TourCard } from '@/components/blocks';
import { BookOnline } from '@/components/booking/book-online';
import { PageShell } from '@/components/page-shell';
import { ItineraryLinks } from '@/components/itinerary/links';
import { ThemeLinks } from '@/components/map/theme-links';
import { RelatedArticles } from '@/components/related-articles';
import { TourReviews } from '@/components/reviews';
import { PlacePhotos, placeImageUrls } from '@/components/place-photos';
import { JsonLd } from '@/components/seo';
import { StickyCta } from '@/components/sticky-cta';
import { BookingBox } from '@/components/tour/booking-box';
import { BookingFacts } from '@/components/tour/booking-facts';
import { Itinerary } from '@/components/tour/itinerary';
import {
  decodeSlug,
  destinationById,
  findTour,
  listAttractions,
  listTours,
  translationsOf,
} from '@/lib/content/repository';
import { bookableTour } from '@/lib/booking/bookable';
import { ratingOf, reviewsOf } from '@/lib/content/reviews';
import { bookingCopy } from '@/lib/booking/copy';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, organizationId, siteUrl, whatsappNumber } from '@/lib/site';
import { pageReference } from '@/lib/whatsapp';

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
  const online = bookableTour(tour.id);
  const reviews = reviewsOf(tour.id);
  const rating = ratingOf(reviews);
  // A tour booked online shows the price of its own price list; the catalogue's figure is the fallback.
  const price = online?.fromMinor ?? tour.fromPriceMinor;
  const languageNames = new Intl.DisplayNames([SECTIONS[section].language], { type: 'language' });
  // The planner opens knowing which tour the question is about.
  const quoteHref = `${pathFor(section, { type: 'planYourTrip' })}?about=${encodeURIComponent(tour.text.title)}`;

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
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
        <article>
          <h1 className="text-4xl font-semibold leading-tight">{tour.text.title}</h1>
          <p className="mt-4 text-lg text-muted">{tour.text.summary}</p>
          <PlacePhotos section={section} placeIds={tour.attractionIds} label={t.placesInPhotos} />

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted">{t.duration}</dt>
              <dd className="font-medium">
                {tour.durationHours} {t.hours}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t.guideLanguages}</dt>
              <dd className="font-medium">
                {tour.guideLanguages.map((code) => languageNames.of(code) ?? code).join(' · ')}
              </dd>
            </div>
          </dl>

          <BulletList title={t.highlights} items={tour.text.highlights} />

          <Itinerary section={section} stops={tour.text.itinerary} places={visited} />

          <BulletList title={t.included} items={tour.text.included} />
          <BulletList title={t.excluded} items={tour.text.excluded} />

          <section className="mt-8">
            <h2 className="text-2xl font-semibold">{t.pickup}</h2>
            <p className="mt-3">{tour.text.pickup}</p>
          </section>

          {visited.length > 0 && (
            <section className="mt-8">
              <h2 className="text-2xl font-semibold">{t.attractions}</h2>
              <ul className="mt-3 space-y-2">
                {visited.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={pathFor(section, { type: 'attraction', slug: item.text.slug })}
                      className="underline underline-offset-4"
                    >
                      {item.text.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <ThemeLinks section={section} themeIds={visited.flatMap((item) => item.themeIds)} />
            </section>
          )}

          <ItineraryLinks section={section} tourId={tour.id} />
          <RelatedArticles section={section} attractionIds={tour.attractionIds} title={t.readBefore} />

          <TourReviews section={section} reviews={reviews} />

          <Faq section={section} items={tour.text.faq} />
        </article>

        <aside className="h-fit rounded-lg border border-line bg-paper p-6 lg:sticky lg:top-6">
          <PriceLine section={section} priceMinor={price} />
          {online && (
            <BookOnline
              label={bookingCopy(section).bookOnline}
              section={section}
              tourRef={tour.id}
              title={tour.text.title}
              languages={tour.guideLanguages.map((code) => ({ code, name: languageNames.of(code) ?? code }))}
              groupHref={quoteHref}
            />
          )}
          <BookingBox
            subject={tour.text.title}
            kind="tour"
            section={section}
            whatsappNumber={whatsappNumber()}
            reference={pageReference(path)}
            copy={{
              date: t.bookDate,
              people: t.bookPeople,
              send: t.bookSend,
              hello: t.whatsappHello,
              noNumber: t.planNoNumber,
            }}
          />
          <p className="mt-4 text-sm">
            <Link href={quoteHref} className="underline underline-offset-4">
              {t.quoteLink}
            </Link>
          </p>
          <BookingFacts section={section} online={Boolean(online)} />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">{t.allTours}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        action={online ? { href: '#book-online', label: bookingCopy(section).bookShort } : undefined}
      />

      <JsonLd data={tourGraph(graphInput({ tour, section, path, price, rating }))} />
    </PageShell>
  );
}
