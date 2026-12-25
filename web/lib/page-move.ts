type Click = Pick<MouseEvent, 'defaultPrevented' | 'button' | 'metaKey' | 'ctrlKey' | 'shiftKey' | 'altKey' | 'target'>;
type Here = Pick<Location, 'origin' | 'pathname'>;

const isPlain = (event: Click): boolean =>
  !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

const sectionOf = (pathname: string): string => pathname.split('/')[1] ?? '';

/**
 * The link a click follows to another page of the same language, or null for anything else: a new tab, a download,
 * another site, a part of this page, another language (its page is laid out the other way round).
 */
export const linkToMove = (event: Click, here: Here): HTMLAnchorElement | null => {
  if (!isPlain(event) || !(event.target instanceof Element)) return null;
  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return null;
  if (link.origin !== here.origin || link.pathname === here.pathname) return null;
  return sectionOf(link.pathname) === sectionOf(here.pathname) ? link : null;
};
