import type { BuilderPlace } from '@/lib/trip-data';
import type { AreaId } from '@/lib/trip';
import type { TripCopy } from '@/lib/trip-copy';

interface TripPlacesProps {
  readonly copy: TripCopy;
  readonly places: readonly BuilderPlace[];
  readonly chosen: ReadonlySet<string>;
  /** Puts places in the trip, or takes them out. */
  set(ids: readonly string[], on: boolean): void;
}

function Tile({ place, on, toggle }: { place: BuilderPlace; on: boolean; toggle(): void }) {
  return (
    <li>
      <button type="button" aria-pressed={on} onClick={toggle} className="trip-tile">
        {place.photo && (
          <img
            src={place.photo.src}
            srcSet={place.photo.srcSet}
            sizes="(min-width: 640px) 170px, 34vw"
            width={place.photo.width}
            height={place.photo.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
        <svg viewBox="0 0 24 24" className="trip-tick" aria-hidden="true">
          <path d={on ? 'M6 12.5l4 4 8-9' : 'M12 6v12M6 12h12'} />
        </svg>
        <span>{place.name}</span>
      </button>
    </li>
  );
}

/** The places as pictures to tap, by the side of the city they are on. */
export function TripPlaces({ copy, places, chosen, set }: TripPlacesProps) {
  const areas = [...new Set(places.map((place) => place.area))] as AreaId[];
  return (
    <div className="space-y-6">
      {areas.map((area) => {
        const here = places.filter((place) => place.area === area);
        const all = here.every((place) => chosen.has(place.id));
        return (
          <section key={area}>
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="font-semibold">{copy.areas[area]}</h4>
              {here.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    set(
                      here.map((place) => place.id),
                      !all,
                    )
                  }
                  className="py-2 text-sm font-medium text-accent underline underline-offset-4"
                >
                  {all ? copy.none : copy.all}
                  <span className="sr-only"> {copy.areas[area]}</span>
                </button>
              )}
            </div>
            <ul className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
              {here.map((place) => {
                const on = chosen.has(place.id);
                return <Tile key={place.id} place={place} on={on} toggle={() => set([place.id], !on)} />;
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
