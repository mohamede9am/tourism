import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { absoluteUrl, itemList, pathFor } from '@siyaha/seo-core';
import { TourCard } from '@/components/blocks';
import { PlaceMap } from '@/components/map/place-map';
import { PageShell } from '@/components/page-shell';
import { JsonLd } from '@/components/seo';
import {
  decodeSlug,
  findMapTheme,
  listAttractions,
  listMapThemes,
  listTours,
  translationsOf,
} from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { sceneOfPlaces } from '@/lib/scenes';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, siteUrl } from '@/lib/site';

type Props = { params: Promise<{ section: string; slug: string }> };

export const generateStaticParams = () =>
  enabledSections().flatMap((section) => listMapThemes(section).map((theme) => ({ section, slug: theme.text.slug })));

const load = async (params: Props['params']) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const theme = findMapTheme(section, decodeSlug(raw.slug));
  if (!theme) notFound();
  const path = pathFor(section, { type: 'mapTheme', slug: theme.text.slug });
  const translations = translationsOf(theme.t, (text) => ({ type: 'mapTheme', slug: text.slug }));
  return { section, theme, path, translations };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, theme, path, translations } = await load(params);
  return pageMetadata({ section, path, title: theme.text.title, description: theme.text.intro, translations });
}

export default async function MapThemePage({ params }: Props) {
  const { section, theme, path, translations } = await load(params);
  const t = dictionary(section);
  const places = listAttractions(section, { themeId: theme.id });
  const placeIds = new Set(places.map((place) => place.id));
  const tours = listTours(section).filter((tour) => tour.attractionIds.some((id) => placeIds.has(id)));

  return (
    <PageShell
      section={section}
      translations={translations}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: t.map, path: pathFor(section, { type: 'mapIndex' }) },
        { name: theme.text.name, path },
      ]}
      intro={{
        title: theme.text.title,
        text: theme.text.intro,
        backdrop: { scene: sceneOfPlaces(places.map((place) => place.id)), sky: 'day' },
      }}
    >
      <div className="mt-8">
        <PlaceMap section={section} places={places} label={theme.text.title} />
      </div>
      {tours.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">{t.toursOnMap}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.id} section={section} tour={tour} />
            ))}
          </div>
        </section>
      )}
      <JsonLd
        data={itemList(
          theme.text.title,
          places.map((place) => ({
            name: place.text.name,
            url: absoluteUrl(siteUrl(), pathFor(section, { type: 'attraction', slug: place.text.slug })),
          })),
        )}
      />
    </PageShell>
  );
}
