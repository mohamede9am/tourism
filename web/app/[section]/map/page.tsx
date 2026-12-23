import { absoluteUrl, itemList, pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { LinkCards } from '@/components/link-cards';
import { placesCardPhoto } from '@/lib/card-photo';
import { PlaceMap } from '@/components/map/place-map';
import { listAttractions, listMapThemes } from '@/lib/content/repository';
import { JsonLd } from '@/components/seo';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { siteUrl } from '@/lib/site';

const ROUTE: Route = { type: 'mapIndex' };
const copy = (section: SectionCode): ListingCopy => {
  const t = dictionary(section);
  return { name: t.map, title: t.mapTitle, intro: t.mapIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

const themePlaces = (section: SectionCode, themeId: string): string[] =>
  listAttractions(section, { themeId }).map((place) => place.id);

export default async function MapIndexPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const themes = listMapThemes(section).map((theme) => ({
    key: theme.id,
    title: theme.text.title,
    path: pathFor(section, { type: 'mapTheme', slug: theme.text.slug }),
    note: theme.text.intro,
    photo: placesCardPhoto(section, themePlaces(section, theme.id)),
  }));
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <section>
        <h2 className="mb-4 text-2xl font-semibold">{t.allPlaces}</h2>
        <PlaceMap section={section} places={listAttractions(section)} label={t.mapTitle} />
      </section>
      <section className="mt-14">
        <h2 className="text-2xl font-semibold">{t.mapThemes}</h2>
        <div className="mt-5">
          <LinkCards items={themes} />
        </div>
      </section>
      <JsonLd
        data={itemList(
          copy(section).title,
          listAttractions(section).map((item) => ({
            name: item.text.name,
            url: absoluteUrl(siteUrl(), pathFor(section, { type: 'attraction', slug: item.text.slug })),
          })),
        )}
      />
    </ListingPage>
  );
}
