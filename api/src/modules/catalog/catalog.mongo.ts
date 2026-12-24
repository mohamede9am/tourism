import { Schema, isValidObjectId, model, type FilterQuery } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  TOUR_STATUSES,
  TourConflict,
  slugKeys,
  type Tour,
  type TourFilter,
  type TourInput,
  type TourPatch,
  type ToursRepository,
} from './catalog.types';

interface TourDoc extends TourInput {
  /** `section:slug` for every section the tour is written in; a unique index keeps a slug to one tour. */
  slugKeys: string[];
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<TourDoc>(
  {
    ref: { type: String, required: true },
    status: { type: String, enum: TOUR_STATUSES, default: 'draft' },
    destinationId: { type: String, default: 'cairo' },
    durationHours: { type: Number, required: true },
    guideLanguages: { type: [String], default: [] },
    fromPriceMinor: { type: Number },
    categoryIds: { type: [String], default: [] },
    attractionIds: { type: [String], default: [] },
    // Validated by zod before it gets here; stored as written.
    texts: { type: Schema.Types.Mixed, required: true },
    slugKeys: { type: [String], default: [] },
  },
  { timestamps: true, minimize: false },
);
schema.index({ ref: 1 }, { name: 'ref_unique', unique: true });
schema.index({ slugKeys: 1 }, { name: 'slug_unique_per_section', unique: true });
// The dashboard list: one status, newest first.
schema.index({ status: 1, updatedAt: -1, _id: -1 }, { name: 'by_status' });

const TourModel = model<TourDoc>('Tour', schema);

type Lean = TourDoc & { _id: unknown };

const toTour = (doc: Lean): Tour => ({
  id: String(doc._id),
  ref: doc.ref,
  status: doc.status,
  destinationId: doc.destinationId,
  durationHours: doc.durationHours,
  guideLanguages: doc.guideLanguages,
  ...(doc.fromPriceMinor === undefined || doc.fromPriceMinor === null ? {} : { fromPriceMinor: doc.fromPriceMinor }),
  categoryIds: doc.categoryIds,
  attractionIds: doc.attractionIds,
  texts: doc.texts,
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
});

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const query = (filter: TourFilter): FilterQuery<TourDoc> => ({
  ...(filter.status ? { status: filter.status } : {}),
  ...(filter.search ? { ref: { $regex: escapeRegex(filter.search), $options: 'i' } } : {}),
});

const DUPLICATE_KEY = 11000;

/** Turns a unique-index violation into the conflict the routes understand; anything else is rethrown. */
const asConflict = (error: unknown): never => {
  const mongo = error as { code?: number; keyPattern?: Record<string, unknown> };
  if (mongo.code !== DUPLICATE_KEY) throw error;
  throw new TourConflict(mongo.keyPattern && 'ref' in mongo.keyPattern ? 'ref' : 'slug');
};

export class MongoToursRepository implements ToursRepository {
  async create(input: TourInput): Promise<Tour> {
    try {
      const doc = await TourModel.create({ ...input, slugKeys: slugKeys(input.texts) });
      return toTour(doc.toObject());
    } catch (error) {
      return asConflict(error);
    }
  }

  async list(filter: TourFilter, { page, limit }: PageQuery): Promise<Page<Tour>> {
    const where = query(filter);
    const [docs, total] = await Promise.all([
      TourModel.find(where)
        .sort({ updatedAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      TourModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toTour), page, limit, total };
  }

  async findById(id: string): Promise<Tour | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await TourModel.findById(id).maxTimeMS(5000).lean<Lean>();
    return doc ? toTour(doc) : null;
  }

  async findPublishedByRef(ref: string): Promise<Tour | null> {
    const doc = await TourModel.findOne({ ref, status: 'published' }).maxTimeMS(5000).lean<Lean>();
    return doc ? toTour(doc) : null;
  }

  async update(id: string, patch: TourPatch): Promise<Tour | null> {
    if (!isValidObjectId(id)) return null;
    const { fromPriceMinor, ...rest } = patch;
    const set = { ...rest, ...(patch.texts ? { slugKeys: slugKeys(patch.texts) } : {}) };
    try {
      const doc = await TourModel.findByIdAndUpdate(
        id,
        {
          $set: { ...set, ...(typeof fromPriceMinor === 'number' ? { fromPriceMinor } : {}) },
          ...(fromPriceMinor === null ? { $unset: { fromPriceMinor: 1 } } : {}),
        },
        { new: true, runValidators: true },
      )
        .maxTimeMS(5000)
        .lean<Lean>();
      return doc ? toTour(doc) : null;
    } catch (error) {
      return asConflict(error);
    }
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await TourModel.deleteOne({ _id: id })).deletedCount === 1;
  }
}
