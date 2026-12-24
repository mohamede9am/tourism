import { Schema, isValidObjectId, model, type FilterQuery } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import { TOUR_STATUSES } from './catalog.types';
import {
  PackageConflict,
  packageSlugKeys,
  type Package,
  type PackageFilter,
  type PackageInput,
  type PackagesRepository,
} from './packages.types';

interface PackageDoc extends PackageInput {
  slugKeys: string[];
  createdAt: Date;
  updatedAt: Date;
}

const mixed = { type: Schema.Types.Mixed, required: true };
const schema = new Schema<PackageDoc>(
  {
    ref: { type: String, required: true },
    status: { type: String, enum: TOUR_STATUSES, default: 'draft' },
    destinationId: { type: String, default: 'cairo' },
    days: { type: Number, required: true },
    nights: { type: Number, required: true },
    // Validated by zod before they get here; stored as written.
    dayTourIds: mixed,
    tiers: mixed,
    texts: mixed,
    slugKeys: { type: [String], default: [] },
  },
  { timestamps: true, minimize: false },
);
schema.index({ ref: 1 }, { name: 'ref_unique', unique: true });
schema.index({ slugKeys: 1 }, { name: 'slug_unique_per_section', unique: true });
schema.index({ status: 1, updatedAt: -1, _id: -1 }, { name: 'by_status' });

const PackageModel = model<PackageDoc>('Package', schema);
type Lean = PackageDoc & { _id: unknown };

const toPackage = (doc: Lean): Package => ({
  id: String(doc._id),
  ref: doc.ref,
  status: doc.status,
  destinationId: doc.destinationId,
  days: doc.days,
  nights: doc.nights,
  dayTourIds: doc.dayTourIds,
  tiers: doc.tiers,
  texts: doc.texts,
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
});

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const query = (filter: PackageFilter): FilterQuery<PackageDoc> => ({
  ...(filter.status ? { status: filter.status } : {}),
  ...(filter.search ? { ref: { $regex: escapeRegex(filter.search), $options: 'i' } } : {}),
});

const DUPLICATE_KEY = 11000;
const asConflict = (error: unknown): never => {
  const mongo = error as { code?: number; keyPattern?: Record<string, unknown> };
  if (mongo.code !== DUPLICATE_KEY) throw error;
  throw new PackageConflict(mongo.keyPattern && 'ref' in mongo.keyPattern ? 'ref' : 'slug');
};

export class MongoPackagesRepository implements PackagesRepository {
  async create(input: PackageInput): Promise<Package> {
    try {
      return toPackage((await PackageModel.create({ ...input, slugKeys: packageSlugKeys(input.texts) })).toObject());
    } catch (error) {
      return asConflict(error);
    }
  }

  async list(filter: PackageFilter, { page, limit }: PageQuery): Promise<Page<Package>> {
    const where = query(filter);
    const [docs, total] = await Promise.all([
      PackageModel.find(where)
        .sort({ updatedAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      PackageModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toPackage), page, limit, total };
  }

  async findById(id: string): Promise<Package | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await PackageModel.findById(id).maxTimeMS(5000).lean<Lean>();
    return doc ? toPackage(doc) : null;
  }

  async replace(id: string, input: PackageInput): Promise<Package | null> {
    if (!isValidObjectId(id)) return null;
    const { ref: _ref, ...rest } = input;
    void _ref;
    try {
      const doc = await PackageModel.findByIdAndUpdate(
        id,
        { $set: { ...rest, slugKeys: packageSlugKeys(input.texts) } },
        { new: true, runValidators: true },
      )
        .maxTimeMS(5000)
        .lean<Lean>();
      return doc ? toPackage(doc) : null;
    } catch (error) {
      return asConflict(error);
    }
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await PackageModel.deleteOne({ _id: id })).deletedCount === 1;
  }
}
