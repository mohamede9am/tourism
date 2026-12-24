import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { CardArt } from '@/components/card-art';
import { cardPhoto } from '@/lib/card-photo';
import { hasPoint } from '@/lib/geo';
import { dictionary } from '@/lib/i18n';
import { numberLocale } from '@/lib/language';
import { sceneOfPlaces } from '@/lib/scenes';
import { mapTiles } from '@/lib/site';
import { LazyMap } from './lazy-map';
import type { MapPoint } from './types';

export interface MappedPlace {
  readonly id: string;
  readonly latitude?: number | undefined;
  readonly longitude?: number | undefined;
  readonly text: { readonly slug: string; readonly name: string; readonly summary?: string };
}

interface PlaceMapProps {
  readonly section: SectionCode;
  readonly places: readonly MappedPlace[];
  /** A route: the places are joined by a line in order. Pins are always numbered to match the list. */
  readonly route?: boolean;
  /** List the places under the map. Off when the page already lists them. */
  readonly list?: boolean;
  readonly label: string;
}

/**
 * A map of places with the same places as a plain list under it. The list is server-rendered, so the page says where
 * everything is even before the map loads, and to a reader who never loads it.
 */
export function PlaceMap({ section, places, route = false, list = true, label }: PlaceMapProps) {
  const t = dictionary(section);
  const located = places.filter(hasPoint);
  if (located.length === 0) return null;
  const number = new Intl.NumberFormat(numberLocale(section));
  const points: MapPoint[] = located.map((place, index) => ({
    id: place.id,
    label: place.text.name,
    latitude: place.latitude,
    longitude: place.longitude,
    href: pathFor(section, { type: 'attraction', slug: place.text.slug }),
    badge: number.format(index + 1),
  }));

  return (
    <div>
      <LazyMap
        points={points}
        line={route}
        tiles={mapTiles()}
        linkLabel={t.viewPlace}
        label={label}
        loadingText={t.mapLoading}
        failedText={t.mapFailed}
      />
      {list && (
        <ol className="mt-5 grid gap-2 sm:grid-cols-2 sm:gap-x-6">
          {located.map((place, index) => {
            const photo = cardPhoto(place.id, section);
            return (
              <li key={place.id}>
                <Link
                  href={pathFor(section, { type: 'attraction', slug: place.text.slug })}
                  className="group flex items-center gap-4 rounded-2xl py-2"
                >
                  <span className="relative h-20 w-20 shrink-0">
                    {photo ? (
                      <img
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full rounded-2xl object-cover"
                      />
                    ) : (
                      <span className="block h-full w-full overflow-hidden rounded-2xl">
                        <CardArt scene={sceneOfPlaces([place.id])} sky="gold" id={`map-${place.id}`} />
                      </span>
                    )}
                    <span className="absolute -start-1.5 -top-1.5 grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-semibold text-paper">
                      {number.format(index + 1)}
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="font-semibold underline-offset-4 group-hover:underline">{place.text.name}</span>
                    {place.text.summary && (
                      <span className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{place.text.summary}</span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
