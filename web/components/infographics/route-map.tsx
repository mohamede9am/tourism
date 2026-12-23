import type { Infographic } from '@/lib/content/types';

type MapFigure = Extract<Infographic, { type: 'map' }>;

const WIDTH = 320;
const PAD = 34;
const EARTH_KM = 6371;
const rad = (degrees: number): number => (degrees * Math.PI) / 180;

/** The distance between two points on the globe, in kilometres, rounded to the nearest ten. */
export const distanceKm = (a: { lat: number; lng: number }, b: { lat: number; lng: number }): number => {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round((2 * EARTH_KM * Math.asin(Math.sqrt(h))) / 10) * 10;
};

/** Places on a flat sheet: longitude shrunk by the latitude, so a kilometre is the same length in both directions. */
const project = (figure: MapFigure) => {
  const lats = figure.items.map((item) => item.lat);
  const lngs = figure.items.map((item) => item.lng);
  const mid = rad((Math.min(...lats) + Math.max(...lats)) / 2);
  const xs = lngs.map((lng) => lng * Math.cos(mid));
  const spanX = Math.max(...xs) - Math.min(...xs) || 1;
  const spanY = Math.max(...lats) - Math.min(...lats) || 1;
  const scale = (WIDTH - PAD * 2) / Math.max(spanX, spanY * 0.8);
  const height = Math.round(spanY * scale + PAD * 2 + 10);
  const points = figure.items.map((item, index) => ({
    ...item,
    x: PAD + ((xs[index] ?? 0) - Math.min(...xs)) * scale + (WIDTH - PAD * 2 - spanX * scale) / 2,
    y: PAD + (Math.max(...lats) - item.lat) * scale,
  }));
  return { points, height };
};

/**
 * A small map drawn by us: the places as dots, the routes as dashed lines with their length. It shows where things
 * were in relation to each other and how far apart, which is what a reader of a battle or a journey needs first.
 */
export function RouteMap({ figure }: { figure: MapFigure }) {
  const { points, height } = project(figure);
  // The southernmost place is named under its dot, so its name does not sit on the line that reaches it.
  const lowest = Math.max(...points.map((point) => point.y));
  return (
    <div>
      <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label={figure.title} className="mx-auto w-full max-w-md">
        {figure.routes.map((route) => {
          const a = points[route.from];
          const b = points[route.to];
          if (!a || !b) return null;
          return (
            <g key={`${route.from}-${route.to}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className="stroke-accent"
                strokeWidth="1.5"
                strokeDasharray="5 4"
                strokeLinecap="round"
              />
              <text
                x={(a.x + b.x) / 2 + 8}
                y={(a.y + b.y) / 2}
                className="fill-muted text-[9px]"
                dominantBaseline="middle"
                direction="ltr"
              >
                ≈ {distanceKm(a, b)} km
              </text>
            </g>
          );
        })}
        {points.map((point) => (
          <g key={point.label}>
            <circle cx={point.x} cy={point.y} r="5" className="fill-accent" />
            <circle cx={point.x} cy={point.y} r="9" className="fill-accent/20" />
            <text
              x={point.x}
              y={point.y === lowest ? point.y + 22 : point.y - 14}
              textAnchor="middle"
              className="fill-ink text-[11px] font-semibold"
            >
              {point.label}
            </text>
          </g>
        ))}
        <g className="fill-muted text-[9px]">
          <path d={`M ${WIDTH - 16} 26 l 4 -12 l 4 12 z`} />
          <text x={WIDTH - 12} y={36} textAnchor="middle" direction="ltr">
            N
          </text>
        </g>
      </svg>
      {figure.items.some((item) => item.note) && (
        <ul className="mt-3 grid gap-1 text-sm text-muted sm:grid-cols-2">
          {figure.items.map((item) =>
            item.note ? (
              <li key={item.label}>
                <span className="font-medium text-ink">{item.label}</span>: {item.note}
              </li>
            ) : null,
          )}
        </ul>
      )}
      {figure.caption && <p className="mt-3 text-sm text-muted">{figure.caption}</p>}
    </div>
  );
}
