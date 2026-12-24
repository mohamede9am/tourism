'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { rememberCode } from '@/lib/booking/code';
import { measure, type MeasuredEvent } from '@/lib/measure';

const onClick = (event: MouseEvent): void => {
  const link = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-measure]') : null;
  if (link?.dataset.measure) measure(link.dataset.measure as MeasuredEvent);
};

/**
 * Counts page views and presses on anything marked `data-measure`, with one listener for the page, whatever is on it.
 * It also keeps a partner's discount code from the link the visitor came by.
 */
export function MeasureVisits() {
  const pathname = usePathname();
  useEffect(() => measure('view', pathname), [pathname]);
  useEffect(() => rememberCode(window.location.search), []);
  useEffect(() => {
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
