'use client';

import { useQuery } from '@tanstack/react-query';
import { NotebookPen, Plus, Search } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { useDeferredValue, useState } from 'react';
import { api, query } from '@/lib/dashboard/api';
import { NOTE_CATEGORIES, type Note, type NoteCategory, type Page } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Input } from '../ui/field';
import { Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { useResourceMutations } from '../use-resource';
import { NoteCard } from './note-card';
import { NoteForm, type NoteBody } from './note-form';

type Filter = NoteCategory | 'all';
type Editing = { readonly note: Note | null } | null;

const GRID = 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3';

function ConfirmDelete({
  note,
  onClose,
  onConfirm,
}: {
  note: Note | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const { t } = useDash();
  return (
    <Dialog open={note !== null} onClose={onClose} title={t.notes.deleteTitle} description={t.notes.deleteText}>
      <p className="font-medium">{note?.title}</p>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="quiet" onClick={onClose}>
          {t.common.cancel}
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          {t.common.delete}
        </Button>
      </div>
    </Dialog>
  );
}

const CardSkeletons = () => (
  <div className={GRID}>
    {[0, 1, 2].map((key) => (
      <Skeleton key={key} className="h-44" />
    ))}
  </div>
);

interface NoteEditorProps {
  readonly editing: Editing;
  readonly defaultCategory: NoteCategory;
  readonly busy: boolean;
  readonly onSubmit: (body: NoteBody) => void;
  readonly onClose: () => void;
}

function NoteEditor({ editing, defaultCategory, busy, onSubmit, onClose }: NoteEditorProps) {
  const { t } = useDash();
  const note = editing?.note ?? null;
  return (
    <Dialog open={editing !== null} onClose={onClose} title={note ? t.notes.edit : t.notes.new}>
      <NoteForm
        key={note?.id ?? 'new'}
        note={note}
        defaultCategory={defaultCategory}
        busy={busy}
        onSubmit={onSubmit}
        onCancel={onClose}
      />
    </Dialog>
  );
}

const useNotes = (category: Filter, term: string) =>
  useQuery({
    queryKey: ['notes', category, term],
    queryFn: () =>
      api<Page<Note>>(
        `/notes${query({ category: category === 'all' ? undefined : category, search: term, limit: 100 })}`,
      ),
  });

export function NotesScreen() {
  const { t } = useDash();
  const [category, setCategory] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Editing>(null);
  const [deleting, setDeleting] = useState<Note | null>(null);
  const term = useDeferredValue(search.trim());

  const notes = useNotes(category, term);
  const { save, remove } = useResourceMutations<Partial<NoteBody>>('/notes', 'notes');

  const submit = (body: NoteBody) =>
    save.mutate({ id: editing?.note?.id, body }, { onSuccess: () => setEditing(null) });
  const confirmDelete = () => {
    remove.mutate(deleting?.id ?? '');
    setDeleting(null);
  };
  const newButton = (
    <Button onClick={() => setEditing({ note: null })}>
      <Plus size={18} aria-hidden="true" />
      {t.notes.new}
    </Button>
  );
  const options = [
    { value: 'all' as const, label: t.common.all },
    ...NOTE_CATEGORIES.map((value) => ({ value, label: t.notes.categories[value] })),
  ];
  const items = notes.data?.items ?? [];

  return (
    <>
      <PageHeader title={t.notes.title} action={newButton} />
      <div className="mb-5 space-y-4">
        <div className="relative max-w-md">
          <Search size={16} className="pointer-events-none absolute start-3 top-3 text-muted" aria-hidden="true" />
          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t.common.search}
            aria-label={t.common.search}
            className="ps-9"
          />
        </div>
        <Chips options={options} value={category} onChange={setCategory} label={t.notes.fieldCategory} />
      </div>

      <QueryState
        query={notes}
        isEmpty={items.length === 0}
        loading={<CardSkeletons />}
        empty={<EmptyState icon={NotebookPen} title={t.notes.empty} hint={t.notes.emptyHint} action={newButton} />}
      />
      <div className={GRID}>
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={() => setEditing({ note })}
              onDelete={() => setDeleting(note)}
              onTogglePin={() => save.mutate({ id: note.id, body: { pinned: !note.pinned } })}
            />
          ))}
        </AnimatePresence>
      </div>

      <NoteEditor
        editing={editing}
        defaultCategory={category === 'all' ? 'general' : category}
        busy={save.isPending}
        onSubmit={submit}
        onClose={() => setEditing(null)}
      />
      <ConfirmDelete note={deleting} onClose={() => setDeleting(null)} onConfirm={confirmDelete} />
    </>
  );
}
