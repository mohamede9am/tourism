'use client';

import { ViewTransitions, useTransitionRouter } from 'next-view-transitions';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, type ReactNode } from 'react';
import { linkToMove } from '@/lib/page-move';
import './page-transitions.css';

/** Longer than the change itself, so the names it needs are gone once it has ended. */
const SETTLED_MS = 900;
const MOVING = 'data-moving';

/** On a slow connection the page would stand still while the next one loads, so the plain change is kept there. */
const isSlow = (): boolean => {
  const { connection } = navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } };
  return Boolean(connection?.saveData) || /2g|3g/.test(connection?.effectiveType ?? '');
};

const wantsStill = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smaller than this it is an icon, not the picture of a card. */
const PICTURE_WIDTH = 120;

const pictureOf = (link: HTMLAnchorElement): HTMLElement | SVGElement | undefined =>
  [...link.querySelectorAll<HTMLElement | SVGElement>('img, svg')].find(
    (item) => item.getBoundingClientRect().width >= PICTURE_WIDTH,
  );

/**
 * Follows links with a change of scene instead of a cut: the picture of the card that was tapped grows into the next
 * page's opening. One listener for the whole site, so no page and no link knows about it. Anything it is not sure of
 * is left to the browser and to Next, exactly as before.
 */
function LinkWatch() {
  const router = useTransitionRouter();
  const pathname = usePathname();

  // The next page is in place: from here on the opening is its own.
  useLayoutEffect(() => {
    const page = document.documentElement;
    if (!page.hasAttribute(MOVING)) return undefined;
    page.setAttribute(MOVING, 'page');
    const timer = window.setTimeout(() => page.removeAttribute(MOVING), SETTLED_MS);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!('startViewTransition' in document)) return undefined;
    const page = document.documentElement;
    const follow = (event: MouseEvent): void => {
      const link = linkToMove(event, window.location);
      if (!link || wantsStill() || isSlow()) return;
      // Next's own link sees that the click was taken and does nothing; everything else that listens still hears it.
      event.preventDefault();
      const picture = pictureOf(link);
      if (picture) picture.style.viewTransitionName = 'page-picture';
      page.setAttribute(MOVING, picture ? 'card' : 'page');
      router.push(link.pathname + link.search + link.hash);
    };
    const back = (): void => {
      if (!wantsStill()) page.setAttribute(MOVING, 'page');
    };
    document.addEventListener('click', follow, { capture: true });
    window.addEventListener('popstate', back, { capture: true });
    return () => {
      document.removeEventListener('click', follow, { capture: true });
      window.removeEventListener('popstate', back, { capture: true });
    };
  }, [router]);
  return null;
}

export function PageTransitions({ children }: { children: ReactNode }) {
  return (
    <ViewTransitions>
      {children}
      <LinkWatch />
    </ViewTransitions>
  );
}
