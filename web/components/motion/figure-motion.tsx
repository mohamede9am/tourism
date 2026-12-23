'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Lets a figure draw itself, and a section or a row of cards arrive, when it is scrolled to. Whatever is already on
 * screen when the page opens is left exactly as the server drew it, so nothing jumps; what is further down is marked
 * `data-armed`, held at its starting state by the stylesheet, and released with `data-seen` as soon as any part of
 * it comes into view, however tall it is. Nothing happens for a visitor who asked for reduced motion, and without
 * this script everything is simply drawn.
 */
/** Lets the home page's other photos load once the page itself has, then starts their loop. */
const startSlides = (): void => {
  for (const slides of document.querySelectorAll('.hero-slides:not([data-ready])')) {
    for (const slide of slides.querySelectorAll('.hero-slide[hidden]')) slide.removeAttribute('hidden');
    slides.setAttribute('data-ready', '');
  }
};

const SLIDES_AFTER_LOAD_MS = 1500;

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
        }
      },
      // Any part of it past a line a little above the bottom edge: a section taller than the screen still counts.
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    );
    const later = () => window.setTimeout(startSlides, SLIDES_AFTER_LOAD_MS);
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later, { once: true });
    const moving = '[data-figure]:not([data-armed]), [data-reveal]:not([data-armed]), [data-stagger]:not([data-armed])';
    for (const figure of document.querySelectorAll(moving)) {
      if (figure.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
      figure.setAttribute('data-armed', '');
      watcher.observe(figure);
    }
    return () => watcher.disconnect();
  }, [pathname]);
  return null;
}
