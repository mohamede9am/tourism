'use client';

import { Plus, Trash2 } from 'lucide-react';
import type { DayTag } from '@/lib/dashboard/types';
import { weekdayNames } from '@/lib/booking/dates';
import { useDash } from '../providers';
import { Button, cn } from '../ui/button';
import { Field, Input } from '../ui/field';
import { Card, type CardProps } from './rules-card';

/** Lines the visitor's calendar shows on certain weekdays, e.g. the evenings a museum stays open late. */
export function TagsCard({ schedule, onChange }: CardProps) {
  const { t, locale } = useDash();
  const names = weekdayNames(locale === 'ar' ? 'ar' : 'en-GB', 0);
  const tags = schedule.dayTags;
  const setTag = (index: number, change: Partial<DayTag>) =>
    onChange({ dayTags: tags.map((tag, at) => (at === index ? { ...tag, ...change } : tag)) });
  const toggle = (index: number, day: number) => {
    const days = tags[index]?.weekdays ?? [];
    const next = days.includes(day) ? days.filter((item) => item !== day) : [...days, day].sort();
    // A note with no day would never show, so the last day cannot be taken off.
    if (next.length > 0) setTag(index, { weekdays: next });
  };

  return (
    <Card title={t.availability.tags} hint={t.availability.tagsHint}>
      <ul className="space-y-5">
        {tags.map((tag, index) => (
          <li key={index} className="rounded-xl border border-line p-4">
            <div role="group" aria-label={t.availability.week} className="flex flex-wrap gap-2">
              {names.map((name, day) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={tag.weekdays.includes(day)}
                  onClick={() => toggle(index, day)}
                  className={cn(
                    'h-8 rounded-full border px-3 text-xs',
                    tag.weekdays.includes(day) ? 'border-primary bg-primary text-surface' : 'border-line text-muted',
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
              <Field label={t.availability.tagEn}>
                <Input
                  dir="ltr"
                  maxLength={120}
                  value={tag.en}
                  onChange={(event) => setTag(index, { en: event.target.value })}
                />
              </Field>
              <Field label={t.availability.tagAr}>
                <Input
                  dir="rtl"
                  maxLength={120}
                  value={tag.ar}
                  onChange={(event) => setTag(index, { ar: event.target.value })}
                />
              </Field>
              <Button
                variant="quiet"
                size="icon"
                className="hover:text-danger"
                onClick={() => onChange({ dayTags: tags.filter((_, at) => at !== index) })}
                aria-label={t.common.delete}
              >
                <Trash2 size={16} aria-hidden="true" />
              </Button>
            </div>
          </li>
        ))}
      </ul>
      <Button
        variant="outline"
        className="mt-4"
        disabled={tags.length >= 6}
        onClick={() => onChange({ dayTags: [...tags, { weekdays: [3, 6], en: '', ar: '' }] })}
      >
        <Plus size={16} aria-hidden="true" />
        {t.availability.addTag}
      </Button>
    </Card>
  );
}
