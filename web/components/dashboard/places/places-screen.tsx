'use client';

import { useQuery } from '@tanstack/react-query';
import { MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { api } from '@/lib/dashboard/api';
import { TOUR_SECTIONS, type CatalogPlace, type Page, type TourSection } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Badge, Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { useResourceMutations } from '../use-resource';
import { PlaceForm, type PlaceBody } from './place-form';

const nameOf = (place: CatalogPlace, locale: string): string =>
  place.texts[locale]?.name ?? Object.values(place.texts)[0]?.name ?? place.ref;

/** What a place still lacks is said in the row, so gaps are visible without opening each one. */
function PlaceRow({ place, onEdit, onDelete }: { place: CatalogPlace; onEdit: () => void; onDelete: () => void }) {
  const { t, locale } = useDash();
  const missing = [
    place.latitude === undefined ? t.places.noPoint : '',
    place.sources.length === 0 ? t.places.noSource : '',
  ].filter(Boolean);
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5"
    >
      <div className="min-w-0 flex-1 basis-56">
        <p className="truncate font-medium">{nameOf(place, locale)}</p>
        <p className="text-xs text-muted">
          <bdi dir="ltr">{place.ref}</bdi>
          {missing.length > 0 && <span className="text-gold"> · {missing.join(' · ')}</span>}
        </p>
      </div>
      <Badge tone={place.status === 'published' ? 'primary' : 'muted'}>{t.tours.statuses[place.status]}</Badge>
      <div className="flex">
        <Button variant="quiet" size="sm" className="w-9 px-0" onClick={onEdit} aria-label={t.common.edit}>
          <Pencil size={16} aria-hidden="true" />
        </Button>
        <Button
          variant="quiet"
          size="sm"
          className="w-9 px-0 hover:text-danger"
          onClick={onDelete}
          aria-label={t.common.delete}
        >
          <Trash2 size={16} aria-hidden="true" />
        </Button>
      </div>
    </motion.li>
  );
}

type Editing = { readonly place: CatalogPlace | null } | null;

interface EditorProps {
  readonly editing: Editing;
  readonly busy: boolean;
  readonly onSubmit: (id: string | undefined, body: PlaceBody) => void;
  readonly onClose: () => void;
}

function PlaceEditor({ editing, busy, onSubmit, onClose }: EditorProps) {
  const { t, locale } = useDash();
  const [section, setSection] = useState<TourSection>(locale);
  const place = editing?.place ?? null;
  const options = TOUR_SECTIONS.map((value) => ({ value, label: t.tours.sections[value] }));
  return (
    <Dialog open={editing !== null} onClose={onClose} title={place ? t.places.edit : t.places.new} variant="sheet">
      <div className="mb-5">
        <Chips options={options} value={section} onChange={setSection} label={t.tours.section} />
        {place && !place.texts[section] && <p className="mt-2 text-sm text-gold">{t.tours.notWritten}</p>}
      </div>
      <PlaceForm
        key={`${place?.id ?? 'new'}-${section}`}
        place={place}
        section={section}
        busy={busy}
        onSubmit={(body) => onSubmit(place?.id, body)}
        onCancel={onClose}
      />
    </Dialog>
  );
}

export function PlacesScreen() {
  const { t } = useDash();
  const [editing, setEditing] = useState<Editing>(null);
  const places = useQuery({
    queryKey: ['places'],
    queryFn: () => api<Page<CatalogPlace>>('/catalog/attractions?limit=100'),
  });
  const { save, remove } = useResourceMutations<PlaceBody>('/catalog/attractions', 'places', {
    ref_taken: t.tours.refTaken,
    slug_taken: t.tours.slugTaken,
    invalid_input: t.places.invalid,
  });
  const items = places.data?.items ?? [];
  const newButton = (
    <Button onClick={() => setEditing({ place: null })}>
      <Plus size={18} aria-hidden="true" />
      {t.places.new}
    </Button>
  );

  return (
    <>
      <PageHeader title={t.places.title} action={newButton} />
      <QueryState
        query={places}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={MapPin} title={t.places.empty} hint={t.places.emptyHint} action={newButton} />}
      />
      <ul
        hidden={items.length === 0}
        className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <AnimatePresence initial={false}>
          {items.map((place) => (
            <PlaceRow
              key={place.id}
              place={place}
              onEdit={() => setEditing({ place })}
              onDelete={() => remove.mutate(place.id)}
            />
          ))}
        </AnimatePresence>
      </ul>
      <PlaceEditor
        editing={editing}
        busy={save.isPending}
        onSubmit={(id, body) => save.mutate({ id, body }, { onSuccess: () => setEditing(null) })}
        onClose={() => setEditing(null)}
      />
    </>
  );
}
