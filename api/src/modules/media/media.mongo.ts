import { Schema, isValidObjectId, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import type { MediaItem, MediaPatch, MediaRecord, MediaRepository } from './media.types';

interface MediaDoc extends MediaRecord {
  createdAt: Date;
}

const text = { type: String, default: '' };
const schema = new Schema<MediaDoc>({
  alt: { en: { type: String, required: true }, ar: { type: String, required: true } },
  pages: { type: [String], default: [] },
  origin: text,
  file: { type: String, required: true },
  width: { type: Number, required: true },
  height: { type: Number, required: true },
  createdAt: { type: Date, required: true },
});
schema.index({ file: 1 }, { name: 'file_unique', unique: true });
schema.index({ createdAt: -1, _id: -1 }, { name: 'newest' });

const MediaModel = model<MediaDoc>('Media', schema);
type Lean = MediaDoc & { _id: unknown };

const toItem = (doc: Lean): MediaItem => ({
  id: String(doc._id),
  alt: { en: doc.alt.en, ar: doc.alt.ar },
  pages: doc.pages,
  origin: doc.origin,
  file: doc.file,
  width: doc.width,
  height: doc.height,
  createdAt: doc.createdAt.toISOString(),
});
const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class MongoMediaRepository implements MediaRepository {
  async create(record: MediaRecord): Promise<MediaItem> {
    return toItem((await MediaModel.create({ ...record, createdAt: new Date() })).toObject());
  }

  async list(search: string | undefined, { page, limit }: PageQuery): Promise<Page<MediaItem>> {
    const pattern = search ? { $regex: escapeRegex(search), $options: 'i' } : null;
    const where = pattern
      ? { $or: ['alt.en', 'alt.ar', 'pages', 'origin'].map((field) => ({ [field]: pattern })) }
      : {};
    const [docs, total] = await Promise.all([
      MediaModel.find(where)
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      MediaModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toItem), page, limit, total };
  }

  async findById(id: string): Promise<MediaItem | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await MediaModel.findById(id).maxTimeMS(5000).lean<Lean>();
    return doc ? toItem(doc) : null;
  }

  async update(id: string, patch: MediaPatch): Promise<MediaItem | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await MediaModel.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true })
      .maxTimeMS(5000)
      .lean<Lean>();
    return doc ? toItem(doc) : null;
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await MediaModel.deleteOne({ _id: id })).deletedCount === 1;
  }
}
