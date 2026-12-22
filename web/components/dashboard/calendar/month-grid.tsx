'use client';

import { SOURCE_DOT, type BookingSource, type CalendarDay } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { cn } from '../ui/button';
import { dayNumber, formatDay, monthGrid, today, weekdayNames } from './dates';

interface MonthGridProps {
  readonly month: string;
  readonly days: ReadonlyMap<string, CalendarDay>;
  readonly onSelect: (day: string) => void;
}

function DayCell({
  day,
  month,
  data,
  onSelect,
}: {
  day: string;
  month: string;
  data: CalendarDay | undefined;
  onSelect: () => void;
}) {
  const { t, locale } = useDash();
  const outside = day.slice(0, 7) !== month.slice(0, 7);
  const isToday = day === today();
  const sources = Object.keys(data?.bySource ?? {}) as BookingSource[];
  const guests = data?.guests ?? 0;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${formatDay(day, locale)}, ${guests} ${t.calendar.guests}`}
      className={cn(
        'group flex min-h-16 flex-col items-stretch gap-1 border-b border-e border-line p-1.5 text-start transition-colors sm:min-h-24 sm:p-2',
        'hover:bg-primary/5',
        outside && 'bg-canvas/60 text-muted/60',
      )}
    >
      <span
        className={cn(
          'grid h-7 w-7 place-items-center rounded-full text-sm tabular-nums',
          isToday && 'bg-primary font-semibold text-surface',
        )}
      >
        {dayNumber(day)}
      </span>
      {guests > 0 && (
        <>
          <span className="hidden text-xs font-medium text-ink sm:block">
            {guests} {t.calendar.guests}
          </span>
          <span className="mt-auto flex flex-wrap gap-1">
            {sources.map((source) => (
              <span
                key={source}
                className={cn('h-2 w-2 rounded-full', SOURCE_DOT[source])}
                title={t.calendar.sources[source]}
              />
            ))}
          </span>
        </>
      )}
    </button>
  );
}

/** Six weeks in a grid. Each cell shows the guests that day and one dot per booking source. */
export function MonthGrid({ month, days, onSelect }: MonthGridProps) {
  const { locale } = useDash();
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-7 border-b border-line bg-canvas/70 text-center text-xs font-medium text-muted">
        {weekdayNames(locale).map((name) => (
          <span key={name} className="px-1 py-2.5">
            {name}
          </span>
        ))}
      </div>
      <div className="-mb-px -me-px grid grid-cols-7">
        {monthGrid(month, locale).map((day) => (
          <DayCell key={day} day={day} month={month} data={days.get(day)} onSelect={() => onSelect(day)} />
        ))}
      </div>
    </div>
  );
}
