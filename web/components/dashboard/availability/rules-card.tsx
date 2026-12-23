'use client';

import type { ReactNode } from 'react';
import type { TourSchedule } from '@/lib/dashboard/types';
import { weekdayNames } from '@/lib/booking/dates';
import { useDash } from '../providers';
import { cn } from '../ui/button';
import { Field, Input, Select } from '../ui/field';

export interface CardProps {
  readonly schedule: TourSchedule;
  readonly onChange: (change: Partial<TourSchedule>) => void;
}

export function Card({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <h2 className="font-semibold">{title}</h2>
      {hint && <p className="mt-1 max-w-prose text-sm text-muted">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** A whole number from a field, kept inside its limits. An empty field counts as the lowest. */
export const whole = (value: string, min: number, max: number): number =>
  Math.min(Math.max(Math.round(Number(value) || min), min), max);

const CUTOFFS = [0, 3, 6, 12, 24, 48, 72];
const HORIZONS = [30, 60, 90, 180, 365];

/** The week the tour follows and its limits: which days, how many parties, how late and how far ahead. */
export function RulesCard({ schedule, onChange }: CardProps) {
  const { t, locale } = useDash();
  const names = weekdayNames(locale === 'ar' ? 'ar' : 'en-GB', 0);
  const toggle = (day: number) =>
    onChange({
      weekdays: schedule.weekdays.includes(day)
        ? schedule.weekdays.filter((item) => item !== day)
        : [...schedule.weekdays, day].sort(),
    });

  return (
    <Card title={t.availability.week} hint={t.availability.weekHint}>
      <div role="group" aria-label={t.availability.week} className="flex flex-wrap gap-2">
        {names.map((name, day) => (
          <button
            key={name}
            type="button"
            aria-pressed={schedule.weekdays.includes(day)}
            onClick={() => toggle(day)}
            className={cn(
              'h-10 min-w-14 rounded-full border px-3 text-sm transition-colors',
              schedule.weekdays.includes(day)
                ? 'border-primary bg-primary text-surface'
                : 'border-line bg-surface text-muted hover:border-muted/60',
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Field label={t.availability.startTime}>
          <Input
            type="time"
            dir="ltr"
            value={schedule.startTime}
            onChange={(event) => onChange({ startTime: event.target.value })}
          />
        </Field>
        <Field label={t.availability.partiesPerDay}>
          <Input
            type="number"
            min={1}
            max={50}
            value={schedule.partiesPerDay}
            onChange={(event) => onChange({ partiesPerDay: whole(event.target.value, 1, 50) })}
          />
        </Field>
        <Field label={t.availability.maxPartySize}>
          <Input
            type="number"
            min={1}
            max={50}
            value={schedule.maxPartySize}
            onChange={(event) => onChange({ maxPartySize: whole(event.target.value, 1, 50) })}
          />
        </Field>
        <Field label={t.availability.cutoff}>
          <Select
            value={schedule.cutoffHours}
            onChange={(event) => onChange({ cutoffHours: Number(event.target.value) })}
          >
            {[...new Set([...CUTOFFS, schedule.cutoffHours])]
              .sort((a, b) => a - b)
              .map((hours) => (
                <option key={hours} value={hours}>
                  {hours === 0
                    ? t.availability.cutoffNone
                    : t.availability.hoursBefore.replace('{hours}', String(hours))}
                </option>
              ))}
          </Select>
        </Field>
        <Field label={t.availability.horizon}>
          <Select
            value={schedule.horizonDays}
            onChange={(event) => onChange({ horizonDays: Number(event.target.value) })}
          >
            {[...new Set([...HORIZONS, schedule.horizonDays])]
              .sort((a, b) => a - b)
              .map((days) => (
                <option key={days} value={days}>
                  {t.availability.daysAhead.replace('{days}', String(days))}
                </option>
              ))}
          </Select>
        </Field>
      </div>
    </Card>
  );
}
