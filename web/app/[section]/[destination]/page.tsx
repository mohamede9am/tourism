import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pathFor } from '@siyaha/seo-core';
import { TourCard } from '@/components/blocks';
import { PageShell } from '@/components/page-shell';
import {
  decodeSlug,
  findDestination,
  listCategories,
  listDestinations,
  listTours,
  translationsOf,
} from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections } from '@/lib/site';

type Props = { params: Promise<{ section: string; destination: string }> };

export const generateStaticParams = () =>
  enabledSections().flatMap((section) =>
    listDestinations(section).map((item) => ({ section, destination: item.text.slug })),
  );

const load = async (params: Props['params']) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const destination = findDestination(section, decodeSlug(raw.destination));
  if (!destination) notFound();
  const path = pathFor(section, { type: 'destination', destination: destination.text.slug });
  const translations = translationsOf(destination.t, (text) => ({ type: 'destination', destination: text.slug }));
  return { section, destination, path, translations };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, destination, path, translations } = await load(params);
  return pageMetadata({
    section,
    path,
    title: destination.text.title,
    description: destination.text.intro,
    translations,
  });
}

export default async function DestinationPage({ params }: Props) {
  const { section, destination, path, translations } = await load(params);
  const t = dictionary(section);
  const categories = listCategories(section, destination.id);
  return (
    <PageShell
      section={section}
      translations={translations}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: destination.text.name, path },
      ]}
    >
      <h1 className="text-4xl font-semibold">{destination.text.title}</h1>
      <p className="mt-4 max-w-prose text-lg text-muted">{destination.text.intro}</p>

      {categories.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-semibold">{t.categories}</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={pathFor(section, {
                    type: 'category',
                    destination: destination.text.slug,
                    category: category.text.slug,
                  })}
                  className="inline-flex rounded-full border border-line px-4 py-2"
                >
                  {category.text.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">{t.allTours}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listTours(section, { destinationId: destination.id }).map((tour) => (
            <TourCard key={tour.id} section={section} tour={tour} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
