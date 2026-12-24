import type { SectionCode } from '@siyaha/seo-core';
import type { CSSProperties } from 'react';
import type { Infographic } from '@/lib/content/types';
import { numberLocale } from '@/lib/language';

type Of<T extends Infographic['type']> = Extract<Infographic, { type: T }>;

const VIEW_HEIGHT = 100;
const SLOT = 80;
/** Half of a triangle's base for each unit of its height: one slope for all, so only height differs. */
const SLOPE = 0.72;

/**
 * Pyramids side by side as outlines, each as tall as its number says against the tallest. The drawing compares
 * heights only; the numbers themselves are printed under each shape.
 */
export function Silhouettes({ figure, section }: { figure: Of<'silhouettes'>; section: SectionCode }) {
  const max = Math.max(...figure.items.map((item) => item.value), 1);
  const width = figure.items.length * SLOT;
  return (
    <div>
      <svg viewBox={`0 0 ${width} ${VIEW_HEIGHT + 2}`} className="w-full" aria-hidden="true">
        <line x1="0" x2={width} y1={VIEW_HEIGHT + 1} y2={VIEW_HEIGHT + 1} className="stroke-line" strokeWidth="1" />
        {figure.items.map((item, index) => {
          const height = (item.value / max) * (VIEW_HEIGHT - 6);
          const centre = index * SLOT + SLOT / 2;
          const half = height * SLOPE * 0.5;
          const top = VIEW_HEIGHT - height;
          return (
            <g key={item.label} className="anim-rise" style={{ '--i': index } as CSSProperties}>
              <polygon
                points={`${centre - half},${VIEW_HEIGHT} ${centre},${top} ${centre + half},${VIEW_HEIGHT}`}
                className={index === 0 ? 'fill-accent' : 'fill-accent/60'}
              />
              <polygon
                points={`${centre},${top} ${centre + half},${VIEW_HEIGHT} ${centre + half * 0.25},${VIEW_HEIGHT}`}
                className="fill-ink/15"
              />
            </g>
          );
        })}
      </svg>
      <dl className="mt-3 grid text-center" style={{ gridTemplateColumns: `repeat(${figure.items.length}, 1fr)` }}>
        {figure.items.map((item) => (
          <div key={item.label}>
            <dt className="font-medium">{item.label}</dt>
            <dd className="tabular-nums text-muted">
              {item.value.toLocaleString(numberLocale(section))} {figure.unit}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The week as seven cells, the days with different hours standing out. Read by a screen reader as a list. */
export function Week({ figure }: { figure: Of<'week'> }) {
  return (
    <div>
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {figure.items.map((item) => (
          <li
            key={item.day}
            className={`rounded-lg border p-3 ${item.late ? 'border-accent bg-accent/10' : 'border-line bg-paper'}`}
          >
            <p className="text-sm font-medium">{item.day}</p>
            <p className="mt-1 tabular-nums">
              <bdi dir="ltr">{item.hours}</bdi>
            </p>
            {item.note && <p className="mt-1 text-xs text-muted">{item.note}</p>}
          </li>
        ))}
      </ol>
      {figure.caption && <p className="mt-3 text-sm text-muted">{figure.caption}</p>}
    </div>
  );
}

/** A plain table for facts that have two sides to compare. It scrolls sideways on a narrow screen. */
/**
 * A table with three columns or more does not fit a phone, and a table that scrolls sideways hides its last column.
 * So on a small screen each row becomes a short list: the row's name, then every value beside its column's name.
 * A two-column table fits as it is and stays a table.
 */
const STACK = {
  table: 'max-sm:block',
  head: 'max-sm:hidden',
  body: 'max-sm:block',
  row: 'max-sm:block max-sm:py-3',
  name: 'max-sm:block max-sm:px-0 max-sm:pb-1 max-sm:pt-0 max-sm:text-base',
  cell: 'max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:px-0 max-sm:py-1 max-sm:text-end max-sm:before:shrink-0 max-sm:before:text-start max-sm:before:font-medium max-sm:before:text-ink max-sm:before:content-[attr(data-label)]',
} as const;
const NONE = { table: '', head: '', body: '', row: '', name: '', cell: '' } as const;

export function FigureTable({ figure }: { figure: Of<'table'> }) {
  const stack = figure.columns.length >= 3 ? STACK : NONE;
  return (
    <table className={`w-full border-collapse text-start text-sm ${stack.table}`}>
      <thead className={stack.head}>
        <tr>
          {figure.columns.map((column, index) => (
            <th
              key={`${index}-${column}`}
              scope="col"
              className="border-b-2 border-line px-3 py-2 text-start font-semibold"
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className={stack.body}>
        {figure.rows.map((row) => (
          <tr key={row[0]} className={`border-b border-line last:border-0 ${stack.row}`}>
            {row.map((cell, index) =>
              index === 0 ? (
                <th key={cell} scope="row" className={`px-3 py-2.5 text-start font-medium ${stack.name}`}>
                  {cell}
                </th>
              ) : (
                <td
                  key={`${index}-${cell}`}
                  data-label={figure.columns[index]}
                  className={`px-3 py-2.5 text-muted ${stack.cell}`}
                >
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
