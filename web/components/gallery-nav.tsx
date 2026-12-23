'use client';

import { useEffect, useRef, useState } from 'react';

const BUTTON =
  'grid h-10 w-10 place-items-center rounded-full bg-paper/90 text-ink shadow-md transition-transform hover:scale-105 disabled:opacity-40';

/**
 * The arrows and the count over a gallery. It moves the list that sits before it by one picture and reads the
 * position back from the scroll, so swiping and the arrows always agree.
 */
export function GalleryNav({ count, previous, next }: { count: number; previous: string; next: string }) {
  const self = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const listOf = () => self.current?.parentElement?.querySelector('ul') ?? null;

  useEffect(() => {
    const list = listOf();
    if (!list) return;
    const read = () => setCurrent(Math.round(Math.abs(list.scrollLeft) / Math.max(list.clientWidth, 1)));
    list.addEventListener('scroll', read, { passive: true });
    return () => list.removeEventListener('scroll', read);
  }, []);

  const move = (step: number) => {
    const list = listOf();
    if (!list) return;
    // In a right-to-left page the next picture is to the left, which the browser counts as a negative scroll.
    const forward = getComputedStyle(list).direction === 'rtl' ? -1 : 1;
    list.scrollBy({ left: step * forward * list.clientWidth, behavior: 'smooth' });
  };

  return (
    <div ref={self} className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
      {/* Always "1 / 6", first number first: in a right-to-left page the two would otherwise swap places. */}
      <span dir="ltr" className="rounded-full bg-ink/70 px-3 py-1 text-xs tabular-nums text-paper" aria-live="polite">
        {current + 1} / {count}
      </span>
      <span className="pointer-events-auto flex gap-2">
        <button
          type="button"
          className={BUTTON}
          onClick={() => move(-1)}
          disabled={current === 0}
          aria-label={previous}
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true">
            <path d="M12.5 4l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <button
          type="button"
          className={BUTTON}
          onClick={() => move(1)}
          disabled={current >= count - 1}
          aria-label={next}
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true">
            <path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </span>
    </div>
  );
}
