'use client';

import { Plus, Trash2 } from 'lucide-react';
import type { ScheduleExtra } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input, Select } from '../ui/field';
import { IconButton } from '../ui/icon-button';
import { Card, whole, type CardProps } from './rules-card';

const MOST = 8;

/** A name for the extra that bookings keep. Made once: rewording the extra later does not change it. */
const newId = (): string => `extra-${Date.now().toString(36)}`;

/** What a visitor can add to this tour while booking. Typed in dollars, kept in cents. */
export function ExtrasCard({ schedule, onChange }: CardProps) {
  const { t } = useDash();
  const { extras } = schedule;
  const set = (id: string, change: Partial<ScheduleExtra>) =>
    onChange({ extras: extras.map((item) => (item.id === id ? { ...item, ...change } : item)) });
  const add = () => onChange({ extras: [...extras, { id: newId(), en: '', ar: '', priceMinor: 1000, per: 'person' }] });
  return (
    <Card title={t.extras.title} hint={t.extras.hint}>
      <ul className="space-y-4">
        {extras.map((item) => (
          <li
            key={item.id}
            className="grid gap-3 rounded-xl border border-line p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_7rem_11rem_auto] lg:items-end"
          >
            <Field label={t.extras.en}>
              <Input
                dir="ltr"
                maxLength={80}
                value={item.en}
                onChange={(event) => set(item.id, { en: event.target.value })}
              />
            </Field>
            <Field label={t.extras.ar}>
              <Input
                dir="rtl"
                maxLength={80}
                value={item.ar}
                onChange={(event) => set(item.id, { ar: event.target.value })}
              />
            </Field>
            <Field label={t.extras.price}>
              <Input
                type="number"
                dir="ltr"
                min={1}
                value={item.priceMinor / 100}
                onChange={(event) => set(item.id, { priceMinor: whole(event.target.value, 1, 10000) * 100 })}
              />
            </Field>
            <Field label={t.extras.per}>
              <Select
                value={item.per}
                onChange={(event) => set(item.id, { per: event.target.value as ScheduleExtra['per'] })}
              >
                <option value="person">{t.extras.pers.person}</option>
                <option value="party">{t.extras.pers.party}</option>
              </Select>
            </Field>
            <IconButton
              icon={Trash2}
              danger
              label={t.common.delete}
              onClick={() => onChange({ extras: extras.filter(({ id }) => id !== item.id) })}
            />
          </li>
        ))}
      </ul>
      <Button
        variant="outline"
        className={extras.length > 0 ? 'mt-4' : ''}
        disabled={extras.length >= MOST}
        onClick={add}
      >
        <Plus size={16} aria-hidden="true" />
        {t.extras.add}
      </Button>
    </Card>
  );
}
