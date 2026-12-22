import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';

/** The notebook's fixed shelves. A note belongs to exactly one. */
export const NOTE_CATEGORIES = [
  'general',
  'seo',
  'content',
  'partners',
  'pricing',
  'integrations',
  'bookings',
  'ideas',
] as const;
export type NoteCategory = (typeof NOTE_CATEGORIES)[number];

export const noteInput = z.object({
  title: z.string().trim().min(1).max(160),
  body: z.string().trim().max(20_000).default(''),
  category: z.enum(NOTE_CATEGORIES).default('general'),
  tags: z.array(z.string().trim().toLowerCase().min(1).max(40)).max(12).default([]),
  pinned: z.boolean().default(false),
  /** When true the AI assistant may read this note as part of what it knows about the business. */
  shareWithAssistant: z.boolean().default(true),
});
export type NoteInput = z.infer<typeof noteInput>;
export const notePatch = noteInput.partial();
export type NotePatch = z.infer<typeof notePatch>;

export interface Note extends NoteInput {
  readonly id: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface NoteFilter {
  readonly category?: NoteCategory | undefined;
  readonly tag?: string | undefined;
  readonly search?: string | undefined;
}

/** What the service needs from storage. Mongo and the in-memory store both implement it. */
export interface NotesRepository {
  create(input: NoteInput): Promise<Note>;
  list(filter: NoteFilter, page: PageQuery): Promise<Page<Note>>;
  findById(id: string): Promise<Note | null>;
  update(id: string, patch: NotePatch): Promise<Note | null>;
  remove(id: string): Promise<boolean>;
  /** Notes the assistant may read, newest first. */
  listShared(limit: number): Promise<Note[]>;
}
