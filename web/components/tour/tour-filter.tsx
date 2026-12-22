'use client';

import Link from 'next/link';
import { useState } from 'react';

export interface FilterTour {
  readonly id: string;
  readonly title: string;
  readonly path: string;
  readonly hours: number;
  readonly categoryIds: readonly string[];
  /** Already formatted on the server: duration and price lines. */
  readonly durationText: string;
  readonly priceText: string;
}

export interface TourFilterCopy {
  readonly all: string;
  readonly type: string;
  readonly length: string;
  readonly halfDay: string;
  readonly fullDay: string;
  readonly none: string;
}

interface TourFilterProps {
  readonly tours: readonly FilterTour[];
  readonly categories: readonly { id: string; name: string }[];
  readonly copy: TourFilterCopy;
}

type Length = 'all' | 'half' | 'full';
/** A tour of up to this many hours counts as a half day. */
const HALF_DAY_HOURS = 5;

const CHIP = 'rounded-full border px-4 py-2 text-sm transition-colors';
const chip = (active: boolean) =>
  `${CHIP} ${active ? 'border-ink bg-ink text-paper' : 'border-line bg-paper hover:border-ink'}`;

const fits = (tour: FilterTour, category: string, length: Length): boolean =>
  (category === 'all' || tour.categoryIds.includes(category)) &&
  (length === 'all' || (length === 'half') === tour.hours <= HALF_DAY_HOURS);

/**
 * Filters the list in the browser, so there is one indexable tours page and no thin filtered copies of it. A client
 * component because the choice is state; every card is still in the server-rendered HTML.
 */
export function TourFilter({ tours, categories, copy }: TourFilterProps) {
  const [category, setCategory] = useState('all');
  const [length, setLength] = useState<Length>('all');
  const shown = tours.filter((tour) => fits(tour, category, length));
  // A length nobody can pick a tour from is not offered; with one length only, the whole row goes.
  const offered = (
    [
      { id: 'half', name: copy.halfDay },
      { id: 'full', name: copy.fullDay },
    ] as const
  ).filter((item) => tours.some((tour) => fits(tour, 'all', item.id)));
  const lengths: readonly { id: Length; name: string }[] =
    offered.length > 1 ? [{ id: 'all', name: copy.all }, ...offered] : [];

  return (
    <div>
      <div className="space-y-3">
        <div role="group" aria-label={copy.type} className="flex flex-wrap gap-2">
          {[{ id: 'all', name: copy.all }, ...categories].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className={chip(category === item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div role="group" aria-label={copy.length} hidden={lengths.length === 0} className="flex flex-wrap gap-2">
          {lengths.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={length === item.id}
              onClick={() => setLength(item.id)}
              className={chip(length === item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length}
      </p>
      {shown.length === 0 && <p className="mt-8 text-muted">{copy.none}</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((tour) => (
          <article key={tour.id} className="flex flex-col gap-3 rounded-lg border border-line bg-paper p-5">
            <h2 className="text-lg font-semibold">
              <Link href={tour.path} className="underline-offset-4 hover:underline">
                {tour.title}
              </Link>
            </h2>
            <p className="text-sm text-muted">{tour.durationText}</p>
            <p className="text-sm text-muted">{tour.priceText}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
