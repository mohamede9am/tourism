'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { NOTE_CATEGORIES, type Note, type NoteCategory } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Checkbox, Field, Input, Select, Textarea } from '../ui/field';

const schema = z.object({
  title: z.string().trim().min(1).max(160),
  body: z.string().trim().max(20_000),
  category: z.enum(NOTE_CATEGORIES),
  tags: z.string().max(400),
  pinned: z.boolean(),
  shareWithAssistant: z.boolean(),
});
type FormValues = z.infer<typeof schema>;

export interface NoteBody extends Omit<FormValues, 'tags'> {
  readonly tags: string[];
}

const toTags = (text: string): string[] =>
  [
    ...new Set(
      text
        .split(/[,،]/)
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean),
    ),
  ].slice(0, 12);

const BLANK = { title: '', body: '', tags: '', pinned: false, shareWithAssistant: true };
const fromNote = (note: Note): FormValues => ({
  title: note.title,
  body: note.body,
  category: note.category,
  tags: note.tags.join(', '),
  pinned: note.pinned,
  shareWithAssistant: note.shareWithAssistant,
});

interface NoteFormProps {
  readonly note: Note | null;
  readonly defaultCategory: NoteCategory;
  readonly busy: boolean;
  readonly onSubmit: (body: NoteBody) => void;
  readonly onCancel: () => void;
}

export function NoteForm({ note, defaultCategory, busy, onSubmit, onCancel }: NoteFormProps) {
  const { t } = useDash();
  const { register, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: note ? fromNote(note) : { ...BLANK, category: defaultCategory },
  });
  const titleError = formState.errors.title ? t.notes.fieldTitle : undefined;
  const submit = handleSubmit((values) => onSubmit({ ...values, tags: toTags(values.tags) }));

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field label={t.notes.fieldTitle} error={titleError}>
        <Input autoFocus aria-invalid={Boolean(titleError)} {...register('title')} />
      </Field>
      <Field label={t.notes.fieldBody}>
        <Textarea rows={7} {...register('body')} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.notes.fieldCategory}>
          <Select {...register('category')}>
            {NOTE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {t.notes.categories[category]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.notes.fieldTags}>
          <Input {...register('tags')} />
        </Field>
      </div>
      <div className="grid sm:grid-cols-2">
        <Checkbox label={t.notes.pinned} {...register('pinned')} />
        <Checkbox label={t.notes.share} {...register('shareWithAssistant')} />
      </div>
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
