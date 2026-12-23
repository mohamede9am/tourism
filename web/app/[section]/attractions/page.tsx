import Link from 'next/link';
import { pathFor, type Route } from '@siyaha/seo-core';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { LinkCards } from '@/components/link-cards';
import { cardPhoto } from '@/lib/card-photo';
import { sceneOfPlaces } from '@/lib/scenes';
import { listAttractions, listMapThemes } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';

const ROUTE: Route = { type: 'attractionsIndex' };
const copy = (section: Parameters<typeof dictionary>[0]): ListingCopy => {
  const t = dictionary(section);
  return { name: t.attractions, title: t.attractionsTitle, intro: t.attractionsIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function IndexPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const toItem = (item: ReturnType<typeof listAttractions>[number]) => ({
    key: item.id,
    title: item.text.name,
    path: pathFor(section, { type: 'attraction', slug: item.text.slug }),
    note: item.text.summary,
    photo: cardPhoto(item.id, section),
    backdrop: { scene: sceneOfPlaces([item.id]), sky: 'gold' as const },
  });
  const groups = listMapThemes(section).map((theme) => ({
    theme,
    items: listAttractions(section, { themeId: theme.id }).map(toItem),
  }));
  const grouped = new Set(groups.flatMap((group) => group.items.map((item) => item.key)));
  const rest = listAttractions(section)
    .filter((item) => !grouped.has(item.id))
    .map(toItem);
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      {groups
        .filter((group) => group.items.length > 0)
        .map(({ theme, items }) => (
          <section key={theme.id} className="mt-14 first:mt-0">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
              <h2 className="home-title">{theme.text.name}</h2>
              <Link
                href={pathFor(section, { type: 'mapTheme', slug: theme.text.slug })}
                className="inline-block py-2.5 font-medium text-accent underline underline-offset-4"
              >
                {t.seeOnMap}
              </Link>
            </div>
            <div className="mt-5">
              <LinkCards items={items} />
            </div>
          </section>
        ))}
      {rest.length > 0 && (
        <section className="mt-10">
          <LinkCards items={rest} />
        </section>
      )}
    </ListingPage>
  );
}
