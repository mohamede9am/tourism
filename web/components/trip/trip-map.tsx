import type { BuilderPlace } from '@/lib/trip-data';
import type { TripDay } from '@/lib/trip';
import type { TripCopy } from '@/lib/trip-copy';

/** The part of the map that holds every place, and its size on the drawing: one scale for both directions. */
const WEST = 31.055;
const NORTH = 30.085;
const SCALE = 1000;
/** A degree of longitude is shorter than one of latitude this far north. */
const SQUEEZE = 0.866;

const project = ({ lat, lng }: { lat: number; lng: number }) => ({
  x: (lng - WEST) * SCALE * SQUEEZE,
  y: (NORTH - lat) * SCALE,
});

const RIVER = 'M150 -10C146 18 158 34 152 58S160 92 170 118S184 170 204 208S214 262 200 330';
export const DAY_COLOURS = ['#ffd08a', '#7fd6cf', '#f79a83', '#b9c8ff', '#d9e58a', '#f3a8d0', '#9fe0a6', '#e8c9a0'];
export const dayColour = (index: number): string => DAY_COLOURS[index % DAY_COLOURS.length] ?? '#ffd08a';

interface TripMapProps {
  readonly places: readonly BuilderPlace[];
  readonly days: readonly TripDay[];
  readonly copy: TripCopy;
}

/** The visitor's places on a sketch of the city, each day joined up in a colour of its own. */
export function TripMap({ places, days, copy }: TripMapProps) {
  const dayOf = new Map(days.flatMap((day, index) => day.placeIds.map((id) => [id, index] as const)));
  const byId = new Map(places.map((place) => [place.id, place]));
  const points = (day: TripDay) =>
    day.placeIds.flatMap((id) => {
      const at = byId.get(id)?.at;
      return at ? [project(at)] : [];
    });
  return (
    <figure>
      <svg viewBox="0 0 232 318" className="trip-map" role="img" aria-label={copy.map}>
        <path d={RIVER} fill="none" stroke="#2f5a48" strokeWidth="46" opacity="0.55" />
        <path d={RIVER} fill="none" stroke="#2b8f9e" strokeWidth="8" />
        <text x="206" y="196" fontSize="9" textAnchor="middle" fill="#8fd3da" className="trip-map-name">
          {copy.nile}
        </text>
        {days.map((day, index) => (
          <polyline
            key={day.placeIds.join()}
            points={points(day)
              .map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`)
              .join(' ')}
            pathLength={1}
            stroke={dayColour(index)}
            className="trip-line"
          />
        ))}
        {places.map((place) => {
          if (!place.at) return null;
          const { x, y } = project(place.at);
          const day = dayOf.get(place.id);
          const on = day !== undefined;
          return (
            <circle
              key={place.id}
              cx={x}
              cy={y}
              r={on ? 5 : 2.4}
              fill={on ? dayColour(day) : '#ffffff'}
              opacity={on ? 1 : 0.35}
              className="trip-dot"
            />
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs leading-relaxed text-[#a9b8bf]">{copy.mapNote}</figcaption>
    </figure>
  );
}
