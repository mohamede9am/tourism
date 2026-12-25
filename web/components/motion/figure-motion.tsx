'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** The numbers of a figure run up to their value. What does it is fetched only by a page that has such a figure. */
const countIn = async (figure: Element): Promise<void> => {
  const { countUp } = await import('./count-up');
  for (const item of figure.querySelectorAll<HTMLElement>('[data-count]')) countUp(item);
};

/**
 * Lets a figure draw itself, and a section or a row of cards arrive, when it is scrolled to. Whatever is already on
 * screen when the page opens is left exactly as the server drew it, so nothing jumps; what is further down is marked
 * `data-armed`, held at its starting state by the stylesheet, and released with `data-seen` as soon as any part of
 * it comes into view, however tall it is. Nothing happens for a visitor who asked for reduced motion, and without
 * this script everything is simply drawn.
 */
export function FigureMotion() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-seen', '');
          watcher.unobserve(entry.target);
          if (entry.target.querySelector('[data-count]')) void countIn(entry.target);
        }
      },
      // Any part of it past a line a little above the bottom edge: a section taller than the screen still counts.
      { threshold: 0, rootMargin: '0px 0px -4% 0px' },
    );
    const moving = '[data-figure]:not([data-armed]), [data-reveal]:not([data-armed]), [data-stagger]:not([data-armed])';
    for (const figure of document.querySelectorAll(moving)) {
      if (figure.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
      figure.setAttribute('data-armed', '');
      watcher.observe(figure);
    }
    // The next page may be drawn into the same elements. Whatever is still waiting is let go, or it would wait forever.
    return () => {
      watcher.disconnect();
      for (const figure of document.querySelectorAll('[data-armed]')) {
        figure.removeAttribute('data-armed');
        figure.removeAttribute('data-seen');
      }
    };
  }, [pathname]);
  return null;
}
