import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pathFor } from '@siyaha/seo-core';
import { TourCard } from '@/components/blocks';
import { PageShell } from '@/components/page-shell';
import {
  decodeSlug,
  destinationSlug,
  findCategory,
  findDestination,
  listCategories,
  listDestinations,
  listTours,
  translationsOf,
} from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { sceneOfPlaces } from '@/lib/scenes';
import { pageMetadata } from '@/lib/seo';
import { enabledSections } from '@/lib/site';

type Props = { params: Promise<{ section: string; destination: string; category: string }> };

export const generateStaticParams = () =>
  enabledSections().flatMap((section) =>
    listDestinations(section).flatMap((destination) =>
      listCategories(section, destination.id).map((category) => ({
        section,
        destination: destination.text.slug,
        category: category.text.slug,
      })),
    ),
  );

const load = async (params: Props['params']) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const destination = findDestination(section, decodeSlug(raw.destination));
  const category = destination && findCategory(section, destination.id, decodeSlug(raw.category));
  if (!destination || !category) notFound();
  const path = pathFor(section, {
    type: 'category',
    destination: destination.text.slug,
    category: category.text.slug,
  });
  // A category is translated only where its destination is too.
  const translations = translationsOf(category.t, (text, code) => {
    const parent = destinationSlug(category.destinationId, code);
    return parent ? { type: 'category', destination: parent, category: text.slug } : null;
  });
  return { section, destination, category, path, translations };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, category, path, translations } = await load(params);
  return pageMetadata({ section, path, title: category.text.title, description: category.text.intro, translations });
}

export default async function CategoryPage({ params }: Props) {
  const { section, destination, category, path, translations } = await load(params);
  const t = dictionary(section);
  const tours = listTours(section, { categoryId: category.id });
  return (
    <PageShell
      section={section}
      translations={translations}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        {
          name: destination.text.name,
          path: pathFor(section, { type: 'destination', destination: destination.text.slug }),
        },
        { name: category.text.name, path },
      ]}
      intro={{
        title: category.text.title,
        text: category.text.intro,
        backdrop: { scene: sceneOfPlaces(tours.flatMap((tour) => tour.attractionIds)), sky: 'gold' },
      }}
    >
      <h2 className="text-2xl font-semibold">{category.text.name}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tours.map((tour) => (
          <TourCard key={tour.id} section={section} tour={tour} />
        ))}
      </div>
    </PageShell>
  );
}
