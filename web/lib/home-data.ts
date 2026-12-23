import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { cardPhoto, type CardPhoto } from './card-photo';
import { listArticles, listAttractions, listMapThemes } from './content/repository';

/**
 * What the home page's interactive blocks show, built on the server in the page's language. The blocks in the
 * browser only choose between things that are already here, so nothing they show is fetched or made up later.
 */
export interface ExplorerPlace {
  readonly id: string;
  readonly name: string;
  readonly path: string;
  readonly photo?: CardPhoto;
}
export interface ExplorerTheme {
  readonly id: string;
  readonly name: string;
  readonly intro: string;
  readonly mapPath: string;
  readonly places: readonly ExplorerPlace[];
}

/** The theme's introduction was written for its map page; its first sentence is the part that is true anywhere. */
const firstSentence = (text: string): string => {
  const end = text.indexOf('. ');
  return end === -1 ? text : text.slice(0, end + 1);
};

/** The map's themes, each with its places. A place with a photo comes before one without. */
export const explorerThemes = (section: SectionCode): ExplorerTheme[] =>
  listMapThemes(section).map((theme) => {
    const places = listAttractions(section, { themeId: theme.id }).map((place): ExplorerPlace => {
      const photo = cardPhoto(place.id, section);
      return {
        id: place.id,
        name: place.text.name,
        path: pathFor(section, { type: 'attraction', slug: place.text.slug }),
        ...(photo ? { photo } : {}),
      };
    });
    return {
      id: theme.id,
      name: theme.text.name,
      intro: firstSentence(theme.text.intro),
      mapPath: pathFor(section, { type: 'mapTheme', slug: theme.text.slug }),
      places: [...places.filter((place) => place.photo), ...places.filter((place) => !place.photo)],
    };
  });

export interface HomeQuestion {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly path: string;
}

/** The questions people ask before they book a flight, each with the opening answer of the guide that covers it. */
export const homeQuestions = (section: SectionCode, articleIds: readonly string[]): HomeQuestion[] => {
  const guides = listArticles(section, 'guide');
  return articleIds.flatMap((id) => {
    const item = guides.find((guide) => guide.id === id);
    if (!item) return [];
    return [
      {
        id,
        question: item.text.title,
        answer: item.text.answer,
        path: pathFor(section, { type: 'guideArticle', slug: item.text.slug }),
      },
    ];
  });
};
