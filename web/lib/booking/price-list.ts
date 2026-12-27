import type { SectionCode } from '@siyaha/seo-core';
import { sellingPrices, type SellingPrices } from '../content/seed/prices';
import { inLanguage } from '../language';
import type { LevelOffer } from './api';
import { bookableTour, type BookableTour } from './bookable';

export interface PriceList extends BookableTour {
  /** Booked and paid for on the site. When false the price is shown and the date is agreed in the chat. */
  readonly online: boolean;
}

/** A level holds English and Arabic, like everything the team writes. German reads its own words in English's place. */
const levelIn = (section: SectionCode, level: SellingPrices['levels'][number]): LevelOffer => {
  const { de, includesDe, ...offer } = level;
  const german = { ...offer, en: de, includesEn: includesDe };
  return inLanguage(section, { en: offer, ar: offer, de: german });
};

/**
 * A tour's price list: the one its schedule sells from when it is booked online, the one the site was given before
 * that, or none, when the price is asked for.
 */
export const priceListOf = (section: SectionCode, tourId: string): PriceList | undefined => {
  const online = bookableTour(tourId);
  if (online) return { ...online, online: true };
  const prices = sellingPrices[tourId];
  if (!prices) return undefined;
  const { priceTiers, maxPartySize, childPercent, levels } = prices;
  return {
    ...{ tourRef: tourId, online: false, priceTiers, maxPartySize, childPercent },
    fromMinor: Math.min(...priceTiers.map(({ perPersonMinor }) => perPersonMinor)),
    levels: levels.map((level) => levelIn(section, level)),
  };
};
