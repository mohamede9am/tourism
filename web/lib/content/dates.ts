interface Dated {
  readonly id: string;
  readonly updatedAt: string;
}

/** Left out of the comparison: the date itself, and sources, which the catalogue stores in a shorter form. */
const NOT_COMPARED = new Set(['updatedAt', 'sources', 'tourIds']);

const isEmpty = (value: unknown): boolean =>
  value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0);

/** The same content, whatever the order of the fields, with an empty field and a missing one counted as equal. */
const same = (one: unknown, other: unknown): boolean => {
  if (isEmpty(one) && isEmpty(other)) return true;
  if (typeof one !== 'object' || typeof other !== 'object' || !one || !other) return one === other;
  const keys = new Set([...Object.keys(one), ...Object.keys(other)].filter((key) => !NOT_COMPARED.has(key)));
  return [...keys].every((key) => same((one as Record<string, unknown>)[key], (other as Record<string, unknown>)[key]));
};

/**
 * Copying the site's content into the dashboard is not editing it. An item that still says what the site's own copy
 * says keeps its old date, so the sitemap never tells a search engine that a page changed when it did not.
 */
export const keepDates = <T extends Dated>(own: readonly T[], edited: readonly T[]): readonly T[] =>
  edited.map((item) => {
    const before = own.find(({ id }) => id === item.id);
    return before && same(before, item) ? { ...item, updatedAt: before.updatedAt } : item;
  });

/** The site's own order, new items last. The catalogue sends the last edited first, which would shuffle every list. */
export const keepOrder = <T extends Dated>(own: readonly T[], edited: readonly T[]): readonly T[] => {
  const place = new Map(own.map(({ id }, index) => [id, index]));
  const at = ({ id }: T): number => place.get(id) ?? own.length;
  return [...edited].sort((one, other) => at(one) - at(other));
};

/** The catalogue's version of a list, in the order and with the dates a visitor and a search engine already know. */
export const fromCatalogue = <T extends Dated>(own: readonly T[], edited: readonly T[]): readonly T[] =>
  edited.length > 0 ? keepOrder(own, keepDates(own, edited)) : own;
