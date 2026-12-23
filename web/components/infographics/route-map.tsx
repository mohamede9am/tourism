import type { Infographic } from '@/lib/content/types';
import { distanceKm as exactKm, roughKm } from '@/lib/geo';

type MapFigure = Extract<Infographic, { type: 'map' }>;
type Point = MapFigure['items'][number] & { readonly x: number; readonly y: number };

const WIDTH = 300;
const PAD = 34;
/** About how wide one letter of a place's name is drawn, to keep the name inside the sheet. */
const LETTER = 7.6;
/** The same for the smaller letters of a line's length. */
const LETTER_SMALL = 6;
const rad = (degrees: number): number => (degrees * Math.PI) / 180;

/** The straight-line distance between two places of the figure, as it may be quoted (see `roughKm`). */
export const distanceKm = (a: { lat: number; lng: number }, b: { lat: number; lng: number }): number =>
  roughKm(exactKm({ latitude: a.lat, longitude: a.lng }, { latitude: b.lat, longitude: b.lng }));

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
  const points: Point[] = figure.items.map((item, index) => ({
    ...item,
    x: PAD + ((xs[index] ?? 0) - Math.min(...xs)) * scale + (WIDTH - PAD * 2 - spanX * scale) / 2,
    y: PAD + (Math.max(...lats) - item.lat) * scale,
  }));
  return { points, height };
};

/** Where a name may sit around its dot. `angle` is the direction from the dot, in degrees, east being zero. */
const SPOTS = [
  { dx: 0, dy: -14, anchor: 'middle', angle: -90 },
  { dx: 0, dy: 22, anchor: 'middle', angle: 90 },
  { dx: 13, dy: 4, anchor: 'start', angle: 0 },
  { dx: -13, dy: 4, anchor: 'end', angle: 180 },
] as const;
type Spot = (typeof SPOTS)[number];

const apart = (a: number, b: number): number => {
  const turn = Math.abs(a - b) % 360;
  return turn > 180 ? 360 - turn : turn;
};

/** The directions of the lines that leave a place. */
const linesFrom = (index: number, points: readonly Point[], routes: MapFigure['routes']): number[] => {
  const here = points[index];
  return routes.flatMap((route) => {
    const other = route.from === index ? points[route.to] : route.to === index ? points[route.from] : undefined;
    return here && other ? [(Math.atan2(other.y - here.y, other.x - here.x) * 180) / Math.PI] : [];
  });
};

interface Name {
  readonly x: number;
  readonly y: number;
  readonly anchor: Spot['anchor'];
  /** Three points along the written name, so a line's length is kept clear of it. */
  readonly across: readonly { x: number; y: number }[];
}

/** The name goes where it is furthest from every line that leaves its dot, and where it still fits on the sheet. */
const nameSpot = (point: Point, lines: readonly number[]): Name => {
  const wide = point.label.length * LETTER;
  const fits = (spot: Spot): boolean =>
    spot.anchor === 'middle' ||
    (spot.anchor === 'start' ? point.x + spot.dx + wide <= WIDTH : point.x + spot.dx - wide >= 0);
  const clear = (spot: Spot): number => Math.min(180, ...lines.map((line) => apart(line, spot.angle)));
  const spot = SPOTS.filter(fits).reduce<Spot>((best, next) => (clear(next) > clear(best) ? next : best), SPOTS[0]);
  // A name above or below its dot is kept inside the sheet when the dot is near an edge.
  const x = spot.anchor === 'middle' ? Math.min(Math.max(point.x, wide / 2 + 2), WIDTH - wide / 2 - 2) : point.x;
  const at = { x: x + spot.dx, y: point.y + spot.dy };
  const side = { start: 1, middle: 0, end: -1 }[spot.anchor];
  const centre = at.x + (side * wide) / 2;
  const across = [-wide / 4, 0, wide / 4].map((shift) => ({ x: centre + shift, y: at.y - 4 }));
  return { ...at, anchor: spot.anchor, across };
};

/** How far a point is from a line between two places. */
const farFrom = (point: { x: number; y: number }, a: Point, b: Point): number => {
  const span = (b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1;
  const along = Math.min(1, Math.max(0, ((point.x - a.x) * (b.x - a.x) + (point.y - a.y) * (b.y - a.y)) / span));
  return Math.hypot(point.x - (a.x + along * (b.x - a.x)), point.y - (a.y + along * (b.y - a.y)));
};

/** Where a line's length may be written around its middle: under it, over it, to its right or to its left. */
const LENGTH_SPOTS = [
  { dx: 0, dy: 15, anchor: 'middle', side: 0 },
  { dx: 0, dy: -10, anchor: 'middle', side: 0 },
  { dx: 8, dy: 0, anchor: 'start', side: 1 },
  { dx: -8, dy: 0, anchor: 'end', side: -1 },
] as const;

interface Drawn {
  readonly lines: readonly (readonly [Point, Point])[];
  /** What is already on the sheet besides the lines: the dots and the written names. */
  readonly points: readonly { x: number; y: number }[];
}

/** The length goes where its middle is furthest from every line and every dot, so it is never written across one. */
const lengthSpot = (text: string, [a, b]: readonly [Point, Point], drawn: Drawn) => {
  const half = (text.length * LETTER_SMALL) / 2;
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const placed = LENGTH_SPOTS.map((spot) => {
    const centre = { x: mid.x + spot.dx + spot.side * half, y: mid.y + spot.dy };
    const clear = Math.min(
      ...drawn.lines.map(([from, to]) => farFrom(centre, from, to)),
      ...drawn.points.map((point) => Math.hypot(centre.x - point.x, centre.y - point.y)),
    );
    return { x: mid.x + spot.dx, y: mid.y + spot.dy, anchor: spot.anchor, clear };
  });
  return placed.reduce((best, next) => (next.clear > best.clear ? next : best));
};

/** One route: a dashed line and, beside its middle, its straight-line length. */
function RouteLine({ line, drawn }: { line: readonly [Point, Point]; drawn: Drawn }) {
  const [a, b] = line;
  const text = `≈ ${distanceKm(a, b)} km`;
  const spot = lengthSpot(text, line, drawn);
  return (
    <g>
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
        x={spot.x}
        y={spot.y}
        textAnchor={spot.anchor}
        className="fill-muted text-[11px]"
        dominantBaseline="middle"
        direction="ltr"
      >
        {text}
      </text>
    </g>
  );
}

/**
 * A small map drawn by us: the places as dots, the routes as dashed lines with their length. It shows where things
 * are in relation to each other and how far apart, which is what a reader of a battle, a journey or a day out needs.
 */
export function RouteMap({ figure }: { figure: MapFigure }) {
  const { points, height } = project(figure);
  const lines = figure.routes.flatMap((route) => {
    const a = points[route.from];
    const b = points[route.to];
    return a && b ? [[a, b] as const] : [];
  });
  const names = points.map((point, index) => nameSpot(point, linesFrom(index, points, figure.routes)));
  const taken = [...points, ...names.flatMap((name) => name.across)];
  return (
    <div>
      {/* Left to right inside the drawing in every language, so "start" and "end" mean the same side of a dot. */}
      <svg
        viewBox={`0 0 ${WIDTH} ${height}`}
        role="img"
        aria-label={figure.title}
        className="mx-auto w-full max-w-sm [direction:ltr]"
      >
        {lines.map((line) => (
          <RouteLine key={`${line[0].label}-${line[1].label}`} line={line} drawn={{ lines, points: taken }} />
        ))}
        {points.map((point, index) => {
          const name = names[index];
          if (!name) return null;
          return (
            <g key={point.label}>
              <circle cx={point.x} cy={point.y} r="5" className="fill-accent" />
              <circle cx={point.x} cy={point.y} r="9" className="fill-accent/20" />
              <text x={name.x} y={name.y} textAnchor={name.anchor} className="fill-ink text-[13px] font-semibold">
                {point.label}
              </text>
            </g>
          );
        })}
        <g className="fill-muted text-[11px]">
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
