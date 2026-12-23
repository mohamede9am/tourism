'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { TOUR_STATUSES, type CatalogPlace, type PlaceText, type TourSection } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input, Select, Textarea } from '../ui/field';

/** `Name | Arabic name | https://link`, one source per line. The Arabic name may be left out. */
const parseSources = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split('|').map((part) => part.trim());
      const [label = '', ...names] = parts.slice(0, -1);
      return { label, ...(names[0] ? { labelAr: names[0] } : {}), url: parts.at(-1) ?? '' };
    });
const sourcesAreValid = (text: string): boolean =>
  parseSources(text).every((source) => source.label.length > 0 && /^https:\/\/\S+$/.test(source.url));

const coordinate = (limit: number) => z.union([z.literal(''), z.coerce.number().min(-limit).max(limit)]);

const schema = z
  .object({
    ref: z
      .string()
      .trim()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .max(80),
    status: z.enum(TOUR_STATUSES),
    latitude: coordinate(90),
    longitude: coordinate(180),
    themes: z.string().regex(/^\s*([a-z0-9-]+(\s*,\s*[a-z0-9-]+)*)?\s*$/),
    sources: z.string().refine(sourcesAreValid),
    slug: z
      .string()
      .trim()
      .min(1)
      .max(120)
      .regex(/^[^\s/A-Z]+$/),
    name: z.string().trim().min(1).max(120),
    title: z.string().trim().min(1).max(160),
    summary: z.string().trim().max(600),
  })
  .refine((value) => (value.latitude === '') === (value.longitude === ''), { path: ['longitude'] });
type FormValues = z.infer<typeof schema>;

const EMPTY_TEXT: PlaceText = { slug: '', name: '', title: '', summary: '' };
const NEW_PLACE = { ref: '', status: 'draft', latitude: '', longitude: '', themes: '', sources: '' } as const;

const placeFields = (place: CatalogPlace) => ({
  ref: place.ref,
  status: place.status,
  latitude: place.latitude ?? ('' as const),
  longitude: place.longitude ?? ('' as const),
  themes: place.themeIds.join(', '),
  sources: place.sources
    .map(({ label, labelAr, url }) => [label, ...(labelAr ? [labelAr] : []), url].join(' | '))
    .join('\n'),
});

export type PlaceBody = Record<string, unknown>;

interface BodyInput {
  readonly values: FormValues;
  readonly place: CatalogPlace | null;
  readonly section: TourSection;
}

const toBody = ({ values, place, section }: BodyInput): PlaceBody => ({
  ...(place ? {} : { ref: values.ref }),
  status: values.status,
  ...(values.latitude === '' || values.longitude === ''
    ? {}
    : { latitude: values.latitude, longitude: values.longitude }),
  themeIds: values.themes
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean),
  sources: parseSources(values.sources),
  texts: {
    ...place?.texts,
    [section]: { slug: values.slug, name: values.name, title: values.title, summary: values.summary },
  },
});

interface PlaceFormProps {
  readonly place: CatalogPlace | null;
  readonly section: TourSection;
  readonly busy: boolean;
  readonly onSubmit: (body: PlaceBody) => void;
  readonly onCancel: () => void;
}

export function PlaceForm({ place, section, busy, onSubmit, onCancel }: PlaceFormProps) {
  const { t } = useDash();
  const { register, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...(place ? placeFields(place) : NEW_PLACE), ...(place?.texts[section] ?? EMPTY_TEXT) },
  });
  const error = (name: keyof FormValues, hint: string) => (formState.errors[name] ? hint : undefined);

  return (
    <form
      onSubmit={handleSubmit((values) => onSubmit(toBody({ values, place, section })))}
      className="space-y-4"
      noValidate
    >
      <Field label={t.tours.ref} error={error('ref', t.tours.refHint)}>
        <Input dir="ltr" disabled={place !== null} placeholder="cairo-citadel" {...register('ref')} />
      </Field>
      <Field label={t.places.name} error={error('name', t.places.name)}>
        <Input {...register('name')} />
      </Field>
      <Field label={t.places.pageTitle} error={error('title', t.places.pageTitle)}>
        <Input {...register('title')} />
      </Field>
      <Field label={t.tours.slug} error={error('slug', t.tours.invalid)}>
        <Input dir={section === 'ar' ? 'rtl' : 'ltr'} {...register('slug')} />
      </Field>
      <Field label={t.places.summary}>
        <Textarea rows={3} className="min-h-20" {...register('summary')} />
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
        <Field label={t.places.latitude} error={error('latitude', '-90 – 90')}>
          <Input dir="ltr" inputMode="decimal" {...register('latitude')} />
        </Field>
        <Field label={t.places.longitude} error={error('longitude', t.places.invalid)}>
          <Input dir="ltr" inputMode="decimal" {...register('longitude')} />
        </Field>
      </div>
      <Field label={t.places.themes} error={error('themes', 'islamic, museums')}>
        <Input dir="ltr" {...register('themes')} />
      </Field>
      <Field label={t.places.sources} error={error('sources', t.places.invalid)}>
        <Textarea rows={3} dir="ltr" className="min-h-20" {...register('sources')} />
      </Field>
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
