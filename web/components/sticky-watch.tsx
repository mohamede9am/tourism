'use client';

import { useEffect } from 'react';

/**
 * Puts the bar at the bottom of a phone away while the booking box it leads to is on the screen: two buttons for one
 * thing is one too many. Without script the bar simply stays.
 */
export function StickyWatch({ target }: { target: string }) {
  useEffect(() => {
    const box = document.getElementById(target);
    if (!box) return;
    const watch = new IntersectionObserver(([entry]) => {
      document.documentElement.toggleAttribute('data-at-booking', Boolean(entry?.isIntersecting));
    });
    watch.observe(box);
    return () => {
      watch.disconnect();
      document.documentElement.removeAttribute('data-at-booking');
    };
  }, [target]);
  return null;
}
