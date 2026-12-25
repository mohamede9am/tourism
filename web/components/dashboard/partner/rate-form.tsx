'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { cairoToday } from '@/lib/booking/dates';
import type { PartnerRate, RateBody } from '@/lib/dashboard/partner/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input, Select } from '../ui/field';
import { useSellable } from '../use-sellable';
import { AddOnFields, readAddOns, useAddOnNames } from './add-on-fields';

interface RateFormProps {
  /** The price being corrected or followed by a new one, or null for a trip with none yet. */
  readonly rate: PartnerRate | null;
  readonly busy: boolean;
  readonly onSave: (body: RateBody) => void;
}

/** Kept as typed, so a field can be emptied while it is being rewritten. */
interface Step {
  readonly upTo: string;
  readonly dollars: string;
}

const START: readonly Step[] = [
  { upTo: '1', dollars: '' },
  { upTo: '3', dollars: '' },
  { upTo: '6', dollars: '' },
];

const stepsOf = (rate: PartnerRate | null): readonly Step[] =>
  rate?.tiers.map(({ upTo, perPersonMinor }) => ({ upTo: String(upTo), dollars: String(perPersonMinor / 100) })) ??
  START;

const titleOf = (items: ReturnType<typeof useSellable>, ref: string): string =>
  items.find((item) => item.ref === ref)?.title ?? ref;

export function RateForm({ rate, busy, onSave }: RateFormProps) {
  const { t } = useDash();
  const items = useSellable();
  const start = rate ?? { itemRef: '', startsOn: cairoToday(), childPercent: 100, addOns: [] };
  const [steps, setSteps] = useState(() => stepsOf(rate));
  const [itemRef, setItemRef] = useState(start.itemRef);
  const names = useAddOnNames(itemRef);
  const change = (index: number, next: Partial<Step>) =>
    setSteps(steps.map((step, at) => (at === index ? { ...step, ...next } : step)));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSave({
      itemRef,
      itemTitle: rate?.itemTitle ?? titleOf(items, itemRef),
      startsOn: String(form.get('startsOn')),
      childPercent: Number(form.get('childPercent')),
      addOns: readAddOns(form, names, start.addOns),
      // A step left without a price is one the partner gave no price for.
      tiers: steps
        .filter(({ dollars }) => dollars !== '')
        .map(({ upTo, dollars }) => ({ upTo: Number(upTo), perPersonMinor: Math.round(Number(dollars) * 100) })),
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {!rate && (
        <Field label={t.partner.item}>
          <Select required value={itemRef} onChange={(event) => setItemRef(event.target.value)}>
            <option value="" disabled>
              {t.partner.choose}
            </option>
            {items.map(({ ref, title }) => (
              <option key={ref} value={ref}>
                {title}
              </option>
            ))}
          </Select>
        </Field>
      )}
      <ul className="space-y-3">
        {steps.map((step, index) => (
          <li key={index} className="grid grid-cols-[1fr_1fr_auto] items-end gap-3">
            <Field label={t.partner.upTo}>
              <Input
                type="number"
                dir="ltr"
                required
                min={1}
                max={50}
                value={step.upTo}
                onChange={(event) => change(index, { upTo: event.target.value })}
              />
            </Field>
            <Field label={t.partner.perPerson}>
              <Input
                type="number"
                dir="ltr"
                inputMode="decimal"
                min={0.01}
                step="0.01"
                value={step.dollars}
                onChange={(event) => change(index, { dollars: event.target.value })}
              />
            </Field>
            <Button
              variant="quiet"
              size="icon"
              aria-label={`${t.common.delete}: ${t.partner.tier.replace('{count}', step.upTo)}`}
              disabled={steps.length === 1}
              onClick={() => setSteps(steps.filter((_, at) => at !== index))}
            >
              <Trash2 size={16} aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
      <Button
        variant="outline"
        size="sm"
        disabled={steps.length >= 8}
        onClick={() => setSteps([...steps, { upTo: String(Number(steps.at(-1)?.upTo ?? 0) + 2), dollars: '' }])}
      >
        <Plus size={16} aria-hidden="true" />
        {t.partner.addStep}
      </Button>
      <AddOnFields key={itemRef} names={names} saved={start.addOns} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.partner.startsOn}>
          <Input name="startsOn" type="date" required defaultValue={start.startsOn} />
        </Field>
        <Field label={t.partner.child}>
          <Input
            name="childPercent"
            type="number"
            dir="ltr"
            required
            min={0}
            max={100}
            defaultValue={start.childPercent}
          />
        </Field>
      </div>
      <Button type="submit" className="w-full" disabled={busy || steps.every(({ dollars }) => dollars === '')}>
        {t.common.save}
      </Button>
    </form>
  );
}
