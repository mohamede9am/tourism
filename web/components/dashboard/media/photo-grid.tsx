'use client';

import { Check } from 'lucide-react';
import { useDash } from '../providers';
import { cn } from '../ui/button';

export interface GridPhoto {
  /** `library:<id>` or `site:<file>`: how an article names the photo. */
  readonly ref: string;
  readonly src: string;
  readonly alt: string;
}

interface PhotoGridProps {
  readonly photos: readonly GridPhoto[];
  /** Photos already chosen, in order; absent when the grid opens photos instead of choosing them. */
  readonly chosen?: readonly string[];
  readonly onPress: (ref: string) => void;
}

export function PhotoGrid({ photos, chosen, onPress }: PhotoGridProps) {
  const { t } = useDash();
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {photos.map((photo) => {
        const place = chosen?.indexOf(photo.ref) ?? -1;
        return (
          <li key={photo.ref}>
            <button
              type="button"
              onClick={() => onPress(photo.ref)}
              {...(chosen ? { 'aria-pressed': place >= 0 } : { title: t.common.edit })}
              className={cn(
                'relative block w-full overflow-hidden rounded-xl border bg-ink/5 text-start',
                place >= 0 ? 'border-primary ring-2 ring-primary' : 'border-line',
              )}
            >
              {/* The library's files are already sized, and the dashboard is private: next/image would add nothing. */}
              <img src={photo.src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <span className="line-clamp-2 min-h-10 px-3 py-2 text-xs">{photo.alt}</span>
              {place >= 0 && (
                <span className="absolute end-2 top-2 flex h-7 min-w-7 items-center justify-center gap-1 rounded-full bg-primary px-1.5 text-xs text-surface">
                  <Check size={14} aria-hidden="true" />
                  <bdi>{place + 1}</bdi>
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
