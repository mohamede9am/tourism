import type { CSSProperties, ReactNode } from 'react';
import { place, positionOf, yearLabel, type Axis, type EraWords } from '@/lib/time-line';
import type { Span } from '@/lib/period';

/** Marks sit inside this inset, so a dot at either end of the scale is not cut by the edge of the track. */
const INSET = 'absolute inset-y-0 start-2 end-2';

/** The round years of a scale, written above the tracks that share it. */
export function AxisLabels({ axis, words }: { axis: Axis; words: EraWords }) {
  return (
    <div className="relative h-5 text-[0.6875rem] tracking-tight tabular-nums sm:text-xs text-muted" aria-hidden="true">
      <div className={INSET}>
        {axis.ticks.map((year) => (
          <span
            key={year}
            className="absolute top-0 -translate-x-1/2 whitespace-nowrap rtl:translate-x-1/2"
            style={{ insetInlineStart: `${positionOf(axis, year)}%` }}
          >
            {yearLabel(year, axis, words)}
          </span>
        ))}
      </div>
    </div>
  );
}

export interface TrackMark {
  readonly span: Span;
  /** `strong` for what the row is about, `faint` for the rest of the line. */
  readonly tone?: 'strong' | 'faint';
}

const TONE = { strong: 'bg-accent', faint: 'bg-ink/25' } as const;

interface TrackProps {
  readonly axis: Axis;
  readonly marks: readonly TrackMark[];
  /** The row's place in its figure: later rows draw a moment later, so the marks appear in the order of time. */
  readonly order?: number;
  readonly children?: ReactNode;
}

/**
 * One row of a scale: a rail with the round years ticked on it and the row's own years marked where they fall. A
 * stretch of years is a bar as long as it lasted; a single year is a dot. Decoration only: the years are in the
 * text beside it.
 */
export function Track({ axis, marks, order = 0, children }: TrackProps) {
  return (
    <div className="relative h-6" aria-hidden="true">
      <span className="absolute inset-x-0 top-1/2 h-px bg-line" />
      <div className={INSET}>
        {axis.ticks.map((year) => (
          <span
            key={year}
            className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-line"
            style={{ insetInlineStart: `${positionOf(axis, year)}%` }}
          />
        ))}
        {marks.map((mark, index) => {
          const { start, width } = place(axis, mark.span);
          const tone = TONE[mark.tone ?? 'strong'];
          const delay = { '--i': order + index * 0.5 } as CSSProperties;
          return width === 0 ? (
            <span
              key={index}
              className={`anim-pop absolute top-1/2 -ms-[5px] -mt-[5px] h-2.5 w-2.5 rounded-full ${tone}`}
              style={{ insetInlineStart: `${start}%`, ...delay }}
            />
          ) : (
            <span
              key={index}
              className={`anim-grow absolute top-1/2 -mt-[5px] h-2.5 min-w-1.5 rounded-full ${tone}`}
              style={{ insetInlineStart: `${start}%`, width: `${width}%`, ...delay }}
            />
          );
        })}
        {children}
      </div>
    </div>
  );
}
