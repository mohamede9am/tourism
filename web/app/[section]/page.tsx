import type { Metadata } from 'next';
import Link from 'next/link';
import { pathFor } from '@siyaha/seo-core';
import { TourCard } from '@/components/blocks';
import { PageShell } from '@/components/page-shell';
import { listArticles, listDestinations, listTours } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections } from '@/lib/site';

type Props = { params: Promise<{ section: string }> };

const homeTranslations = () =>
  enabledSections().map((section) => ({ section, path: pathFor(section, { type: 'home' }) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  return pageMetadata({
    section,
    path: pathFor(section, { type: 'home' }),
    title: t.heroTitle,
    description: t.heroText,
    translations: homeTranslations(),
  });
}

export default async function HomePage({ params }: Props) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const reading = [
    ...listArticles(section, 'guide').map((item) => ({
      key: item.id,
      title: item.text.title,
      path: pathFor(section, { type: 'guideArticle', slug: item.text.slug }),
    })),
    ...listArticles(section, 'history').map((item) => ({
      key: item.id,
      title: item.text.title,
      path: pathFor(section, { type: 'historyArticle', slug: item.text.slug }),
    })),
  ];

  return (
    <PageShell section={section} translations={homeTranslations()}>
      <section className="py-10">
        <h1 className="max-w-prose text-4xl font-semibold leading-tight">{t.heroTitle}</h1>
        <p className="mt-4 max-w-prose text-lg text-muted">{t.heroText}</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {listDestinations(section).map((destination) => (
            <li key={destination.id}>
              <Link
                href={pathFor(section, { type: 'destination', destination: destination.text.slug })}
                className="inline-flex rounded-md bg-ink px-5 py-3 font-medium text-paper"
              >
                {destination.text.title}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={pathFor(section, { type: 'mapIndex' })}
              className="inline-flex rounded-md border border-ink px-5 py-3 font-medium"
            >
              {t.mapTitle}
            </Link>
          </li>
          <li>
            <Link
              href={pathFor(section, { type: 'planYourTrip' })}
              className="inline-flex rounded-md border border-ink px-5 py-3 font-medium"
            >
              {t.planTrip}
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold">{t.allTours}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listTours(section).map((tour) => (
            <TourCard key={tour.id} section={section} tour={tour} />
          ))}
        </div>
      </section>

      {reading.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">{t.guide}</h2>
          <ul className="mt-4 space-y-2">
            {reading.map((item) => (
              <li key={item.key}>
                <Link href={item.path} className="underline underline-offset-4">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  );
}
