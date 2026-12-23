'use client';

import type { KeyboardEvent } from 'react';
import type { DayView } from '@/lib/booking/api';
import type { BookingCopy } from '@/lib/booking/copy';
import { addDays, formatDay, formatMonth, formatUsd, monthCells, weekStartOf, weekdayNames } from '@/lib/booking/dates';

interface CalendarProps {
  /** The first day of the month shown. */
  readonly month: string;
  readonly days: ReadonlyMap<string, DayView>;
  readonly selected: string | null;
  readonly locale: string;
  readonly copy: BookingCopy;
  readonly canGoBack: boolean;
  readonly canGoOn: boolean;
  readonly onSelect: (date: string) => void;
  readonly onMonth: (step: 1 | -1) => void;
}

const isOpen = (day: DayView | undefined): boolean => day?.state === 'available' || day?.state === 'last';

const CELL = 'relative flex aspect-square w-full flex-col items-center justify-center rounded-lg border text-sm';

const cellClass = (day: DayView | undefined, selected: boolean): string => {
  if (selected) return `${CELL} border-accent bg-accent font-semibold text-paper`;
  if (day?.state === 'full') return `${CELL} border-transparent bg-line/60 text-muted line-through`;
  if (!isOpen(day)) return `${CELL} border-transparent text-muted/50`;
  const edge = day?.state === 'last' ? 'border-gold' : 'border-line';
  return `${CELL} ${edge} bg-paper font-medium hover:border-accent`;
};

/** Arrow keys walk the days, as in a calendar anywhere. In a right-to-left page left and right swap. */
const STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

const moveFocus = (event: KeyboardEvent<HTMLDivElement>): void => {
  const step = STEPS[event.key];
  const from = (event.target as HTMLElement).dataset.date;
  if (step === undefined || !from) return;
  const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
  const sideways = Math.abs(step) === 1;
  const target = addDays(from, sideways && rtl ? -step : step);
  const next = event.currentTarget.querySelector<HTMLButtonElement>(`[data-date="${target}"]`);
  if (!next) return;
  event.preventDefault();
  next.focus();
};

interface DayCellProps {
  readonly date: string;
  readonly day: DayView | undefined;
  readonly chosen: boolean;
  readonly locale: string;
  readonly copy: BookingCopy;
  readonly onSelect: (date: string) => void;
}

/** One day: its number, the party's price when it can be booked, and a dot when the day carries a note. */
function DayCell({ date, day, chosen, locale, copy, onSelect }: DayCellProps) {
  const open = isOpen(day);
  const price = open && day?.totalMinor !== undefined ? formatUsd(day.totalMinor) : '';
  const state = copy.states[day?.state ?? 'closed'];
  return (
    <button
      type="button"
      data-date={date}
      disabled={!open}
      aria-pressed={chosen}
      aria-label={`${formatDay(date, locale)}: ${state}${price ? `, ${price}` : ''}`}
      onClick={() => onSelect(date)}
      className={cellClass(day, chosen)}
    >
      <span>{Number(date.slice(8))}</span>
      {price && (
        <span className="text-[0.625rem] leading-none opacity-80" dir="ltr">
          {price}
        </span>
      )}
      {day?.tag && <span className="absolute end-1 top-1 h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />}
    </button>
  );
}

/** One month of days. Each day says what it is in words as well as colour, and shows the party's price. */
export function Calendar(props: CalendarProps) {
  const { month, days, selected, locale, copy } = props;
  const weekStart = weekStartOf(locale);
  const arrow = 'grid h-10 w-10 place-items-center rounded-full border border-line bg-paper disabled:opacity-40';

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          className={arrow}
          disabled={!props.canGoBack}
          onClick={() => props.onMonth(-1)}
          aria-label={copy.previousMonth}
        >
          <span aria-hidden="true" className="rtl:-scale-x-100">
            ‹
          </span>
        </button>
        <p className="text-lg font-semibold" aria-live="polite">
          {formatMonth(month, locale)}
        </p>
        <button
          type="button"
          className={arrow}
          disabled={!props.canGoOn}
          onClick={() => props.onMonth(1)}
          aria-label={copy.nextMonth}
        >
          <span aria-hidden="true" className="rtl:-scale-x-100">
            ›
          </span>
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs text-muted" aria-hidden="true">
        {weekdayNames(locale, weekStart).map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div
        className="mt-1 grid grid-cols-7 gap-1"
        role="group"
        aria-label={formatMonth(month, locale)}
        onKeyDown={moveFocus}
      >
        {monthCells(month, weekStart).map((date, index) =>
          date ? (
            <DayCell
              key={date}
              date={date}
              day={days.get(date)}
              chosen={selected === date}
              locale={locale}
              copy={copy}
              onSelect={props.onSelect}
            />
          ) : (
            <span key={`blank-${index}`} />
          ),
        )}
      </div>

      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        <li className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-line bg-paper" aria-hidden="true" />
          {copy.legendOpen}
        </li>
        <li className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-gold bg-paper" aria-hidden="true" />
          {copy.legendLast}
        </li>
        <li className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-line/60" aria-hidden="true" />
          {copy.legendFull}
        </li>
      </ul>
    </div>
  );
}
