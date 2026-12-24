'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { measure, type MeasuredEvent } from '@/lib/measure';

const onClick = (event: MouseEvent): void => {
  const link = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-measure]') : null;
  if (link?.dataset.measure) measure(link.dataset.measure as MeasuredEvent);
};

/** Counts page views and presses on anything marked `data-measure`. One listener for the page, whatever is on it. */
export function MeasureVisits() {
  const pathname = usePathname();
  useEffect(() => measure('view', pathname), [pathname]);
  useEffect(() => {
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
