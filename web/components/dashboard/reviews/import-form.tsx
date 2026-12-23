'use client';

import { useState, type FormEvent } from 'react';
import type { CatalogTour } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input, Select, Textarea } from '../ui/field';

export interface ImportedReviewBody {
  readonly tourRef: string;
  readonly rating: number;
  readonly text: string;
  readonly authorName: string;
  readonly language: string;
  readonly sourceName: string;
  readonly sourceUrl?: string;
  readonly tripDate?: string;
}

interface ImportFormProps {
  readonly tours: readonly CatalogTour[];
  readonly busy: boolean;
  readonly onSubmit: (body: ImportedReviewBody) => void;
  readonly onCancel: () => void;
}

/**
 * Copies in a review a traveller published somewhere else. The source is required and is shown with the review, so
 * a reader can check it: this form is for real reviews only, never for writing one.
 */
export function ImportForm({ tours, busy, onSubmit, onCancel }: ImportFormProps) {
  const { t, locale } = useDash();
  const [fields, setFields] = useState({
    tourRef: tours[0]?.ref ?? '',
    rating: '5',
    authorName: '',
    text: '',
    language: 'en',
    sourceName: '',
    sourceUrl: '',
    tripDate: '',
  });
  const set = (key: keyof typeof fields) => (event: { target: { value: string } }) =>
    setFields({ ...fields, [key]: event.target.value });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit({
      tourRef: fields.tourRef,
      rating: Number(fields.rating),
      text: fields.text.trim(),
      authorName: fields.authorName.trim(),
      language: fields.language,
      sourceName: fields.sourceName.trim(),
      ...(fields.sourceUrl.trim() ? { sourceUrl: fields.sourceUrl.trim() } : {}),
      ...(fields.tripDate ? { tripDate: fields.tripDate } : {}),
    });
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <p className="rounded-lg bg-gold/10 p-3 text-sm">{t.reviews.importRule}</p>
      <Field label={t.reviews.tour}>
        <Select value={fields.tourRef} onChange={set('tourRef')} required>
          {tours.map((tour) => (
            <option key={tour.ref} value={tour.ref}>
              {tour.texts[locale]?.title ?? Object.values(tour.texts)[0]?.title ?? tour.ref}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.reviews.author}>
          <Input value={fields.authorName} onChange={set('authorName')} minLength={2} maxLength={60} required />
        </Field>
        <Field label={t.reviews.rating}>
          <Select value={fields.rating} onChange={set('rating')}>
            {[5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label={t.reviews.text}>
        <Textarea value={fields.text} onChange={set('text')} minLength={10} maxLength={2000} required />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.reviews.sourceName}>
          <Input
            value={fields.sourceName}
            onChange={set('sourceName')}
            placeholder="Google"
            minLength={2}
            maxLength={60}
            required
          />
        </Field>
        <Field label={t.reviews.sourceUrl}>
          <Input type="url" dir="ltr" value={fields.sourceUrl} onChange={set('sourceUrl')} maxLength={500} />
        </Field>
        <Field label={t.reviews.language}>
          <Select value={fields.language} onChange={set('language')}>
            {['en', 'ar', 'de', 'ru', 'fr', 'es', 'it'].map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.reviews.tripDate}>
          <Input type="date" dir="ltr" value={fields.tripDate} onChange={set('tripDate')} />
        </Field>
      </div>
      <div className="flex gap-3">
        <Button type="submit" disabled={busy}>
          {busy ? t.common.saving : t.common.save}
        </Button>
        <Button variant="outline" onClick={onCancel}>
          {t.common.cancel}
        </Button>
      </div>
    </form>
  );
}
