import { CITY_PAGES } from './place-pages-city';
import { FIELDS_PAGES } from './place-pages-fields';
import { GIZA_PAGES } from './place-pages-giza';
import { MUSEUM_PAGES } from './place-pages-museums';
import { OLD_CITY_PAGES } from './place-pages-old-city';
import type { PlacePage } from './place-kit';

/** The long text of every site the tours visit, by place id. */
export const PLACE_PAGES: Readonly<Record<string, PlacePage>> = {
  ...GIZA_PAGES,
  ...FIELDS_PAGES,
  ...MUSEUM_PAGES,
  ...OLD_CITY_PAGES,
  ...CITY_PAGES,
};
