import type { Span } from './period';

/** A scale of years to draw on: its two ends and the round years to label between them. */
export interface Axis {
  readonly min: number;
  readonly max: number;
  readonly ticks: readonly number[];
}

/** A round number of years near the one asked for: 1, 2 or 5 times a power of ten. */
const niceStep = (rough: number): number => {
  const power = 10 ** Math.floor(Math.log10(Math.max(rough, 1)));
  const fraction = rough / power;
  const nice = fraction < 1.5 ? 1 : fraction < 3.5 ? 2 : fraction < 7.5 ? 5 : 10;
  return Math.max(1, nice * power);
};

const TICKS_WANTED = 4;
/** Room left at each end so a mark at the first or last year is not drawn on the edge. */
const MARGIN = 0.04;

/** The scale that holds every span, with a little room at both ends. */
export const axisOf = (spans: readonly Span[]): Axis => {
  const first = Math.min(...spans.map((span) => span.from));
  const last = Math.max(...spans.map((span) => span.to));
  const length = Math.max(last - first, 10);
  const min = Math.floor(first - length * MARGIN);
  const max = Math.ceil(last + length * MARGIN);
  const step = niceStep(length / TICKS_WANTED);
  const ticks: number[] = [];
  for (let year = Math.ceil(min / step) * step; year <= max; year += step) ticks.push(year);
  return { min, max, ticks };
};

/** Where a year sits on the scale, as a percentage from its start. */
export const positionOf = (axis: Axis, year: number): number => ((year - axis.min) / (axis.max - axis.min)) * 100;

export interface Placed {
  /** Percentage from the start of the scale. */
  readonly start: number;
  /** Percentage of the scale it covers. Zero for a single year, which is drawn as a dot. */
  readonly width: number;
}

export const place = (axis: Axis, span: Span): Placed => {
  const start = positionOf(axis, span.from);
  return { start, width: positionOf(axis, span.to) - start };
};

export interface EraWords {
  readonly before: string;
  readonly after: string;
}

/** A year as a label. The era is named for years before it, and for the others only when the scale has both. */
export const yearLabel = (year: number, axis: Axis, words: EraWords): string => {
  if (year < 0) return `${-year} ${words.before}`;
  return axis.min < 0 ? `${Math.max(year, 1)} ${words.after}` : String(year);
};
