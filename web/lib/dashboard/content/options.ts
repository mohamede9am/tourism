import { allPhotos, altOf, photoUrl } from '@/lib/content/images';
import { allContent } from '@/lib/content/repository';
import type { PerSection } from '@/lib/content/types';
import { enabledSections } from '@/lib/site';
import type { DashLocale } from '../i18n';
import type { ArticleKind, Choice, EditorOptions } from './types';

/** Everything the editors choose from, named in the dashboard's language. Runs on the server. */
export const editorOptions = (locale: DashLocale): EditorOptions => {
  const content = allContent();
  const nameOf = <T>(t: PerSection<T>, pick: (text: T) => string): string => {
    const text = t[locale] ?? Object.values(t)[0];
    return text ? pick(text as T) : '';
  };
  const topics = (kind: ArticleKind): Choice[] =>
    content.topics
      .filter((topic) => topic.kind === kind)
      .map((topic) => ({ id: topic.id, name: nameOf(topic.t, (text) => text.name) }));
  const links = enabledSections().map((section) => {
    const of = <T>(kind: string, items: readonly { id: string; t: PerSection<T> }[], pick: (text: T) => string) =>
      items.flatMap((item) => {
        const text = item.t[section];
        return text ? [{ code: `${kind}:${item.id}`, title: pick(text as T) }] : [];
      });
    return [
      section,
      [
        ...of('tour', content.tours, (text) => text.title),
        ...of('attraction', content.attractions, (text) => text.name),
        ...of('itinerary', content.itineraries, (text) => text.title),
        ...of('article', content.articles, (text) => text.title),
      ],
    ];
  });
  return {
    tours: content.tours.map((tour) => ({ id: tour.id, name: nameOf(tour.t, (text) => text.title) })),
    places: content.attractions.map((place) => ({ id: place.id, name: nameOf(place.t, (text) => text.name) })),
    topics: { guide: topics('guide'), history: topics('history') },
    links: Object.fromEntries(links) as EditorOptions['links'],
    sitePhotos: allPhotos().map((photo) => ({
      file: photo.file,
      src: photoUrl(photo, 480),
      alt: altOf(photo, locale),
    })),
  };
};
