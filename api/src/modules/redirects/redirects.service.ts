import { HttpError } from '../../infra/http';
import type { Redirect, RedirectInput, RedirectReason, RedirectsRepository } from './redirects.types';

/**
 * Adds a redirect and keeps the whole list one hop deep: what led to the old address is pointed at the new one, and
 * a redirect standing on the new address is dropped, because a real page lives there now.
 */
export const addRedirect = async (
  redirects: RedirectsRepository,
  input: RedirectInput,
  reason: RedirectReason,
): Promise<Redirect> => {
  if (reason === 'manual') {
    const next = await redirects.findByFrom(input.to);
    if (next?.to === input.from) throw new HttpError(409, 'redirect_loop', 'These two pages would lead to each other');
    if (next) return addRedirect(redirects, { from: input.from, to: next.to }, reason);
  } else {
    await redirects.removeByFrom(input.to);
  }
  await redirects.repoint(input.from, input.to);
  return redirects.put(input, reason);
};

export interface Move {
  readonly from: string;
  readonly to: string;
}

/** What a page's new address means for the old one. Called after the page itself was saved. */
export const recordMoves = async (redirects: RedirectsRepository, moves: readonly Move[]): Promise<void> => {
  for (const move of moves) if (move.from !== move.to) await addRedirect(redirects, move, 'slug_change');
};

type Texts = Readonly<Record<string, { readonly slug: string } | undefined>>;

/** The languages whose address changed between two versions of a page, as moves. */
export const movesBetween = (
  before: Texts,
  after: Texts,
  pathOf: (section: string, slug: string, version: 'before' | 'after') => string,
): Move[] =>
  Object.entries(before).flatMap(([section, text]) => {
    const now = after[section];
    if (!text || !now) return [];
    const move = { from: pathOf(section, text.slug, 'before'), to: pathOf(section, now.slug, 'after') };
    return move.from === move.to ? [] : [move];
  });
