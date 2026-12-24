import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { PlaceMap, type MappedPlace } from '@/components/map/place-map';
import { PhotoImage } from '@/components/photo';
import { otherPhoto } from '@/lib/content/images';
import type { ItineraryStop } from '@/lib/content/types';
import { DayStrip } from './day-strip';
import { dictionary } from '@/lib/i18n';

interface ItineraryProps {
  readonly section: SectionCode;
  readonly stops: readonly ItineraryStop[];
  /** The attractions this tour visits, used to link each stop and to draw the route. */
  readonly places: readonly MappedPlace[];
}

const DOT: Readonly<Record<NonNullable<ItineraryStop['kind']>, string>> = {
  pickup: 'bg-paper border-ink',
  visit: 'bg-ink border-ink',
  meal: 'bg-paper border-muted',
  dropoff: 'bg-paper border-ink',
};

interface StopProps {
  readonly section: SectionCode;
  readonly stop: ItineraryStop;
  readonly place: MappedPlace | undefined;
  /** The stop's number on the route map, when it has a pin there. */
  readonly pin: number | undefined;
}

function Stop({ section, stop, place, pin }: StopProps) {
  const t = dictionary(section);
  const photo = place && otherPhoto(place.id);
  return (
    <li className="relative grid grid-cols-[3.5rem_1fr] gap-x-4 pb-6 last:pb-0">
      <time className="pt-0.5 text-sm font-medium tabular-nums text-muted" dir="ltr">
        {stop.time ?? ''}
      </time>
      <div className="relative flex items-start gap-4 border-s border-line ps-6">
        {pin === undefined ? (
          <span
            aria-hidden="true"
            className={`absolute -start-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${DOT[stop.kind ?? 'visit']}`}
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute -start-3 top-0.5 grid h-6 w-6 place-items-center rounded-full bg-ink text-xs font-semibold text-paper"
          >
            {pin}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold">
            {place ? (
              <Link
                href={pathFor(section, { type: 'attraction', slug: place.text.slug })}
                className="underline underline-offset-4"
              >
                {stop.name}
              </Link>
            ) : (
              stop.name
            )}
          </h3>
          {stop.minutes !== undefined && (
            <p className="text-sm text-muted">
              {t.about} {stop.minutes} {t.minutes}
            </p>
          )}
          <p className="mt-1 text-muted">{stop.description}</p>
        </div>
        {photo && (
          <PhotoImage
            photo={photo}
            section={section}
            sizes="(min-width: 640px) 128px, 80px"
            className="aspect-square w-20 shrink-0 rounded-xl bg-line object-cover sm:aspect-[4/3] sm:w-32"
          />
        )}
      </div>
    </li>
  );
}

/** The day hour by hour, then the same stops as a route on the map. */
export function Itinerary({ section, stops, places }: ItineraryProps) {
  const t = dictionary(section);
  const byId = new Map(places.map((place) => [place.id, place]));
  const route = stops.flatMap((stop) => {
    const place = stop.attractionId ? byId.get(stop.attractionId) : undefined;
    return place ? [place] : [];
  });
  const timed = stops.some((stop) => stop.time);

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{t.itinerary}</h2>
      <div className="mt-4 rounded-2xl border border-line bg-paper p-5 sm:p-6">
        <DayStrip section={section} stops={stops} />
        <ol>
          {stops.map((stop) => {
            const place = stop.attractionId ? byId.get(stop.attractionId) : undefined;
            const position = place ? route.indexOf(place) : -1;
            return (
              <Stop
                key={`${stop.time ?? ''}-${stop.name}`}
                section={section}
                stop={stop}
                place={place}
                pin={position >= 0 ? position + 1 : undefined}
              />
            );
          })}
        </ol>
        {timed && <p className="mt-5 border-t border-line pt-4 text-sm text-muted">{t.timesNote}</p>}
      </div>
      {route.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-3 text-lg font-semibold">{t.routeMap}</h3>
          <PlaceMap section={section} places={route} route list={false} label={t.routeMap} />
        </div>
      )}
    </section>
  );
}
