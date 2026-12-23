import type { SectionCode } from '@siyaha/seo-core';
import type { HotelTier } from '@/lib/content/types';
import type { PackageText, SavedPackage } from '@/lib/dashboard/content/types';

export const TIERS: readonly HotelTier[] = ['comfort', 'pyramidsView', 'deluxe', 'luxury'];

/** One day in the form: the tour it runs is shared by the languages, its words are not. */
export interface DayForm {
  readonly tourId: string;
  readonly title: string;
  readonly description: string;
}
export interface PackageForm {
  readonly ref: string;
  readonly status: SavedPackage['status'];
  readonly nights: string;
  readonly tiers: Readonly<Partial<Record<HotelTier, string>>>;
  readonly days: readonly DayForm[];
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly metaDescription: string;
  readonly included: string;
  readonly excluded: string;
}

export const EMPTY_DAY: DayForm = { tourId: '', title: '', description: '' };

const NEW: PackageForm = {
  ref: '',
  status: 'draft',
  nights: '2',
  tiers: { comfort: '' },
  days: [EMPTY_DAY, EMPTY_DAY, EMPTY_DAY],
  slug: '',
  title: '',
  summary: '',
  metaDescription: '',
  included: '',
  excluded: '',
};

const EMPTY_TEXT: PackageText = {
  slug: '',
  title: '',
  summary: '',
  metaDescription: '',
  itinerary: [],
  included: [],
  excluded: [],
  faq: [],
};
const textForm = (text: PackageText) => ({
  slug: text.slug,
  title: text.title,
  summary: text.summary,
  metaDescription: text.metaDescription ?? '',
  included: text.included.join('\n'),
  excluded: text.excluded.join('\n'),
});

export const toPackageForm = (item: SavedPackage | null, section: SectionCode): PackageForm => {
  if (!item) return NEW;
  const text = item.texts[section] ?? EMPTY_TEXT;
  return {
    ref: item.ref,
    status: item.status,
    nights: String(item.nights),
    tiers: Object.fromEntries(
      item.tiers.map(({ tier, fromPriceMinor: cents }) => [tier, cents === undefined ? '' : String(cents / 100)]),
    ),
    days: item.dayTourIds.map((tourId, index) => ({
      tourId: tourId ?? '',
      title: text.itinerary[index]?.title ?? '',
      description: text.itinerary[index]?.description ?? '',
    })),
    ...textForm(text),
  };
};

const toLines = (text: string): string[] =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

/** A day added or taken away changes every language, so the others get a matching list of days. */
const fitDays = (text: PackageText, days: number): PackageText => ({
  ...text,
  itinerary: Array.from(
    { length: days },
    (_day, index) => text.itinerary[index] ?? { title: `${index + 1}`, description: '' },
  ),
});

export const toPackageBody = (form: PackageForm, item: SavedPackage | null, section: SectionCode) => {
  const others = Object.entries(item?.texts ?? {}).filter(([code]) => code !== section);
  return {
    ref: form.ref,
    status: form.status,
    days: form.days.length,
    nights: Number(form.nights),
    dayTourIds: form.days.map((day) => day.tourId || null),
    tiers: TIERS.flatMap((tier) => {
      const price = form.tiers[tier];
      if (price === undefined) return [];
      return [{ tier, ...(price.trim() ? { fromPriceMinor: Math.round(Number(price) * 100) } : {}) }];
    }),
    texts: {
      ...Object.fromEntries(others.map(([code, text]) => [code, fitDays(text, form.days.length)])),
      [section]: {
        slug: form.slug.trim(),
        title: form.title.trim(),
        summary: form.summary.trim(),
        ...(form.metaDescription.trim() ? { metaDescription: form.metaDescription.trim() } : {}),
        itinerary: form.days.map(({ title, description }) => ({
          title: title.trim(),
          description: description.trim(),
        })),
        included: toLines(form.included),
        excluded: toLines(form.excluded),
        faq: item?.texts[section]?.faq ?? [],
      },
    },
  };
};

/** What keeps the form from being saved, as the name of its message; null when nothing does. */
export const packageProblem = (form: PackageForm): 'needTier' | 'needDays' | null => {
  if (Object.values(form.tiers).every((price) => price === undefined)) return 'needTier';
  return form.days.length === 0 || form.days.some((day) => !day.title.trim()) ? 'needDays' : null;
};
