'use client';

import { Plus, Trash2 } from 'lucide-react';
import { formatUsd } from '@/lib/booking/dates';
import type { ScheduleLevel, TourSchedule } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Checkbox, Field, Input, Textarea } from '../ui/field';
import { IconButton } from '../ui/icon-button';
import { totalForAdults } from './prices-card';
import { Card, whole, type CardProps } from './rules-card';

const MOST = 4;

const blank = (id: string, en: string, ar: string): ScheduleLevel => ({
  ...{ id, en, ar, includesEn: [], includesAr: [] },
  addPerPersonMinor: 0,
  suggested: false,
});

/** The three levels by name only. What each has and what it adds is for the team, once the partner has confirmed it. */
const START: readonly ScheduleLevel[] = [
  blank('essential', 'Essential', 'الأساسي'),
  { ...blank('comfort', 'Comfort', 'المريح'), suggested: true },
  blank('arranged', 'Everything arranged', 'كله علينا'),
];

interface LevelFieldsProps {
  readonly level: ScheduleLevel;
  readonly first: boolean;
  readonly schedule: TourSchedule;
  readonly onChange: (change: Partial<ScheduleLevel>) => void;
  readonly onRemove: () => void;
}

/** What two and four people pay in all, so the gap between levels is seen while it is typed. */
function Totals({ schedule, level }: Pick<LevelFieldsProps, 'schedule' | 'level'>) {
  const { t } = useDash();
  const totals = [
    { name: t.levels.forTwo, people: 2 },
    { name: t.levels.forFour, people: 4 },
  ].flatMap(({ name, people }) => {
    const base = totalForAdults(schedule, people);
    return base === null ? [] : [{ name, minor: base + level.addPerPersonMinor * people }];
  });
  return (
    <dl className="flex gap-6">
      {totals.map(({ name, minor }) => (
        <div key={name}>
          <dt className="text-xs text-muted">{name}</dt>
          <dd className="font-semibold tabular-nums">
            <bdi dir="ltr">{formatUsd(minor)}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function LevelFields({ level, first, schedule, onChange, onRemove }: LevelFieldsProps) {
  const { t } = useDash();
  const lines = (text: string): string[] => text.split('\n').slice(0, 8);
  return (
    <li className="rounded-xl border border-line p-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_10rem_auto] lg:items-end">
        <Field label={t.levels.en}>
          <Input dir="ltr" maxLength={40} value={level.en} onChange={(event) => onChange({ en: event.target.value })} />
        </Field>
        <Field label={t.levels.ar}>
          <Input dir="rtl" maxLength={40} value={level.ar} onChange={(event) => onChange({ ar: event.target.value })} />
        </Field>
        {first ? (
          <p className="pb-2.5 text-sm text-muted">{t.levels.base}</p>
        ) : (
          <Field label={t.levels.plus}>
            <Input
              type="number"
              dir="ltr"
              min={0}
              value={level.addPerPersonMinor / 100}
              onChange={(event) => onChange({ addPerPersonMinor: whole(event.target.value, 0, 10000) * 100 })}
            />
          </Field>
        )}
        <IconButton icon={Trash2} danger label={`${t.common.delete}: ${level.en}`} onClick={onRemove} />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field label={t.levels.includesEn}>
          <Textarea
            dir="ltr"
            rows={4}
            className="min-h-24"
            value={level.includesEn.join('\n')}
            onChange={(event) => onChange({ includesEn: lines(event.target.value) })}
          />
        </Field>
        <Field label={t.levels.includesAr}>
          <Textarea
            dir="rtl"
            rows={4}
            className="min-h-24"
            value={level.includesAr.join('\n')}
            onChange={(event) => onChange({ includesAr: lines(event.target.value) })}
          />
        </Field>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <Checkbox
          label={t.levels.suggested}
          checked={level.suggested}
          onChange={(event) => onChange({ suggested: event.target.checked })}
        />
        <Totals schedule={schedule} level={level} />
      </div>
    </li>
  );
}

/** The levels a tour is sold at. The first is always the price list, whichever one that is. */
const tidy = (levels: readonly ScheduleLevel[]): ScheduleLevel[] =>
  levels.map((level, at) => (at === 0 ? { ...level, addPerPersonMinor: 0 } : level));

export function LevelsCard({ schedule, onChange }: CardProps) {
  const { t } = useDash();
  const levels = schedule.levels ?? [];
  const save = (next: readonly ScheduleLevel[]) => onChange({ levels: tidy(next) });
  const set = (id: string, change: Partial<ScheduleLevel>) =>
    save(
      levels.map((level) => {
        if (level.id === id) return { ...level, ...change };
        // One level is shown first, so choosing another lets go of the one before.
        return change.suggested ? { ...level, suggested: false } : level;
      }),
    );
  const last = levels.at(-1)?.addPerPersonMinor ?? 0;
  const next = { ...blank(`level-${Date.now().toString(36)}`, '', ''), addPerPersonMinor: last };
  return (
    <Card title={t.levels.title} hint={t.levels.hint}>
      {levels.length === 0 && <p className="mb-3 text-sm text-muted">{t.levels.empty}</p>}
      <ul className="space-y-4">
        {levels.map((level, at) => (
          <LevelFields
            key={level.id}
            level={level}
            first={at === 0}
            schedule={schedule}
            onChange={(change) => set(level.id, change)}
            onRemove={() => save(levels.filter(({ id }) => id !== level.id))}
          />
        ))}
      </ul>
      <Button
        variant="outline"
        className={levels.length > 0 ? 'mt-4' : ''}
        disabled={levels.length >= MOST}
        onClick={() => save(levels.length === 0 ? START : [...levels, next])}
      >
        <Plus size={16} aria-hidden="true" />
        {levels.length === 0 ? t.levels.start : t.levels.add}
      </Button>
    </Card>
  );
}
