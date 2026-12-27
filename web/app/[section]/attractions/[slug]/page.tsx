import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { absoluteUrl, pathFor, touristAttraction } from '@siyaha/seo-core';
import { ArticleSticky, TourCtaCard, TourCtaInline } from '@/components/article/tour-cta';
import { AudioLink } from '@/components/audio/audio-link';
import { Faq, TourCard } from '@/components/blocks';
import { PlaceMap } from '@/components/map/place-map';
import { ThemeLinks } from '@/components/map/theme-links';
import { PageShell } from '@/components/page-shell';
import { RelatedArticles } from '@/components/related-articles';
import { Gallery } from '@/components/gallery';
import { PlaceFamily } from '@/components/place-family';
import { NearbySites } from '@/components/place/nearby-sites';
import { PlaceActions } from '@/components/place/place-opening';
import { PlaceText } from '@/components/place/place-text';
import { JsonLd } from '@/components/seo';
import { audioForPlaces } from '@/lib/audio/repository';
import { photoUrl, photosOf } from '@/lib/content/images';
import { decodeSlug, findAttraction, listAttractions, toursVisiting, translationsOf } from '@/lib/content/repository';
import { sourceLabel } from '@/lib/content/sources';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { nearbySites, tourFor } from '@/lib/place-distances';
import { sceneOfPlaces } from '@/lib/scenes';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, siteUrl } from '@/lib/site';

type Props = { params: Promise<{ section: string; slug: string }> };

export const generateStaticParams = () =>
  enabledSections().flatMap((section) => listAttractions(section).map((item) => ({ section, slug: item.text.slug })));

const load = async (params: Props['params']) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const attraction = findAttraction(section, decodeSlug(raw.slug));
  if (!attraction) notFound();
  const path = pathFor(section, { type: 'attraction', slug: attraction.text.slug });
  const translations = translationsOf(attraction.t, (text) => ({ type: 'attraction', slug: text.slug }));
  return { section, attraction, path, translations };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, attraction, path, translations } = await load(params);
  return pageMetadata({
    section,
    path,
    title: attraction.text.title,
    description: `${attraction.text.summary} ${dictionary(section).placeMeta}`,
    translations,
  });
}

export default async function AttractionPage({ params }: Props) {
  const { section, attraction, path, translations } = await load(params);
  const t = dictionary(section);
  const tours = toursVisiting(section, attraction);
  const others = tours.slice(1);
  const { tour: primary, near } = tourFor(section, attraction);
  const lead = near ? t.ctaNearLead : undefined;
  const sources = attraction.sources[section] ?? [];
  const photos = photosOf(attraction.id);

  return (
    <PageShell
      section={section}
      translations={translations}
      narrow
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: t.attractions, path: pathFor(section, { type: 'attractionsIndex' }) },
        { name: attraction.text.name, path },
      ]}
      intro={{
        title: attraction.text.title,
        text: attraction.text.summary,
        backdrop: { scene: sceneOfPlaces([attraction.id]), sky: 'gold' },
        photo: photos[0],
        after: <PlaceActions section={section} placeId={attraction.id} />,
      }}
    >
      <article>
        <AudioLink section={section} stop={audioForPlaces(section, [attraction.id])} />
        <ThemeLinks section={section} themeIds={attraction.themeIds} />
        <PlaceFamily section={section} place={attraction} />
        <Gallery
          items={photos.slice(1).map((photo) => ({ photo }))}
          eager={false}
          section={section}
          label={t.photos}
          previous={t.galleryPrevious}
          next={t.galleryNext}
        />

        <PlaceText
          section={section}
          text={attraction.text}
          verified={attraction.verified}
          cta={<TourCtaInline section={section} tour={primary} fromPath={path} lead={lead} />}
        />

        <Faq section={section} items={attraction.text.faq} />

        <TourCtaCard section={section} tour={primary} fromPath={path} lead={lead} />

        <RelatedArticles section={section} attractionIds={[attraction.id]} title={t.readHistory} />

        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold">{t.whereItIs}</h2>
          <PlaceMap section={section} places={[attraction]} list={false} label={attraction.text.name} />
        </section>

        <NearbySites section={section} sites={nearbySites(section, attraction)} />

        {sources.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold">{t.sources}</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} rel="noopener nofollow" className="text-muted underline underline-offset-4">
                    {sourceLabel(source, section)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      {others.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">{t.toursHere}</h2>
          <div className="mt-4 grid gap-4">
            {others.map((tour) => (
              <TourCard key={tour.id} section={section} tour={tour} />
            ))}
          </div>
        </section>
      )}

      <ArticleSticky section={section} tour={primary} fromPath={path} />

      <JsonLd
        data={touristAttraction({
          name: attraction.text.name,
          description: attraction.text.summary,
          url: absoluteUrl(siteUrl(), path),
          images: photos.map((photo) => photoUrl(photo, 1440)),
          ...(attraction.latitude !== undefined && attraction.longitude !== undefined
            ? { latitude: attraction.latitude, longitude: attraction.longitude }
            : {}),
        })}
      />
    </PageShell>
  );
}
