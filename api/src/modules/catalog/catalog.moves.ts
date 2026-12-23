import { isValidSlug, pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { movesBetween, recordMoves, type RedirectsRepository } from '../redirects';

type RouteType = 'tour' | 'attraction' | 'package';
interface Saved {
  readonly status: string;
  readonly texts: Readonly<Record<string, { readonly slug: string } | undefined>>;
}

/**
 * Keeps a published page's old address working when its slug changes. A slug older than today's rules has no address
 * to keep, so it is passed over.
 */
export const followSlugs = async (
  redirects: RedirectsRepository,
  type: RouteType,
  { before, after }: { before: Saved; after: Saved },
): Promise<void> => {
  if (before.status !== 'published') return;
  const usable = (texts: Saved['texts']) =>
    Object.fromEntries(Object.entries(texts).filter(([, text]) => text && isValidSlug(text.slug)));
  const pathOf = (section: string, slug: string) => pathFor(section as SectionCode, { type, slug } as Route);
  await recordMoves(redirects, movesBetween(usable(before.texts), usable(after.texts), pathOf));
};
