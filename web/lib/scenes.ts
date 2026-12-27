import { leadPhoto, type Photo } from './content/images';

/** The drawn places a page can open on, and the hour of the day it opens at. */
export type SceneId = 'giza' | 'babylon' | 'minarets' | 'today' | 'desert' | 'river';
export type SkyId = 'dawn' | 'day' | 'gold' | 'dusk' | 'night';

export interface Backdrop {
  readonly scene: SceneId;
  readonly sky: SkyId;
}

const at = (scene: SceneId, sky: SkyId): Backdrop => ({ scene, sky });

/** The index pages, by route type. */
export const PAGE_BACKDROPS: Readonly<Record<string, Backdrop>> = {
  toursIndex: at('giza', 'gold'),
  attractionsIndex: at('minarets', 'day'),
  mapIndex: at('babylon', 'gold'),
  packages: at('today', 'dusk'),
  itinerariesIndex: at('giza', 'dusk'),
  historyIndex: at('giza', 'night'),
  audioIndex: at('giza', 'gold'),
  guideIndex: at('babylon', 'day'),
  planYourTrip: at('river', 'dawn'),
  search: at('river', 'day'),
  reviews: at('river', 'gold'),
  static: at('river', 'dusk'),
  legal: at('river', 'night'),
};
const FALLBACK = at('river', 'day');
export const backdropOf = (routeType: string): Backdrop => PAGE_BACKDROPS[routeType] ?? FALLBACK;

const PLACE_SCENES: Readonly<Record<Exclude<SceneId, 'desert' | 'river'>, readonly string[]>> = {
  giza: [
    'giza-pyramids',
    'sphinx',
    'great-pyramid',
    'khafre-pyramid',
    'menkaure-pyramid',
    'saqqara',
    'dahshur',
    'memphis',
    'step-pyramid',
    'bent-pyramid',
    'red-pyramid',
  ],
  babylon: ['babylon-fortress', 'hanging-church', 'coptic-museum', 'ben-ezra'],
  minarets: [
    'citadel',
    'sultan-hassan',
    'ibn-tulun',
    'al-azhar',
    'khan-el-khalili',
    'muhammad-ali-mosque',
    'al-muizz-street',
  ],
  today: ['gem', 'egyptian-museum', 'nmec'],
};

/** The drawing for a page about places: the side of the city its first place is on. */
export const sceneOfPlaces = (placeIds: readonly string[]): SceneId => {
  const first = placeIds[0];
  if (!first) return 'desert';
  const found = Object.entries(PLACE_SCENES).find(([, ids]) => ids.includes(first));
  return (found?.[0] as SceneId | undefined) ?? 'river';
};

/** Articles told as a story right under their opening start on empty land, so the story is the first to build on it. */
const ARTICLE_BACKDROPS: Readonly<Record<string, Backdrop>> = {
  'how-pyramids-built': at('desert', 'dawn'),
  'tutankhamun-tomb-and-treasure': at('desert', 'night'),
};
const HISTORY_SKIES: readonly SkyId[] = ['dusk', 'gold', 'night', 'dawn'];
const GUIDE_SKIES: readonly SkyId[] = ['day', 'gold', 'dawn'];

interface ArticleLike {
  readonly id: string;
  readonly kind: 'guide' | 'history';
  readonly attractionIds: readonly string[];
}

/** An article always opens at the same hour, and its neighbours at others. */
export const backdropOfArticle = ({ id, kind, attractionIds }: ArticleLike): Backdrop => {
  const own = ARTICLE_BACKDROPS[id];
  if (own) return own;
  const skies = kind === 'history' ? HISTORY_SKIES : GUIDE_SKIES;
  const sky = skies[[...id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % skies.length] ?? 'dusk';
  return at(kind === 'guide' && attractionIds.length === 0 ? 'today' : sceneOfPlaces(attractionIds), sky);
};

/** A photo for a page about places, or none when no place it names has one. */
export const photoOfPlaces = (pageIds: readonly string[]): Photo | undefined => {
  const id = pageIds.find((pageId) => leadPhoto(pageId));
  return id ? leadPhoto(id) : undefined;
};
