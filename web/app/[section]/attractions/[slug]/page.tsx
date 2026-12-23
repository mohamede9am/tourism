import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SECTIONS, absoluteUrl, pathFor, touristAttraction } from '@siyaha/seo-core';
import { TourCtaCard } from '@/components/article/tour-cta';
import { Faq, TourCard } from '@/components/blocks';
import { PlaceMap } from '@/components/map/place-map';
import { ThemeLinks } from '@/components/map/theme-links';
import { PageShell } from '@/components/page-shell';
import { RelatedArticles } from '@/components/related-articles';
import { Gallery } from '@/components/gallery';
import { PlaceFamily } from '@/components/place-family';
import { JsonLd } from '@/components/seo';
import { photoUrl, photosOf } from '@/lib/content/images';
import { decodeSlug, findAttraction, listAttractions, toursVisiting, translationsOf } from '@/lib/content/repository';
import { nearest } from '@/lib/geo';
import { sourceLabel } from '@/lib/content/sources';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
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
  const [primary, ...others] = tours;
  const nearby = nearest(attraction, listAttractions(section), 4);
  const sources = attraction.sources[section] ?? [];
  const photos = photosOf(attraction.id);
  const formatDate = new Intl.DateTimeFormat(SECTIONS[section].language, { dateStyle: 'long' });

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
    >
      <article>
        <h1 className="text-4xl font-semibold leading-tight">{attraction.text.title}</h1>
        <p className="mt-4 text-lg text-muted">{attraction.text.summary}</p>
        <ThemeLinks section={section} themeIds={attraction.themeIds} />
        <PlaceFamily section={section} place={attraction} />
        <Gallery
          items={photos.map((photo) => ({ photo }))}
          section={section}
          label={t.photos}
          previous={t.galleryPrevious}
          next={t.galleryNext}
        />

        {attraction.text.facts.length > 0 && (
          <dl className="mt-6 divide-y divide-line rounded-lg border border-line bg-paper">
            {attraction.text.facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-4 px-4 py-3">
                <dt className="text-muted">{fact.label}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {attraction.verified && (
          <p className="mt-2 text-sm text-muted">
            {t.lastChecked}: {formatDate.format(new Date(attraction.verified.at))} · {attraction.verified.source}
          </p>
        )}

        {attraction.text.body.map((paragraph) => (
          <p key={paragraph} className="mt-4 leading-relaxed">
            {paragraph}
          </p>
        ))}

        <Faq section={section} items={attraction.text.faq} />

        <TourCtaCard section={section} tour={primary} fromPath={path} />

        <RelatedArticles section={section} attractionIds={[attraction.id]} title={t.readHistory} />

        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold">{t.whereItIs}</h2>
          <PlaceMap section={section} places={[attraction]} list={false} label={attraction.text.name} />
        </section>

        {nearby.length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold">{t.nearby}</h2>
            <ul className="mt-3 space-y-2">
              {nearby.map((item) => (
                <li key={item.id}>
                  <Link
                    href={pathFor(section, { type: 'attraction', slug: item.text.slug })}
                    className="underline underline-offset-4"
                  >
                    {item.text.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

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
