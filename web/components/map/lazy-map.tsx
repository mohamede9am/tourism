'use client';

import { useEffect, useRef, useState } from 'react';
import type { MapOptions } from './types';

type State = 'waiting' | 'ready' | 'failed';

interface LazyMapProps extends MapOptions {
  readonly label: string;
  readonly loadingText: string;
  readonly failedText: string;
}

/**
 * The map library is not part of the page's first load: it is fetched when the map scrolls near the screen. A client
 * component because it needs the browser's layout and network; the list of places beside it is server-rendered.
 */
export function LazyMap({ label, loadingText, failedText, ...options }: LazyMapProps) {
  const container = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>('waiting');
  // The points are fixed for a page, so the map is drawn once per mount.
  const settings = useRef(options);

  useEffect(() => {
    const element = container.current;
    if (!element) return undefined;
    let remove: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import('./leaflet-map')
          .then(({ mountMap }) => {
            if (cancelled) return;
            remove = mountMap(element, settings.current);
            setState('ready');
          })
          .catch(() => setState('failed'));
      },
      { rootMargin: '300px' },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
      remove?.();
    };
  }, []);

  return (
    <div className="relative isolate overflow-hidden rounded-lg border border-line bg-line/30">
      {/* Leaflet lays its controls out left to right; the page direction must not flip them. */}
      <div ref={container} dir="ltr" role="region" aria-label={label} className="h-80 w-full sm:h-96" />
      {state !== 'ready' && (
        <p className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center text-sm text-muted">
          {state === 'failed' ? failedText : loadingText}
        </p>
      )}
    </div>
  );
}
