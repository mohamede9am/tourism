'use client';

import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { api } from '@/lib/dashboard/api';
import type { ScheduleDay, ScheduleException, TourSchedule } from '@/lib/dashboard/types';
import { addMonths, cairoToday, formatDay, formatMonth, monthCells, monthOf, weekdayNames } from '@/lib/booking/dates';
import { useDash } from '../providers';
import { Button, cn } from '../ui/button';
import { Checkbox, Field, Input } from '../ui/field';
import { Card, whole, type CardProps } from './rules-card';

const weekdayOf = (date: string): number => new Date(`${date}T00:00:00Z`).getUTCDay();

/** Parties a date can take under the schedule being edited: the exception's word first, then the week. */
const partiesOn = (schedule: TourSchedule, date: string): number => {
  const exception = schedule.exceptions.find((item) => item.date === date);
  if (exception?.closed) return 0;
  if (exception?.parties !== undefined) return exception.parties;
  return schedule.weekdays.includes(weekdayOf(date)) ? schedule.partiesPerDay : 0;
};

interface DayEditorProps extends CardProps {
  readonly date: string;
  readonly locale: string;
}

/** One date's own rules. Clearing them puts the date back on the week's rules. */
function DayEditor({ schedule, onChange, date, locale }: DayEditorProps) {
  const { t } = useDash();
  const current = schedule.exceptions.find((item) => item.date === date);
  const others = schedule.exceptions.filter((item) => item.date !== date);
  const set = (change: Partial<ScheduleException>) =>
    onChange({
      exceptions: [...others, { date, closed: false, ...current, ...change }].sort((a, b) =>
        a.date.localeCompare(b.date),
      ),
    });
  return (
    <div className="mt-4 rounded-xl border border-line p-4">
      <p className="font-medium">{formatDay(date, locale)}</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        <Checkbox
          label={t.availability.closed}
          checked={current?.closed ?? false}
          onChange={(event) => set({ closed: event.target.checked })}
        />
        <Field label={t.availability.partiesThatDay}>
          <Input
            type="number"
            min={0}
            max={50}
            placeholder={String(schedule.partiesPerDay)}
            value={current?.parties ?? ''}
            onChange={(event) => set({ parties: whole(event.target.value, 0, 50) })}
          />
        </Field>
        <Field label={t.availability.pricePercent}>
          <Input
            type="number"
            min={10}
            max={500}
            placeholder="100"
            value={current?.pricePercent ?? ''}
            onChange={(event) => set({ pricePercent: whole(event.target.value, 10, 500) })}
          />
        </Field>
      </div>
      {current && (
        <Button variant="quiet" size="sm" className="mt-3" onClick={() => onChange({ exceptions: others })}>
          {t.availability.clearDay}
        </Button>
      )}
    </div>
  );
}

const cellTone = (parties: number, taken: number, special: boolean): string => {
  if (parties === 0) return 'border-transparent bg-ink/5 text-muted';
  if (taken >= parties) return 'border-danger/40 bg-danger/10';
  return special ? 'border-gold bg-gold/10' : 'border-line bg-surface';
};

/** The month as the team sees it: how many parties each day takes and how many are already booked. */
export function DaysCard({ schedule, onChange, tourRef }: CardProps & { tourRef: string }) {
  const { t, locale: dashLocale } = useDash();
  const locale = dashLocale === 'ar' ? 'ar' : 'en-GB';
  const today = cairoToday();
  const [month, setMonth] = useState(monthOf(today));
  const [picked, setPicked] = useState<string | null>(null);
  const from = month > today ? month : today;
  const days = useQuery({
    queryKey: ['availability-days', tourRef, from],
    queryFn: () => api<{ days: ScheduleDay[] }>(`/availability/${tourRef}/days?from=${from}&count=42`),
  });
  const taken = new Map((days.data?.days ?? []).map((day) => [day.date, day.taken]));

  return (
    <Card title={t.availability.days} hint={t.availability.daysHint}>
      <div className="flex items-center justify-between">
        <Button
          variant="quiet"
          size="icon"
          onClick={() => setMonth(addMonths(month, -1))}
          disabled={month <= monthOf(today)}
          aria-label={t.calendar.prev}
        >
          <ChevronLeft size={18} className="rtl:-scale-x-100" aria-hidden="true" />
        </Button>
        <p className="font-semibold">{formatMonth(month, locale)}</p>
        <Button variant="quiet" size="icon" onClick={() => setMonth(addMonths(month, 1))} aria-label={t.calendar.next}>
          <ChevronRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
        </Button>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs text-muted" aria-hidden="true">
        {weekdayNames(locale, 0).map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {monthCells(month, 0).map((date, index) => {
          if (!date) return <span key={`blank-${index}`} />;
          const parties = partiesOn(schedule, date);
          const booked = taken.get(date) ?? 0;
          const special = schedule.exceptions.some((item) => item.date === date);
          return (
            <button
              key={date}
              type="button"
              disabled={date < today}
              aria-pressed={picked === date}
              aria-label={`${formatDay(date, locale)}: ${booked}/${parties}`}
              onClick={() => setPicked(picked === date ? null : date)}
              className={cn(
                'flex aspect-square flex-col items-center justify-center rounded-lg border text-sm disabled:opacity-40',
                cellTone(parties, booked, special),
                picked === date && 'ring-2 ring-primary',
              )}
            >
              <span className="font-medium">{Number(date.slice(8))}</span>
              <span className="text-[0.625rem] tabular-nums text-muted" dir="ltr">
                {parties === 0 ? '–' : `${booked}/${parties}`}
              </span>
            </button>
          );
        })}
      </div>
      {picked && <DayEditor schedule={schedule} onChange={onChange} date={picked} locale={locale} />}
    </Card>
  );
}
