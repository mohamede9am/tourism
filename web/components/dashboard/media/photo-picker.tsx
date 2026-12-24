'use client';

import { useDeferredValue, useState } from 'react';
import { fill } from '@/lib/dashboard/content/i18n';
import type { SitePhoto } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Input } from '../ui/field';
import { Chips } from '../ui/misc';
import { PhotoGrid } from './photo-grid';
import { asGridPhoto, useLibrary } from './use-library';

interface PhotoPickerProps {
  readonly value: readonly string[];
  readonly sitePhotos: readonly SitePhoto[];
  readonly onChange: (value: string[]) => void;
  readonly onClose: () => void;
}

/** Chooses an article's photos from the uploads and from the photos the site ships with, in the order pressed. */
export function PhotoPicker({ value, sitePhotos, onChange, onClose }: PhotoPickerProps) {
  const { t, locale } = useDash();
  const [tab, setTab] = useState<'mine' | 'site'>('site');
  const [search, setSearch] = useState('');
  const words = useDeferredValue(search.trim().toLowerCase());
  const library = useLibrary(words);
  const mine = (library.data?.items ?? []).map((item) => asGridPhoto(item, locale));
  const site = sitePhotos
    .filter((photo) => photo.alt.toLowerCase().includes(words))
    .map((photo) => ({ ref: `site:${photo.file}`, src: photo.src, alt: photo.alt }));
  const toggle = (ref: string) =>
    onChange(value.includes(ref) ? value.filter((item) => item !== ref) : [...value, ref]);
  return (
    <Dialog open onClose={onClose} title={t.media.pick} variant="sheet">
      <div className="space-y-4">
        <Chips
          label={t.media.title}
          value={tab}
          onChange={setTab}
          options={[
            { value: 'site', label: t.media.site },
            { value: 'mine', label: t.media.mine },
          ]}
        />
        <Input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t.media.search}
          aria-label={t.media.search}
        />
        <div className="[&_ul]:!grid-cols-2">
          <PhotoGrid photos={tab === 'mine' ? mine : site} chosen={value} onPress={toggle} />
        </div>
        <div className="sticky bottom-0 flex items-center justify-between gap-3 border-t border-line bg-surface py-3">
          <span className="text-sm text-muted">{fill(t.media.picked, { count: value.length })}</span>
          <Button onClick={onClose}>{t.media.done}</Button>
        </div>
      </div>
    </Dialog>
  );
}
