'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ExplorerPlace, ExplorerTheme } from '@/lib/home-data';

const CHIP = 'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors';

function Tile({ place, large }: { place: ExplorerPlace; large: boolean }) {
  const span = large ? 'sm:col-span-2 sm:row-span-2' : '';
  if (!place.photo) {
    return (
      <li className={span}>
        <Link
          href={place.path}
          className="lift flex h-full min-h-24 items-end rounded-2xl border border-line bg-paper p-4 font-semibold hover:border-accent"
        >
          {place.name}
        </Link>
      </li>
    );
  }
  return (
    <li className={span}>
      <Link href={place.path} className="lift group relative block h-full overflow-hidden rounded-xl bg-line">
        <img
          src={place.photo.src}
          srcSet={place.photo.srcSet}
          sizes={large ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 1024px) 280px, 50vw'}
          width={place.photo.width}
          height={place.photo.height}
          alt={place.photo.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 font-semibold text-white">
          {place.name}
        </span>
      </Link>
    </li>
  );
}

/**
 * The places of the city by theme. Every theme's places are in the page from the start, so each one is a link a
 * search engine can follow; choosing a theme only decides which group is shown.
 */
export function PlaceExplorer({ themes, onMap }: { themes: readonly ExplorerTheme[]; onMap: string }) {
  const [chosen, setChosen] = useState(themes[0]?.id ?? '');
  // A panel moves into place only once the visitor has picked one; the first is simply there.
  const [touched, setTouched] = useState(false);
  const choose = (id: string): void => {
    setTouched(true);
    setChosen(id);
  };
  return (
    <div>
      <div role="tablist" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {themes.map((theme) => (
          <button
            key={theme.id}
            type="button"
            role="tab"
            id={`explore-tab-${theme.id}`}
            aria-selected={theme.id === chosen}
            aria-controls={`explore-${theme.id}`}
            onClick={() => choose(theme.id)}
            className={`${CHIP} ${
              theme.id === chosen ? 'border-accent bg-accent text-paper' : 'border-line bg-paper hover:border-ink/40'
            }`}
          >
            {theme.name}
          </button>
        ))}
      </div>
      {themes.map((theme) => (
        <div
          key={theme.id}
          role="tabpanel"
          id={`explore-${theme.id}`}
          aria-labelledby={`explore-tab-${theme.id}`}
          hidden={theme.id !== chosen}
          data-fresh={touched ? '' : undefined}
          className="explorer-panel mt-5"
        >
          <p className="max-w-prose text-muted">
            {theme.intro}{' '}
            <Link
              href={theme.mapPath}
              className="inline-block py-2.5 font-medium text-accent underline underline-offset-4"
            >
              {onMap}
            </Link>
          </p>
          <ul className="swipe-row mt-4 sm:auto-rows-fr sm:grid-cols-3 lg:grid-cols-4">
            {theme.places.map((place, index) => (
              <Tile key={place.id} place={place} large={index === 0 && Boolean(place.photo)} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
