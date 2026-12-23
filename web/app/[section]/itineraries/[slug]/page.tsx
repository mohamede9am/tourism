import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { absoluteUrl, pathFor, touristTrip } from '@siyaha/seo-core';
import { ItineraryDay } from '@/components/itinerary/day';
import { LinkCards } from '@/components/link-cards';
import { MakeItYours } from '@/components/trip/make-it-yours';
import { itineraryCards } from '@/lib/itinerary-cards';
import { photoOfPlaces, sceneOfPlaces } from '@/lib/scenes';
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
  const placeIds = tours.flatMap((tour) => tour.attractionIds);
  const others = listItineraries(section).filter((item) => item.id !== itinerary.id);

  return (
    <PageShell
      section={section}
      translations={translations}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: t.itineraries, path: pathFor(section, { type: 'itinerariesIndex' }) },
        { name: itinerary.text.name, path },
      ]}
      intro={{
        title: itinerary.text.title,
        text: itinerary.text.intro,
        backdrop: { scene: sceneOfPlaces(placeIds), sky: 'dusk' },
        photo: photoOfPlaces([...(tours.at(-1)?.attractionIds ?? []), `tour:${tours.at(-1)?.id ?? ''}`]),
      }}
    >
      <PlacePhotos section={section} placeIds={placeIds} label={t.placesInPhotos} />
      {tours.map((tour) => (
        <ItineraryDay key={tour.id} section={section} tour={tour} />
      ))}
      <MakeItYours section={section} placeIds={placeIds} />
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">{t.otherItineraries}</h2>
        <div className="mt-2">
          <LinkCards items={itineraryCards(section, others)} />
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
