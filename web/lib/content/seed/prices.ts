import type { LevelOffer } from '../../booking/api';

/**
 * The selling prices, set on 27 December 2026 at the owner's request from the prices of competing private tours
 * (`docs/strategy/08-competitor-prices.md`), before the partner's own prices were known. They are shown on the site and
 * confirmed in the chat; booking online opens per tour in the dashboard, where the schedule's own list takes over.
 * What the partner charges, and what is left for us, never belongs here: this repository is public.
 */
export interface SellingPrices {
  /** US cents for each adult, by how many are going: the first step that covers the party. */
  readonly priceTiers: readonly { readonly upTo: number; readonly perPersonMinor: number }[];
  readonly maxPartySize: number;
  readonly childPercent: number;
  readonly levels: readonly (LevelOffer & { readonly de: string; readonly includesDe: readonly string[] })[];
}

const MAX_PARTY = 8;
const CHILD_PERCENT = 70;

/** Dollars a person in a party of 1, 2, 3, 4 to 5, and 6 to 8. A second car, or a bigger one, comes in from four. */
type Steps = readonly [one: number, two: number, three: number, upToFive: number, upToEight: number];
const SIZES = [1, 2, 3, 5, MAX_PARTY] as const;

const tiersOf = (steps: Steps) => SIZES.map((upTo, at) => ({ upTo, perPersonMinor: (steps[at] ?? 0) * 100 }));

const ESSENTIAL = {
  ...{ id: 'essential', en: 'Essential', ar: 'الأساسي', de: 'Basis', suggested: false },
  includesEn: [
    'A private guide and a private car',
    'Entry tickets for the places of the day',
    'Lunch',
    'No shopping stops',
    'What to tip, written before you book',
  ],
  includesAr: [
    'مرشد خاص وسيارة خاصة',
    'تذاكر دخول أماكن اليوم',
    'الغداء',
    'بلا توقف في محلات',
    'الإكرامية المعتادة مكتوبة قبل الحجز',
  ],
  includesDe: [
    'Eigener Guide und eigenes Auto',
    'Eintrittskarten für die Orte des Tages',
    'Mittagessen',
    'Keine Verkaufsstopps',
    'Übliche Trinkgelder vor der Buchung angegeben',
  ],
} as const;

const COMFORT = {
  ...{ id: 'comfort', en: 'Comfort', ar: 'المريح', de: 'Komfort', suggested: true },
  includesEn: [
    'A newer car',
    'A better restaurant',
    'Change your date free up to 24 hours before',
    'A number that answers all day',
  ],
  includesAr: ['سيارة أحدث', 'مطعم أفضل', 'تغيير الموعد مجانًا حتى 24 ساعة قبله', 'رقم يرد عليك طوال اليوم'],
  includesDe: [
    'Ein neueres Auto',
    'Ein besseres Restaurant',
    'Termin bis 24 Stunden vorher kostenlos ändern',
    'Eine Nummer, die den ganzen Tag antwortet',
  ],
} as const;

const ARRANGED = {
  ...{ id: 'arranged', en: 'Everything arranged', ar: 'كله علينا', de: 'Alles inklusive', suggested: false },
  includesEn: ['Tips for the guide and the driver', 'A photographer for an hour'],
  includesAr: ['إكرامية المرشد والسائق', 'مصور لمدة ساعة'],
  includesDe: ['Trinkgeld für Guide und Fahrer', 'Ein Fotograf für eine Stunde'],
} as const;

/** What one tour's top level has that the others' have not. */
interface Extra {
  readonly en: string;
  readonly ar: string;
  readonly de: string;
}

const levelsOf = (comfort: number, arranged: number, extra?: Extra): SellingPrices['levels'] => [
  { ...ESSENTIAL, addPerPersonMinor: 0 },
  { ...COMFORT, addPerPersonMinor: comfort * 100 },
  {
    ...ARRANGED,
    includesEn: [...ARRANGED.includesEn, ...(extra ? [extra.en] : [])],
    includesAr: [...ARRANGED.includesAr, ...(extra ? [extra.ar] : [])],
    includesDe: [...ARRANGED.includesDe, ...(extra ? [extra.de] : [])],
    addPerPersonMinor: arranged * 100,
  },
];

const list = (steps: Steps, levels: SellingPrices['levels']): SellingPrices => ({
  priceTiers: tiersOf(steps),
  maxPartySize: MAX_PARTY,
  childPercent: CHILD_PERCENT,
  levels,
});

const GREAT_PYRAMID: Extra = {
  en: 'The ticket to go inside the Great Pyramid',
  ar: 'تذكرة دخول الهرم الأكبر من الداخل',
  de: 'Die Eintrittskarte ins Innere der Großen Pyramide',
};

/** By the tour's id in the catalogue. A tour that is not here is asked about. */
export const sellingPrices: Readonly<Record<string, SellingPrices>> = {
  'pyramids-gem': list([229, 145, 129, 119, 109], levelsOf(30, 104, GREAT_PYRAMID)),
  'pyramid-fields': list([145, 89, 79, 75, 69], levelsOf(20, 66)),
  'old-city': list([139, 85, 75, 69, 62], levelsOf(20, 64)),
  'museums-day': list([145, 89, 79, 75, 69], levelsOf(20, 66)),
  'alexandria-day': list([215, 125, 109, 99, 89], levelsOf(24, 84)),
};

/** What can be added when booking online. Sent to the dashboard with the prices. */
export const sellingExtras = {
  photographer: { en: 'Photographer for up to two hours', ar: 'مصور حتى ساعتين', priceMinor: 9900, per: 'party' },
  airport: {
    en: 'Airport welcome and transfer to your hotel',
    ar: 'استقبال في المطار وتوصيل إلى الفندق',
    priceMinor: 5900,
    per: 'party',
  },
  'dinner-cruise': { en: 'Dinner cruise on the Nile', ar: 'عشاء على مركب في النيل', priceMinor: 6900, per: 'person' },
} as const;
