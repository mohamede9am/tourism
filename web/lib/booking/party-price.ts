import type { LevelOffer } from './api';
import type { BookableTour } from './bookable';

/** What an adult pays in a party of this size on an ordinary day, in US cents. */
export const pricePerPerson = (
  { priceTiers = [] }: Pick<BookableTour, 'priceTiers'>,
  people: number,
  level?: LevelOffer,
): number | null => {
  const tier = priceTiers.find(({ upTo }) => people <= upTo) ?? priceTiers.at(-1);
  return tier ? tier.perPersonMinor + (level?.addPerPersonMinor ?? 0) : null;
};

export const includesOf = ({ includesEn, includesAr }: LevelOffer, locale: string): readonly string[] =>
  locale.startsWith('ar') && includesAr.length > 0 ? includesAr : includesEn;

/** The level just under this one, whose contents it adds to. */
export const levelUnder = (levels: readonly LevelOffer[], id: string): LevelOffer | undefined =>
  levels[levels.findIndex((item) => item.id === id) - 1];
