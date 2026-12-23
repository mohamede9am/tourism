'use client';

import { ImagePlus, X } from 'lucide-react';
import { useState } from 'react';
import type { ArticleKind, EditorOptions, SavedArticle } from '@/lib/dashboard/content/types';
import { PhotoPicker } from '../media/photo-picker';
import { asGridPhoto, useLibrary } from '../media/use-library';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { ChoiceList } from '../ui/choice-list';
import { Field, Input, Select } from '../ui/field';
import { IconButton } from '../ui/icon-button';

/** Everything about an article that its languages share. */
export type SharedFields = Omit<SavedArticle, 'id' | 'ref' | 'status' | 'texts'>;

interface SettingsProps {
  readonly value: SharedFields;
  readonly options: EditorOptions;
  readonly onChange: (value: SharedFields) => void;
}

function Photos({ value, options, onChange }: SettingsProps) {
  const { t, locale } = useDash();
  const [picking, setPicking] = useState(false);
  const library = useLibrary('');
  const known = new Map(
    [
      ...(library.data?.items ?? []).map((item) => asGridPhoto(item, locale)),
      ...options.sitePhotos.map((photo) => ({ ref: `site:${photo.file}`, src: photo.src, alt: photo.alt })),
    ].map((photo) => [photo.ref, photo]),
  );
  const set = (photos: readonly string[]) => onChange({ ...value, photos });
  return (
    <section>
      <h2 className="text-sm font-medium">{t.editor.photos}</h2>
      <p className="mt-1 text-xs text-muted">{t.editor.photosNote}</p>
      <ul className="mt-3 flex flex-wrap gap-3">
        {value.photos.map((ref) => (
          <li key={ref} className="relative w-36 overflow-hidden rounded-xl border border-line">
            <img
              src={known.get(ref)?.src}
              alt={known.get(ref)?.alt ?? ref}
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute end-1 top-1 rounded-lg bg-surface/90">
              <IconButton
                icon={X}
                label={t.editor.remove}
                onClick={() => set(value.photos.filter((item) => item !== ref))}
              />
            </span>
          </li>
        ))}
      </ul>
      <Button variant="outline" className="mt-3" onClick={() => setPicking(true)}>
        <ImagePlus size={18} aria-hidden="true" />
        {t.editor.addPhoto}
      </Button>
      {picking && (
        <PhotoPicker
          value={value.photos}
          sitePhotos={options.sitePhotos}
          onChange={set}
          onClose={() => setPicking(false)}
        />
      )}
    </section>
  );
}

export function ArticleSettings(props: SettingsProps) {
  const { value, options, onChange } = props;
  const { t } = useDash();
  return (
    <div className="space-y-6 rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.editor.tour}>
          <Select
            value={value.primaryTourId}
            onChange={(event) => onChange({ ...value, primaryTourId: event.target.value })}
          >
            <option value="">{t.editor.chooseTour}</option>
            {options.tours.map((tour) => (
              <option key={tour.id} value={tour.id}>
                {tour.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.editor.kind}>
          <Select
            value={value.kind}
            // Topics belong to one kind, so the old ones are let go with it.
            onChange={(event) => onChange({ ...value, kind: event.target.value as ArticleKind, topicIds: [] })}
          >
            <option value="history">{t.content.kinds.history}</option>
            <option value="guide">{t.content.kinds.guide}</option>
          </Select>
        </Field>
        <Field label={t.editor.author}>
          <Input
            value={value.author ?? ''}
            maxLength={80}
            onChange={(event) => {
              const { author: _author, ...rest } = value;
              void _author;
              onChange(event.target.value ? { ...rest, author: event.target.value } : rest);
            }}
          />
        </Field>
        <Field label={t.editor.reviewAt}>
          <Input
            type="date"
            value={value.reviewAt}
            onChange={(event) => onChange({ ...value, reviewAt: event.target.value })}
          />
        </Field>
      </div>
      <ChoiceList
        label={t.editor.topics}
        choices={options.topics[value.kind]}
        value={value.topicIds}
        onChange={(topicIds) => onChange({ ...value, topicIds })}
      />
      <ChoiceList
        label={t.editor.places}
        choices={options.places}
        value={value.attractionIds}
        onChange={(attractionIds) => onChange({ ...value, attractionIds })}
      />
      <Photos {...props} />
    </div>
  );
}
