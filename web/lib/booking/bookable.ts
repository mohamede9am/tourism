import type { LevelOffer } from './api';
import generated from '../content/generated/bookable.json';

/** A tour that can be booked and paid for on the site, as the API said when the site was built. */
export interface BookableTour {
  readonly tourRef: string;
  /** The lowest price per adult, in US cents. */
  readonly fromMinor: number;
  readonly maxPartySize: number;
  readonly childPercent?: number;
  readonly priceTiers?: readonly { readonly upTo: number; readonly perPersonMinor: number }[];
  readonly levels?: readonly LevelOffer[];
}

const BOOKABLE = new Map((generated as BookableTour[]).map((item) => [item.tourRef, item]));

export const bookableTour = (tourRef: string): BookableTour | undefined => BOOKABLE.get(tourRef);
