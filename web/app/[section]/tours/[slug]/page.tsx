import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SECTIONS, absoluteUrl, pathFor, tourGraph } from '@siyaha/seo-core';
import { BulletList, Faq, PriceLine, TourCard, WhatsAppButton } from '@/components/blocks';
import { PageShell } from '@/components/page-shell';
import { JsonLd } from '@/components/seo';
import {
  decodeSlug,
  destinationById,
  findTour,
  listAttractions,
  listTours,
  translationsOf,
} from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, organizationId, siteUrl } from '@/lib/site';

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
  return pageMetadata({ section, path, title: tour.text.title, description: tour.text.summary, translations });
}

export default async function TourPage({ params }: Props) {
  const { section, tour, path, translations } = await load(params);
  const t = dictionary(section);
  const destination = destinationById(tour.destinationId)?.t[section];
  const visited = listAttractions(section).filter((item) => tour.attractionIds.includes(item.id));
  const related = listTours(section, { destinationId: tour.destinationId })
    .filter((item) => item.id !== tour.id)
    .slice(0, 3);
  const price = tour.fromPriceMinor;
  const languageNames = new Intl.DisplayNames([SECTIONS[section].language], { type: 'language' });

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

          <section className="mt-8">
            <h2 className="text-2xl font-semibold">{t.itinerary}</h2>
            <ol className="mt-4 space-y-4 border-s border-line ps-5">
              {tour.text.itinerary.map((stop) => (
                <li key={stop.name}>
                  <p className="font-medium">
                    {stop.time && <span className="text-muted">{stop.time} </span>}
                    {stop.name}
                  </p>
                  <p className="text-muted">{stop.description}</p>
                </li>
              ))}
            </ol>
          </section>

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
            </section>
          )}

          <Faq section={section} items={tour.text.faq} />
        </article>

        <aside className="h-fit rounded-lg border border-line p-6 lg:sticky lg:top-6">
          <PriceLine section={section} priceMinor={price} />
          <div className="mt-4">
            <WhatsAppButton section={section} subject={tour.text.title} path={path} />
          </div>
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

      <JsonLd
        data={tourGraph({
          name: tour.text.title,
          description: tour.text.summary,
          url: absoluteUrl(siteUrl(), path),
          images: [],
          currency: SECTIONS[section].currency,
          organizationId: organizationId(),
          itinerary: tour.text.itinerary.map((stop) => ({ name: stop.name, description: stop.description })),
          availableLanguages: tour.guideLanguages,
          ...(price !== undefined ? { fromPriceMinor: price } : {}),
        })}
      />
    </PageShell>
  );
}
