import type { SavedPackage } from './content/types';
import type { CatalogTour } from './types';

/** Something a booking can be for, with its name in every language it is written in. */
export interface Sellable {
  readonly kind: 'tour' | 'package';
  readonly ref: string;
  readonly title: string;
  readonly names: readonly string[];
}

type Written = Pick<CatalogTour, 'ref' | 'texts'> | Pick<SavedPackage, 'ref' | 'texts'>;

const sellable = (kind: Sellable['kind'], { ref, texts }: Written, locale: 'ar' | 'en'): Sellable => {
  const written = texts as Readonly<Record<string, { readonly title: string } | undefined>>;
  const names = Object.values(written).flatMap((text) => text?.title ?? []);
  return { kind, ref, names, title: written[locale]?.title ?? names[0] ?? ref };
};

export const sellables = (
  tours: readonly CatalogTour[],
  packages: readonly SavedPackage[],
  locale: 'ar' | 'en',
): Sellable[] => [
  ...tours.map((tour) => sellable('tour', tour, locale)),
  ...packages.map((item) => sellable('package', item, locale)),
];

const plain = (text: string): string => text.trim().toLowerCase();

/** What the catalogue calls the thing typed in a booking, so its price and its calendar are found later. */
export const refOf = (items: readonly Sellable[], kind: Sellable['kind'], title: string): string =>
  items.find((item) => item.kind === kind && item.names.some((name) => plain(name) === plain(title)))?.ref ??
  plain(title).replace(/\s+/g, '-').slice(0, 80);
