import { scaleLinear } from '@visx/scale';
import type { SectionCode } from '@siyaha/seo-core';
import type { CSSProperties } from 'react';
import type { Infographic } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';
import { numberLocale } from '@/lib/language';
import { ScaledTimeline, spansOf } from './scaled-timeline';

type Of<T extends Infographic['type']> = Extract<Infographic, { type: T }>;

const BAR_WIDTH = 100;

/** Horizontal bars drawn as SVG on the server: no script, and readable as a list by screen readers. */
export function Bars({ figure, section }: { figure: Of<'bars'>; section: SectionCode }) {
  const max = Math.max(...figure.items.map((item) => item.value), 1);
  const width = scaleLinear<number>({ domain: [0, max], range: [0, BAR_WIDTH] });
  return (
    <ul className="space-y-4">
      {figure.items.map((item, index) => (
        <li key={item.label}>
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-medium">{item.label}</span>
            <span className="tabular-nums text-muted">
              {item.value.toLocaleString(numberLocale(section))} {figure.unit}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${BAR_WIDTH} 4`}
            preserveAspectRatio="none"
            className="mt-2 h-3 w-full rtl:-scale-x-100"
            aria-hidden="true"
          >
            <rect width={BAR_WIDTH} height="4" rx="1" className="fill-line" />
            <rect
              width={width(item.value)}
              height="4"
              rx="1"
              className="anim-grow-svg fill-accent"
              style={{ '--i': index } as CSSProperties}
            />
          </svg>
        </li>
      ))}
    </ul>
  );
}

/** The order of each line as a stagger, so the marks of a figure appear one after another. */
const nth = (index: number) => ({ '--i': index }) as CSSProperties;

/**
 * Dates in order. When the lines name their years the figure is drawn to scale, so the distance between two marks
 * is the time between them; when they do not, it is a plain list in order.
 */
export function Timeline({ figure, section }: { figure: Of<'timeline'>; section: SectionCode }) {
  const spans = spansOf(figure);
  const t = dictionary(section);
  if (spans) return <ScaledTimeline figure={figure} spans={spans} words={{ before: t.eraBefore, after: t.eraAfter }} />;
  return (
    <ol className="space-y-5 border-s-2 border-accent/40 ps-6">
      {figure.items.map((item, index) => (
        <li key={item.label} className="relative">
          <span
            className="anim-pop absolute -start-[1.95rem] top-1.5 h-3 w-3 rounded-full bg-accent"
            style={nth(index)}
            aria-hidden="true"
          />
          <p className="text-sm tabular-nums text-muted">{item.period}</p>
          <p className="font-medium">{item.label}</p>
          {item.note && <p className="text-muted">{item.note}</p>}
        </li>
      ))}
    </ol>
  );
}

export function Stats({ figure }: { figure: Of<'stats'> }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-3">
      {figure.items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-line bg-paper p-4">
          <dd className="text-3xl font-semibold tabular-nums text-accent">{item.value}</dd>
          <dt className="mt-1 text-sm text-muted">{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/**
 * Steps in order, joined by the line you follow from one to the next. The numbers are there because the order
 * matters: each badge lands in turn when the figure is scrolled to.
 */
export function Steps({ figure }: { figure: Of<'steps'> }) {
  return (
    <ol className="relative ms-4 border-s-2 border-accent/30">
      {figure.items.map((item, index) => (
        <li key={item.title} className="relative pb-6 ps-8 last:pb-0">
          <span
            className="anim-pop absolute -start-[1.05rem] top-0 grid h-8 w-8 place-items-center rounded-full bg-accent text-sm font-semibold tabular-nums text-paper"
            style={nth(index)}
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <p className="pt-1 font-medium">{item.title}</p>
          <p className="mt-1 text-muted">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
