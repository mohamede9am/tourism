import type { Infographic } from '@/lib/content/types';
import { parsePeriod, type Span } from '@/lib/period';
import { axisOf, type EraWords } from '@/lib/time-line';
import { AxisLabels, Track } from './time-track';

type TimelineFigure = Extract<Infographic, { type: 'timeline' }>;

const ROW = 'grid gap-x-6 gap-y-2 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]';

/** The years of each line, or null when fewer than two lines name a year: one mark alone shows no distance. */
export const spansOf = (figure: TimelineFigure): readonly (Span | null)[] | null => {
  const spans = figure.items.map((item) => parsePeriod(item.period));
  return spans.filter(Boolean).length >= 2 ? spans : null;
};

/**
 * A timeline drawn to scale: every line keeps its own row and its words, and beside it a rail marks where its years
 * fall among the others. The distance between two marks is the time between them, which a list of dates never
 * shows. A line that names no year keeps its words and gets an empty rail.
 */
export function ScaledTimeline({
  figure,
  spans,
  words,
}: {
  figure: TimelineFigure;
  spans: readonly (Span | null)[];
  words: EraWords;
}) {
  const axis = axisOf(spans.filter((span): span is Span => span !== null));
  return (
    <div>
      {/* One row of labels for every rail below: on a phone the rails are all the full width, so they line up too. */}
      <div className={ROW}>
        <AxisLabels axis={axis} words={words} />
      </div>
      <ol>
        {figure.items.map((item, index) => {
          const span = spans[index];
          return (
            <li key={item.label} className={`${ROW} items-center border-t border-line py-3 first:border-t-0`}>
              <Track axis={axis} marks={span ? [{ span }] : []} order={index} />
              <div>
                <p className="text-sm tabular-nums text-muted">{item.period}</p>
                <p className="font-medium">{item.label}</p>
                {item.note && <p className="text-muted">{item.note}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
