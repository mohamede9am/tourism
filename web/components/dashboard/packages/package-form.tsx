'use client';

import { slugify, type SectionCode } from '@siyaha/seo-core';
import { Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { replaced, without } from '@/lib/dashboard/content/draft';
import type { Choice, SavedPackage } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Checkbox, Field, Input, Select, Textarea } from '../ui/field';
import { IconButton } from '../ui/icon-button';
import {
  EMPTY_DAY,
  TIERS,
  packageProblem,
  toPackageBody,
  toPackageForm,
  type DayForm,
  type PackageForm as Form,
} from './package-fields';

interface PartProps {
  readonly form: Form;
  readonly onChange: (form: Form) => void;
}

function Tiers({ form, onChange }: PartProps) {
  const { t } = useDash();
  const toggle = (tier: (typeof TIERS)[number], on: boolean) => {
    const { [tier]: _price, ...rest } = form.tiers;
    void _price;
    onChange({ ...form, tiers: on ? { ...rest, [tier]: '' } : rest });
  };
  return (
    <fieldset>
      <legend className="text-sm font-medium">{t.packages.tiers}</legend>
      <ul className="mt-2 space-y-1">
        {TIERS.map((tier) => {
          const price = form.tiers[tier];
          return (
            <li key={tier} className="grid grid-cols-[1fr_8rem] items-center gap-3">
              <Checkbox
                label={t.packages.tierNames[tier]}
                checked={price !== undefined}
                onChange={(event) => toggle(tier, event.target.checked)}
              />
              {price !== undefined && (
                <Input
                  type="number"
                  dir="ltr"
                  min={1}
                  step="0.01"
                  value={price}
                  placeholder={t.packages.noPrice}
                  aria-label={`${t.packages.tierNames[tier]} USD`}
                  onChange={(event) => onChange({ ...form, tiers: { ...form.tiers, [tier]: event.target.value } })}
                />
              )}
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

function Days({ form, tours, onChange }: PartProps & { tours: readonly Choice[] }) {
  const { t } = useDash();
  const set = (index: number, change: Partial<DayForm>) =>
    onChange({ ...form, days: replaced(form.days, index, { ...(form.days[index] ?? EMPTY_DAY), ...change }) });
  return (
    <fieldset>
      <legend className="text-sm font-medium">{t.packages.dayByDay}</legend>
      <ol className="mt-2 space-y-3">
        {form.days.map((day, index) => (
          <li key={index} className="space-y-2 rounded-xl border border-line p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">
                {t.packages.day} <bdi>{index + 1}</bdi>
              </span>
              <IconButton
                icon={Trash2}
                label={t.editor.remove}
                danger
                onClick={() => onChange({ ...form, days: without(form.days, index) })}
              />
            </div>
            <Input
              value={day.title}
              maxLength={300}
              aria-label={t.packages.dayTitle}
              placeholder={t.packages.dayTitle}
              onChange={(event) => set(index, { title: event.target.value })}
            />
            <Select
              value={day.tourId}
              aria-label={t.editor.linkKinds.tour}
              onChange={(event) => set(index, { tourId: event.target.value })}
            >
              <option value="">{t.packages.noTour}</option>
              {tours.map((tour) => (
                <option key={tour.id} value={tour.id}>
                  {tour.name}
                </option>
              ))}
            </Select>
            <Textarea
              value={day.description}
              maxLength={1000}
              className="min-h-16"
              aria-label={t.packages.dayText}
              placeholder={t.packages.dayText}
              onChange={(event) => set(index, { description: event.target.value })}
            />
          </li>
        ))}
      </ol>
      <Button
        variant="outline"
        size="sm"
        className="mt-3"
        disabled={form.days.length >= 30}
        onClick={() => onChange({ ...form, days: [...form.days, EMPTY_DAY] })}
      >
        <Plus size={16} aria-hidden="true" />
        {t.packages.day}
      </Button>
    </fieldset>
  );
}

const WORDS = [
  { name: 'summary', max: 600 },
  { name: 'metaDescription', max: 160 },
  { name: 'included', max: 4000 },
  { name: 'excluded', max: 4000 },
] as const;

interface PackageFormProps {
  readonly item: SavedPackage | null;
  readonly section: SectionCode;
  readonly tours: readonly Choice[];
  readonly busy: boolean;
  readonly onSubmit: (body: object) => void;
  readonly onCancel: () => void;
}

export function PackageForm({ item, section, tours, busy, onSubmit, onCancel }: PackageFormProps) {
  const { t } = useDash();
  const [form, setForm] = useState<Form>(() => toPackageForm(item, section));
  const problem = packageProblem(form);
  const set = (change: Partial<Form>) => setForm({ ...form, ...change });
  const labels = {
    summary: t.tours.summary,
    metaDescription: t.packages.metaDescription,
    included: `${t.tours.included} (${t.tours.perLine})`,
    excluded: `${t.tours.excluded} (${t.tours.perLine})`,
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!problem) onSubmit(toPackageBody(form, item, section));
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label={t.content.ref}>
        <Input
          dir="ltr"
          required
          disabled={item !== null}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          placeholder="cairo-4-days"
          value={form.ref}
          onChange={(event) => set({ ref: event.target.value })}
        />
      </Field>
      <Field label={t.editor.title}>
        <Input
          required
          maxLength={160}
          value={form.title}
          onChange={(event) => set({ title: event.target.value })}
          onBlur={() => !form.slug && set({ slug: slugify(form.title, section) })}
        />
      </Field>
      <Field label={t.editor.slug}>
        <Input
          required
          maxLength={80}
          value={form.slug}
          onChange={(event) => set({ slug: event.target.value.trim() })}
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label={t.tours.status}>
          <Select value={form.status} onChange={(event) => set({ status: event.target.value as Form['status'] })}>
            <option value="draft">{t.tours.statuses.draft}</option>
            <option value="published">{t.tours.statuses.published}</option>
          </Select>
        </Field>
        <Field label={t.packages.nights}>
          <Input
            type="number"
            dir="ltr"
            required
            min={0}
            max={form.days.length}
            value={form.nights}
            onChange={(event) => set({ nights: event.target.value })}
          />
        </Field>
      </div>
      <Tiers form={form} onChange={setForm} />
      <Days form={form} tours={tours} onChange={setForm} />
      {WORDS.map(({ name, max }) => (
        <Field key={name} label={labels[name]}>
          <Textarea
            className="min-h-20"
            maxLength={max}
            value={form[name]}
            onChange={(event) => set({ [name]: event.target.value })}
          />
        </Field>
      ))}
      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
        {problem && <p className="flex-1 text-sm text-muted">{t.packages[problem]}</p>}
        <Button variant="quiet" onClick={onCancel}>
          {t.common.cancel}
        </Button>
        <Button type="submit" disabled={busy || problem !== null}>
          {busy ? t.common.saving : t.common.save}
        </Button>
      </div>
    </form>
  );
}
