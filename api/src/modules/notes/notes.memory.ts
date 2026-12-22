import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import type { Note, NoteFilter, NoteInput, NotePatch, NotesRepository } from './notes.types';

const matches = (note: Note, filter: NoteFilter): boolean => {
  const text = `${note.title} ${note.body}`.toLowerCase();
  return (
    (!filter.category || note.category === filter.category) &&
    (!filter.tag || note.tags.includes(filter.tag.toLowerCase())) &&
    (!filter.search || text.includes(filter.search.toLowerCase()))
  );
};

/** Pinned first, then most recently changed. The Mongo repository sorts the same way. */
const order = (a: Note, b: Note): number =>
  Number(b.pinned) - Number(a.pinned) || b.updatedAt.localeCompare(a.updatedAt);

export class MemoryNotesRepository implements NotesRepository {
  private readonly notes = new Map<string, Note>();

  async create(input: NoteInput): Promise<Note> {
    const now = new Date().toISOString();
    const note: Note = { ...input, id: randomUUID(), createdAt: now, updatedAt: now };
    this.notes.set(note.id, note);
    return note;
  }

  async list(filter: NoteFilter, page: PageQuery): Promise<Page<Note>> {
    const found = [...this.notes.values()].filter((note) => matches(note, filter)).sort(order);
    return paginate(found, page);
  }

  async findById(id: string): Promise<Note | null> {
    return this.notes.get(id) ?? null;
  }

  async update(id: string, patch: NotePatch): Promise<Note | null> {
    const current = this.notes.get(id);
    if (!current) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const next: Note = { ...current, ...defined, updatedAt: new Date().toISOString() };
    this.notes.set(id, next);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    return this.notes.delete(id);
  }

  async listShared(limit: number): Promise<Note[]> {
    return [...this.notes.values()]
      .filter((note) => note.shareWithAssistant)
      .sort(order)
      .slice(0, limit);
  }
}
