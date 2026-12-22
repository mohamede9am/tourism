import { scaleLinear } from '@visx/scale';
import type { Infographic } from '@/lib/content/types';

type Of<T extends Infographic['type']> = Extract<Infographic, { type: T }>;

const BAR_WIDTH = 100;

/** Horizontal bars drawn as SVG on the server: no script, and readable as a list by screen readers. */
export function Bars({ figure }: { figure: Of<'bars'> }) {
  const max = Math.max(...figure.items.map((item) => item.value), 1);
  const width = scaleLinear<number>({ domain: [0, max], range: [0, BAR_WIDTH] });
  return (
    <ul className="space-y-4">
      {figure.items.map((item) => (
        <li key={item.label}>
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-medium">{item.label}</span>
            <span className="tabular-nums text-muted">
              {item.value.toLocaleString('en-US')} {figure.unit}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${BAR_WIDTH} 4`}
            preserveAspectRatio="none"
            className="mt-2 h-3 w-full rtl:-scale-x-100"
            aria-hidden="true"
          >
            <rect width={BAR_WIDTH} height="4" rx="1" className="fill-line" />
            <rect width={width(item.value)} height="4" rx="1" className="fill-accent" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

export function Timeline({ figure }: { figure: Of<'timeline'> }) {
  return (
    <ol className="space-y-5 border-s-2 border-accent/40 ps-6">
      {figure.items.map((item) => (
        <li key={item.label} className="relative">
          <span className="absolute -start-[1.95rem] top-1.5 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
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
        <div key={item.label} className="rounded-lg border border-line bg-paper p-4">
          <dd className="text-3xl font-semibold tabular-nums text-accent">{item.value}</dd>
          <dt className="mt-1 text-sm text-muted">{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}

export function Steps({ figure }: { figure: Of<'steps'> }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {figure.items.map((item, index) => (
        <li key={item.title} className="rounded-lg border border-line bg-paper p-4">
          <span className="text-sm font-semibold tabular-nums text-accent">{String(index + 1).padStart(2, '0')}</span>
          <p className="mt-1 font-medium">{item.title}</p>
          <p className="mt-1 text-muted">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
