'use client';

import { Images, Plus, Trash2 } from 'lucide-react';
import { useDeferredValue, useState } from 'react';
import type { EditorOptions, MediaItem } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Input } from '../ui/field';
import { EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { useResourceMutations } from '../use-resource';
import { PhotoForm } from './photo-form';
import { PhotoGrid } from './photo-grid';
import { asGridPhoto, useLibrary } from './use-library';

export function MediaScreen({ options }: { options: EditorOptions }) {
  const { t, locale } = useDash();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<MediaItem | 'new' | null>(null);
  const library = useLibrary(useDeferredValue(search.trim()));
  const { remove } = useResourceMutations('/media', 'media');
  const items = library.data?.items ?? [];
  const pages = [...options.places, ...options.tours.map((tour) => ({ id: `tour:${tour.id}`, name: tour.name }))];
  const close = () => setEditing(null);
  const item = editing === 'new' || editing === null ? undefined : editing;
  const add = (
    <Button onClick={() => setEditing('new')}>
      <Plus size={18} aria-hidden="true" />
      {t.media.add}
    </Button>
  );
  return (
    <>
      <PageHeader title={t.media.title} action={add} />
      <Input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder={t.media.search}
        aria-label={t.media.search}
        className="mb-5 sm:max-w-xs"
      />
      <QueryState
        query={library}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-64" />}
        empty={<EmptyState icon={Images} title={t.media.empty} hint={t.media.emptyHint} action={add} />}
      />
      <PhotoGrid
        photos={items.map((entry) => asGridPhoto(entry, locale))}
        onPress={(ref) => setEditing(items.find((entry) => ref === `library:${entry.id}`) ?? null)}
      />
      <Dialog open={editing !== null} onClose={close} title={item ? t.media.edit : t.media.add} variant="sheet">
        {editing !== null && <PhotoForm item={item} pages={pages} onDone={close} />}
        {item && (
          <Button
            variant="quiet"
            className="mt-4 text-danger"
            onClick={() => remove.mutate(item.id, { onSuccess: close })}
          >
            <Trash2 size={16} aria-hidden="true" />
            {t.common.delete}
          </Button>
        )}
      </Dialog>
    </>
  );
}
