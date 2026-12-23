'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Lets a figure draw itself when it is scrolled to. A figure that is already on screen when the page opens is left
 * exactly as the server drew it, so nothing jumps; one further down is marked `data-armed`, held at its starting
 * state by the stylesheet, and released with `data-seen` the first time it comes into view. Nothing happens for a
 * visitor who asked for reduced motion, and without this script every figure is simply drawn.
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
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    for (const figure of document.querySelectorAll('[data-figure]:not([data-armed])')) {
      if (figure.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
      figure.setAttribute('data-armed', '');
      watcher.observe(figure);
    }
    return () => watcher.disconnect();
  }, [pathname]);
  return null;
}
