import type { CSSProperties } from 'react';
import type { Infographic } from '@/lib/content/types';

type MonthsFigure = Extract<Infographic, { type: 'months' }>;

const STEP = 5;

/**
 * The year as twelve bars on one scale, each from the month's low to its high. The shape of the year is what it
 * shows: how far summer stands above winter, and how wide a day's swing is. The numbers are printed at both ends
 * of every bar and read out as a list, so the drawing adds nothing a reader cannot check.
 */
export function Months({ figure }: { figure: MonthsFigure }) {
  const floor = Math.floor(Math.min(...figure.items.map((item) => item.low)) / STEP) * STEP;
  const ceiling = Math.ceil(Math.max(...figure.items.map((item) => item.high)) / STEP) * STEP;
  const span = Math.max(ceiling - floor, 1);
  const percent = (value: number) => ((value - floor) / span) * 100;
  return (
    <div>
      <ol className="grid grid-cols-12 gap-1 sm:gap-2">
        {figure.items.map((item, index) => (
          <li key={item.label} className="flex flex-col items-center text-[11px] tabular-nums sm:text-xs">
            <span className="sr-only">
              {item.label}: {item.low} – {item.high} {figure.unit}
            </span>
            <div className="relative h-44 w-full" aria-hidden="true">
              <span
                className="absolute inset-x-0 text-center font-medium"
                style={{ bottom: `calc(${percent(item.high)}% + 2px)` }}
              >
                {Math.round(item.high)}
              </span>
              <span
                className="anim-rise absolute inset-x-[18%] rounded-sm bg-gradient-to-t from-accent/45 to-accent"
                style={
                  {
                    bottom: `${percent(item.low)}%`,
                    height: `${percent(item.high) - percent(item.low)}%`,
                    '--i': index,
                  } as CSSProperties
                }
              />
              <span
                className="absolute inset-x-0 text-center text-muted"
                style={{ top: `calc(${100 - percent(item.low)}% + 2px)` }}
              >
                {Math.round(item.low)}
              </span>
            </div>
            <span className="mt-5 text-muted" aria-hidden="true">
              {item.label}
            </span>
          </li>
        ))}
      </ol>
      {figure.caption && <p className="mt-4 text-sm text-muted">{figure.caption}</p>}
    </div>
  );
}
