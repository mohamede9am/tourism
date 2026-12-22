'use client';

import { useQuery } from '@tanstack/react-query';
import { Map, Pencil, Plus, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { api } from '@/lib/dashboard/api';
import { TOUR_SECTIONS, type CatalogTour, type Page, type TourSection } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Badge, Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { useResourceMutations } from '../use-resource';
import { TourForm, type TourBody } from './tour-form';

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/** The title in the dashboard's language when the tour is written in it, otherwise in whichever it has. */
const titleOf = (tour: CatalogTour, locale: string): string =>
  tour.texts[locale]?.title ?? Object.values(tour.texts)[0]?.title ?? tour.ref;

function TourRow({ tour, onEdit, onDelete }: { tour: CatalogTour; onEdit: () => void; onDelete: () => void }) {
  const { t, locale } = useDash();
  const price = tour.fromPriceMinor === undefined ? t.tours.noPrice : dollars.format(tour.fromPriceMinor / 100);
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5"
    >
      <div className="min-w-0 flex-1 basis-56">
        <p className="truncate font-medium">{titleOf(tour, locale)}</p>
        <p className="text-xs text-muted">
          <bdi>{tour.durationHours}</bdi> {t.tours.hours} · <bdi dir="ltr">{price}</bdi> ·{' '}
          <bdi dir="ltr">{Object.keys(tour.texts).join(', ')}</bdi>
        </p>
      </div>
      <Badge tone={tour.status === 'published' ? 'primary' : 'muted'}>{t.tours.statuses[tour.status]}</Badge>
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

type Editing = { readonly tour: CatalogTour | null } | null;

interface EditorProps {
  readonly editing: Editing;
  readonly busy: boolean;
  readonly onSubmit: (id: string | undefined, body: TourBody) => void;
  readonly onClose: () => void;
}

/** One language at a time: switching language swaps the text fields and keeps the tour's other languages. */
function TourEditor({ editing, busy, onSubmit, onClose }: EditorProps) {
  const { t, locale } = useDash();
  const [section, setSection] = useState<TourSection>(locale);
  const tour = editing?.tour ?? null;
  const options = TOUR_SECTIONS.map((value) => ({ value, label: t.tours.sections[value] }));
  return (
    <Dialog open={editing !== null} onClose={onClose} title={tour ? t.tours.edit : t.tours.new} variant="sheet">
      <div className="mb-5">
        <Chips options={options} value={section} onChange={setSection} label={t.tours.section} />
        {tour && !tour.texts[section] && <p className="mt-2 text-sm text-gold">{t.tours.notWritten}</p>}
      </div>
      <TourForm
        key={`${tour?.id ?? 'new'}-${section}`}
        tour={tour}
        section={section}
        busy={busy}
        onSubmit={(body) => onSubmit(tour?.id, body)}
        onCancel={onClose}
      />
    </Dialog>
  );
}

export function ToursScreen() {
  const { t } = useDash();
  const [editing, setEditing] = useState<Editing>(null);
  const tours = useQuery({ queryKey: ['tours'], queryFn: () => api<Page<CatalogTour>>('/catalog/tours?limit=100') });
  const { save, remove } = useResourceMutations<TourBody>('/catalog/tours', 'tours', {
    ref_taken: t.tours.refTaken,
    slug_taken: t.tours.slugTaken,
    invalid_input: t.tours.invalid,
  });
  const items = tours.data?.items ?? [];
  const newButton = (
    <Button onClick={() => setEditing({ tour: null })}>
      <Plus size={18} aria-hidden="true" />
      {t.tours.new}
    </Button>
  );

  return (
    <>
      <PageHeader title={t.tours.title} action={newButton} />
      <QueryState
        query={tours}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={Map} title={t.tours.empty} hint={t.tours.emptyHint} action={newButton} />}
      />
      <ul
        hidden={items.length === 0}
        className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <AnimatePresence initial={false}>
          {items.map((tour) => (
            <TourRow
              key={tour.id}
              tour={tour}
              onEdit={() => setEditing({ tour })}
              onDelete={() => remove.mutate(tour.id)}
            />
          ))}
        </AnimatePresence>
      </ul>
      <TourEditor
        editing={editing}
        busy={save.isPending}
        onSubmit={(id, body) => save.mutate({ id, body }, { onSuccess: () => setEditing(null) })}
        onClose={() => setEditing(null)}
      />
    </>
  );
}
