import { Schema, isValidObjectId, model, type FilterQuery } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  NOTE_CATEGORIES,
  type Note,
  type NoteFilter,
  type NoteInput,
  type NotePatch,
  type NotesRepository,
} from './notes.types';

interface NoteDoc extends NoteInput {
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<NoteDoc>(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    body: { type: String, default: '', maxlength: 20_000 },
    category: { type: String, enum: NOTE_CATEGORIES, default: 'general' },
    tags: { type: [String], default: [] },
    pinned: { type: Boolean, default: false },
    shareWithAssistant: { type: Boolean, default: true },
  },
  { timestamps: true },
);
// The notebook list: one category, pinned first, newest first.
schema.index({ category: 1, pinned: -1, updatedAt: -1, _id: -1 }, { name: 'by_category' });
schema.index({ tags: 1, updatedAt: -1, _id: -1 }, { name: 'by_tag' });
schema.index({ shareWithAssistant: 1, updatedAt: -1, _id: -1 }, { name: 'shared_with_assistant' });

const NoteModel = model<NoteDoc>('Note', schema);

type Lean = NoteDoc & { _id: unknown };

const toNote = (doc: Lean): Note => ({
  id: String(doc._id),
  title: doc.title,
  body: doc.body,
  category: doc.category,
  tags: doc.tags,
  pinned: doc.pinned,
  shareWithAssistant: doc.shareWithAssistant,
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
});

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const query = (filter: NoteFilter): FilterQuery<NoteDoc> => ({
  ...(filter.category ? { category: filter.category } : {}),
  ...(filter.tag ? { tags: filter.tag.toLowerCase() } : {}),
  ...(filter.search
    ? {
        $or: ['title', 'body'].map((field) => ({
          [field]: { $regex: escapeRegex(filter.search ?? ''), $options: 'i' },
        })),
      }
    : {}),
});

const SORT = { pinned: -1, updatedAt: -1, _id: -1 } as const;

export class MongoNotesRepository implements NotesRepository {
  async create(input: NoteInput): Promise<Note> {
    const doc = await NoteModel.create(input);
    return toNote(doc.toObject());
  }

  async list(filter: NoteFilter, { page, limit }: PageQuery): Promise<Page<Note>> {
    const where = query(filter);
    const [docs, total] = await Promise.all([
      NoteModel.find(where)
        .sort(SORT)
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      NoteModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toNote), page, limit, total };
  }

  async findById(id: string): Promise<Note | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await NoteModel.findById(id).lean<Lean>();
    return doc ? toNote(doc) : null;
  }

  async update(id: string, patch: NotePatch): Promise<Note | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await NoteModel.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true }).lean<Lean>();
    return doc ? toNote(doc) : null;
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await NoteModel.deleteOne({ _id: id })).deletedCount === 1;
  }

  async listShared(limit: number): Promise<Note[]> {
    const docs = await NoteModel.find({ shareWithAssistant: true })
      .sort(SORT)
      .limit(limit)
      .maxTimeMS(5000)
      .lean<Lean[]>();
    return docs.map(toNote);
  }
}
