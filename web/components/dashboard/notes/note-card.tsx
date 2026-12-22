'use client';

import { EyeOff, Pencil, Pin, PinOff, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import type { Note } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Badge } from '../ui/misc';

interface NoteCardProps {
  readonly note: Note;
  readonly onEdit: () => void;
  readonly onDelete: () => void;
  readonly onTogglePin: () => void;
}

const ACTION = 'grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-ink/5 hover:text-ink';

export function NoteCard({ note, onEdit, onDelete, onTogglePin }: NoteCardProps) {
  const { t, locale } = useDash();
  const updated = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(note.updatedAt));
  return (
    // `layout` lets the remaining cards glide into place when one is added, pinned or deleted.
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="flex flex-col rounded-2xl border border-line bg-surface p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-semibold leading-snug">
          {note.pinned && <Pin size={14} className="me-1.5 inline -translate-y-px text-gold" aria-hidden="true" />}
          {note.title}
        </h2>
      </div>
      {note.body && (
        <p className="mt-2 line-clamp-5 whitespace-pre-line text-sm leading-relaxed text-muted">{note.body}</p>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <Badge tone="primary">{t.notes.categories[note.category]}</Badge>
        {note.tags.map((tag) => (
          <Badge key={tag} tone="muted">
            {tag}
          </Badge>
        ))}
        {!note.shareWithAssistant && (
          <span title={t.notes.hidden} className="text-muted">
            <EyeOff size={14} aria-label={t.notes.hidden} />
          </span>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
        <time dateTime={note.updatedAt} className="text-xs text-muted">
          {updated}
        </time>
        <div className="flex">
          <button
            type="button"
            className={ACTION}
            onClick={onTogglePin}
            aria-label={note.pinned ? t.notes.unpin : t.notes.pin}
          >
            {note.pinned ? <PinOff size={16} aria-hidden="true" /> : <Pin size={16} aria-hidden="true" />}
          </button>
          <button type="button" className={ACTION} onClick={onEdit} aria-label={t.common.edit}>
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${ACTION} hover:text-danger`}
            onClick={onDelete}
            aria-label={t.common.delete}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
