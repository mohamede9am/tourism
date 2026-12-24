'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Trash2 } from 'lucide-react';
import { useFieldArray, useForm, type Control, type UseFormRegister } from 'react-hook-form';
import { z } from 'zod';
import { TOUR_STATUSES, type CatalogTour, type TourSection, type TourText } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input, Select, Textarea } from '../ui/field';

/** A list typed one item per line. */
const toLines = (text: string): string[] =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const lines = (max: number) =>
  z.string().refine((text) => toLines(text).length <= max && toLines(text).every((line) => line.length <= 300));

const schema = z.object({
  ref: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(80),
  status: z.enum(TOUR_STATUSES),
  durationHours: z.coerce.number().min(0.5).max(24).multipleOf(0.5),
  languages: z.string().regex(/^\s*[a-z]{2}(\s*,\s*[a-z]{2})*\s*$/),
  priceDollars: z.union([z.literal(''), z.coerce.number().min(0).max(100_000)]),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[^\s/A-Z]+$/),
  title: z.string().trim().min(1).max(160),
  summary: z.string().trim().max(600),
  metaDescription: z.string().trim().max(160),
  pickup: z.string().trim().max(300),
  highlights: lines(10),
  included: lines(20),
  excluded: lines(20),
  stops: z.array(
    z.object({
      time: z.union([z.literal(''), z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/)]),
      minutes: z.union([z.literal(''), z.coerce.number().int().min(1).max(600)]),
      name: z.string().trim().min(1).max(300),
    }),
  ),
});
type FormValues = z.infer<typeof schema>;

const EMPTY_TEXT: TourText = {
  slug: '',
  title: '',
  summary: '',
  highlights: [],
  itinerary: [],
  included: [],
  excluded: [],
  pickup: '',
  faq: [],
};

const NEW_TOUR = { ref: '', status: 'draft', durationHours: 8, languages: 'en, ar', priceDollars: '' } as const;

const tourFields = (tour: CatalogTour) => ({
  ref: tour.ref,
  status: tour.status,
  durationHours: tour.durationHours,
  languages: tour.guideLanguages.join(', '),
  priceDollars: tour.fromPriceMinor === undefined ? ('' as const) : tour.fromPriceMinor / 100,
});

const defaults = (tour: CatalogTour | null, text: TourText): FormValues => ({
  ...(tour ? tourFields(tour) : NEW_TOUR),
  slug: text.slug,
  title: text.title,
  summary: text.summary,
  metaDescription: text.metaDescription ?? '',
  pickup: text.pickup,
  highlights: text.highlights.join('\n'),
  included: text.included.join('\n'),
  excluded: text.excluded.join('\n'),
  stops: text.itinerary.map((stop) => ({ time: stop.time ?? '', minutes: stop.minutes ?? '', name: stop.name })),
});

/**
 * The form edits the fields shown; everything else a stop already carries (its kind, its attraction, its
 * description) is kept as long as the stop stays in the same position.
 */
const toStops = (values: FormValues, before: TourText) =>
  values.stops.map((stop, index) => ({
    kind: 'visit' as const,
    description: '',
    ...before.itinerary[index],
    name: stop.name,
    time: stop.time || undefined,
    minutes: stop.minutes === '' ? undefined : stop.minutes,
  }));

export type TourBody = Record<string, unknown>;

interface BodyInput {
  readonly values: FormValues;
  readonly tour: CatalogTour | null;
  readonly section: TourSection;
}

/** An emptied price is taken off a tour that had one; a new tour simply has none. */
const priceOf = ({ priceDollars }: FormValues, tour: CatalogTour | null): TourBody => {
  if (priceDollars !== '') return { fromPriceMinor: Math.round(priceDollars * 100) };
  return tour?.fromPriceMinor === undefined ? {} : { fromPriceMinor: null };
};

const toBody = ({ values, tour, section }: BodyInput): TourBody => {
  const before = tour?.texts[section] ?? EMPTY_TEXT;
  const text = {
    ...before,
    slug: values.slug,
    title: values.title,
    summary: values.summary,
    metaDescription: values.metaDescription || undefined,
    pickup: values.pickup,
    highlights: toLines(values.highlights),
    included: toLines(values.included),
    excluded: toLines(values.excluded),
    itinerary: toStops(values, before),
  };
  return {
    ...(tour ? {} : { ref: values.ref }),
    status: values.status,
    durationHours: values.durationHours,
    guideLanguages: values.languages.split(',').map((code) => code.trim()),
    ...priceOf(values, tour),
    texts: { ...tour?.texts, [section]: text },
  };
};

interface StopsProps {
  readonly control: Control<FormValues>;
  readonly register: UseFormRegister<FormValues>;
}

function Stops({ control, register }: StopsProps) {
  const { t } = useDash();
  const { fields, append, remove } = useFieldArray({ control, name: 'stops' });
  return (
    <fieldset>
      <legend className="text-sm font-medium">{t.tours.itinerary}</legend>
      <ul className="mt-2 space-y-2">
        {fields.map((field, index) => (
          <li key={field.id} className="grid grid-cols-[7.25rem_4.5rem_1fr_auto] items-center gap-2">
            <Input type="time" aria-label={t.tours.time} dir="ltr" {...register(`stops.${index}.time`)} />
            <Input
              inputMode="numeric"
              aria-label={t.tours.minutes}
              placeholder={t.tours.minutes}
              dir="ltr"
              {...register(`stops.${index}.minutes`)}
            />
            <Input aria-label={t.tours.stop} placeholder={t.tours.stop} {...register(`stops.${index}.name`)} />
            <Button variant="quiet" size="icon" onClick={() => remove(index)} aria-label={t.tours.removeStop}>
              <Trash2 size={16} aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
      <Button variant="outline" size="sm" className="mt-3" onClick={() => append({ time: '', minutes: '', name: '' })}>
        <Plus size={16} aria-hidden="true" />
        {t.tours.addStop}
      </Button>
    </fieldset>
  );
}

const LIST_FIELDS = ['highlights', 'included', 'excluded'] as const;

interface TourFormProps {
  readonly tour: CatalogTour | null;
  readonly section: TourSection;
  readonly busy: boolean;
  readonly onSubmit: (body: TourBody) => void;
  readonly onCancel: () => void;
}

export function TourForm({ tour, section, busy, onSubmit, onCancel }: TourFormProps) {
  const { t } = useDash();
  const { register, control, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: defaults(tour, tour?.texts[section] ?? EMPTY_TEXT),
  });
  const error = (name: keyof FormValues, hint: string) => (formState.errors[name] ? hint : undefined);

  return (
    <form
      onSubmit={handleSubmit((values) => onSubmit(toBody({ values, tour, section })))}
      className="space-y-4"
      noValidate
    >
      <Field label={t.tours.ref} error={error('ref', t.tours.refHint)}>
        <Input dir="ltr" disabled={tour !== null} placeholder="giza-pyramids-day-tour" {...register('ref')} />
      </Field>
      <Field label={t.tours.tourTitle} error={error('title', t.tours.tourTitle)}>
        <Input {...register('title')} />
      </Field>
      <Field label={t.tours.slug} error={error('slug', t.tours.invalid)}>
        <Input dir={section === 'ar' ? 'rtl' : 'ltr'} {...register('slug')} />
      </Field>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field label={t.tours.status}>
          <Select {...register('status')}>
            {TOUR_STATUSES.map((status) => (
              <option key={status} value={status}>
                {t.tours.statuses[status]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.tours.duration} error={error('durationHours', '0.5 – 24')}>
          <Input dir="ltr" inputMode="decimal" {...register('durationHours')} />
        </Field>
        <Field label={t.tours.price} error={error('priceDollars', '0+')}>
          <Input dir="ltr" inputMode="decimal" {...register('priceDollars')} />
        </Field>
      </div>
      <Field label={t.tours.languages} error={error('languages', 'en, ar, de')}>
        <Input dir="ltr" {...register('languages')} />
      </Field>
      <Field label={t.tours.summary}>
        <Textarea rows={3} className="min-h-20" {...register('summary')} />
      </Field>
      <Field label={t.packages.metaDescription} error={error('metaDescription', '0–160')}>
        <Textarea rows={2} className="min-h-16" {...register('metaDescription')} />
      </Field>
      <Field label={t.tours.pickup}>
        <Input {...register('pickup')} />
      </Field>
      <Stops control={control} register={register} />
      {LIST_FIELDS.map((name) => (
        <Field key={name} label={`${t.tours[name]} (${t.tours.perLine})`} error={error(name, t.tours.perLine)}>
          <Textarea rows={3} className="min-h-20" {...register(name)} />
        </Field>
      ))}
      {formState.errors.stops && (
        <p role="alert" className="text-sm text-danger">
          {t.tours.invalid}
        </p>
      )}
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="quiet" onClick={onCancel}>
          {t.common.cancel}
        </Button>
        <Button type="submit" disabled={busy}>
          {busy ? t.common.saving : t.common.save}
        </Button>
      </div>
    </form>
  );
}
