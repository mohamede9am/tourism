import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { absoluteUrl, pathFor, touristTrip } from '@siyaha/seo-core';
import { ItineraryDay } from '@/components/itinerary/day';
import { LinkList } from '@/components/listing-page';
import { PageShell } from '@/components/page-shell';
import { PlacePhotos } from '@/components/place-photos';
import { JsonLd } from '@/components/seo';
import { decodeSlug, findItinerary, listItineraries, tourById, translationsOf } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, organizationId, siteUrl } from '@/lib/site';

type Props = { params: Promise<{ section: string; slug: string }> };

export const generateStaticParams = () =>
  enabledSections().flatMap((section) => listItineraries(section).map((item) => ({ section, slug: item.text.slug })));

const load = async (params: Props['params']) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const itinerary = findItinerary(section, decodeSlug(raw.slug));
  if (!itinerary) notFound();
  const path = pathFor(section, { type: 'itinerary', slug: itinerary.text.slug });
  const translations = translationsOf(itinerary.t, (text) => ({ type: 'itinerary', slug: text.slug }));
  return { section, itinerary, path, translations };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, itinerary, path, translations } = await load(params);
  return pageMetadata({ section, path, title: itinerary.text.title, description: itinerary.text.intro, translations });
}

export default async function ItineraryPage({ params }: Props) {
  const { section, itinerary, path, translations } = await load(params);
  const t = dictionary(section);
  const tours = itinerary.dayTourIds.flatMap((id) => tourById(section, id) ?? []);
  const others = listItineraries(section)
    .filter((item) => item.id !== itinerary.id)
    .map((item) => ({
      key: item.id,
      title: item.text.title,
      path: pathFor(section, { type: 'itinerary', slug: item.text.slug }),
    }));

  return (
    <PageShell
      section={section}
      translations={translations}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: t.itineraries, path: pathFor(section, { type: 'itinerariesIndex' }) },
        { name: itinerary.text.name, path },
      ]}
    >
      <h1 className="text-4xl font-semibold leading-tight">{itinerary.text.title}</h1>
      <p className="mt-4 max-w-prose text-lg text-muted">{itinerary.text.intro}</p>
      <Link
        href={`${pathFor(section, { type: 'home' })}#build`}
        className="mt-4 inline-block font-medium text-accent underline underline-offset-4"
      >
        {t.itineraryChange}
      </Link>
      <PlacePhotos section={section} placeIds={tours.flatMap((tour) => tour.attractionIds)} label={t.placesInPhotos} />
      {tours.map((tour) => (
        <ItineraryDay key={tour.id} section={section} tour={tour} />
      ))}
      <section className="mt-12 rounded-lg border border-line bg-paper p-6">
        <h2 className="text-xl font-semibold">{t.itineraryAsk}</h2>
        <p className="mt-2 max-w-prose text-muted">{t.itineraryAskText}</p>
        <Link
          href={pathFor(section, { type: 'planYourTrip' })}
          className="mt-4 inline-block rounded-md bg-accent px-5 py-3 font-medium text-white"
        >
          {t.planTrip}
        </Link>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">{t.otherItineraries}</h2>
        <div className="mt-2">
          <LinkList items={others} />
        </div>
      </section>
      <JsonLd
        data={touristTrip({
          name: itinerary.text.title,
          description: itinerary.text.intro,
          url: absoluteUrl(siteUrl(), path),
          organizationId: organizationId(),
          days: tours.map((tour) => ({
            name: tour.text.title,
            url: absoluteUrl(siteUrl(), pathFor(section, { type: 'tour', slug: tour.text.slug })),
          })),
        })}
      />
    </PageShell>
  );
}
