import { Schema, isValidObjectId, model, type FilterQuery } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  AttractionConflict,
  attractionSlugKeys,
  type Attraction,
  type AttractionFilter,
  type AttractionInput,
  type AttractionPatch,
  type AttractionsRepository,
} from './attractions.types';
import { TOUR_STATUSES } from './catalog.types';

interface AttractionDoc extends AttractionInput {
  slugKeys: string[];
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<AttractionDoc>(
  {
    ref: { type: String, required: true },
    status: { type: String, enum: TOUR_STATUSES, default: 'draft' },
    latitude: { type: Number },
    longitude: { type: Number },
    themeIds: { type: [String], default: [] },
    sources: { type: [{ _id: false, label: String, labelAr: String, url: String }], default: [] },
    // Validated by zod before it gets here; stored as written.
    texts: { type: Schema.Types.Mixed, required: true },
    slugKeys: { type: [String], default: [] },
  },
  { timestamps: true, minimize: false },
);
schema.index({ ref: 1 }, { name: 'ref_unique', unique: true });
schema.index({ slugKeys: 1 }, { name: 'slug_unique_per_section', unique: true });
schema.index({ status: 1, ref: 1 }, { name: 'by_status' });

const AttractionModel = model<AttractionDoc>('Attraction', schema);

type Lean = AttractionDoc & { _id: unknown };

const point = (doc: Lean): Pick<Attraction, 'latitude' | 'longitude'> =>
  typeof doc.latitude === 'number' && typeof doc.longitude === 'number'
    ? { latitude: doc.latitude, longitude: doc.longitude }
    : {};

const toAttraction = (doc: Lean): Attraction => ({
  id: String(doc._id),
  ref: doc.ref,
  status: doc.status,
  ...point(doc),
  themeIds: doc.themeIds,
  sources: doc.sources.map(({ label, labelAr, url }) => ({ label, ...(labelAr ? { labelAr } : {}), url })),
  texts: doc.texts,
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
});

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const query = (filter: AttractionFilter): FilterQuery<AttractionDoc> => ({
  ...(filter.status ? { status: filter.status } : {}),
  ...(filter.search ? { ref: { $regex: escapeRegex(filter.search), $options: 'i' } } : {}),
});

const DUPLICATE_KEY = 11000;

const asConflict = (error: unknown): never => {
  const mongo = error as { code?: number; keyPattern?: Record<string, unknown> };
  if (mongo.code !== DUPLICATE_KEY) throw error;
  throw new AttractionConflict(mongo.keyPattern && 'ref' in mongo.keyPattern ? 'ref' : 'slug');
};

export class MongoAttractionsRepository implements AttractionsRepository {
  async create(input: AttractionInput): Promise<Attraction> {
    try {
      const doc = await AttractionModel.create({ ...input, slugKeys: attractionSlugKeys(input.texts) });
      return toAttraction(doc.toObject());
    } catch (error) {
      return asConflict(error);
    }
  }

  async list(filter: AttractionFilter, { page, limit }: PageQuery): Promise<Page<Attraction>> {
    const where = query(filter);
    const [docs, total] = await Promise.all([
      AttractionModel.find(where)
        .sort({ ref: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      AttractionModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toAttraction), page, limit, total };
  }

  async findById(id: string): Promise<Attraction | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await AttractionModel.findById(id).maxTimeMS(5000).lean<Lean>();
    return doc ? toAttraction(doc) : null;
  }

  async update(id: string, patch: AttractionPatch): Promise<Attraction | null> {
    if (!isValidObjectId(id)) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const set = { ...defined, ...(patch.texts ? { slugKeys: attractionSlugKeys(patch.texts) } : {}) };
    try {
      const doc = await AttractionModel.findByIdAndUpdate(id, { $set: set }, { new: true, runValidators: true })
        .maxTimeMS(5000)
        .lean<Lean>();
      return doc ? toAttraction(doc) : null;
    } catch (error) {
      return asConflict(error);
    }
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await AttractionModel.deleteOne({ _id: id })).deletedCount === 1;
  }
}
