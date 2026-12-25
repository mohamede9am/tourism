import { Schema, isValidObjectId, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  CHANNELS,
  LISTING_STATUSES,
  type Channel,
  type Listing,
  type ListingFilter,
  type ListingInput,
  type ListingPatch,
  type ListingStatus,
  type ListingsRepository,
} from './integrations.types';

interface ListingDoc extends Omit<ListingInput, 'lastCheckedAt'> {
  lastCheckedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<ListingDoc>(
  {
    channel: { type: String, enum: CHANNELS, required: true },
    itemRef: { type: String, required: true },
    title: { type: String, required: true },
    externalId: String,
    url: String,
    status: { type: String, enum: LISTING_STATUSES, default: 'draft' },
    commissionPercent: Number,
    lastCheckedAt: Date,
    connected: { type: Boolean, default: false },
    notes: { type: String, default: '' },
  },
  { timestamps: true },
);
// One listing per tour per platform.
schema.index({ channel: 1, itemRef: 1 }, { name: 'one_per_channel', unique: true });
schema.index({ channel: 1, status: 1, updatedAt: -1, _id: -1 }, { name: 'by_channel_status' });

const ListingModel = model<ListingDoc>('Listing', schema);

type Lean = ListingDoc & { _id: unknown };

const toListing = (doc: Lean): Listing => ({
  id: String(doc._id),
  channel: doc.channel,
  itemRef: doc.itemRef,
  title: doc.title,
  status: doc.status,
  connected: doc.connected ?? false,
  notes: doc.notes,
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
  ...(doc.externalId ? { externalId: doc.externalId } : {}),
  ...(doc.url ? { url: doc.url } : {}),
  ...(doc.commissionPercent !== undefined ? { commissionPercent: doc.commissionPercent } : {}),
  ...(doc.lastCheckedAt ? { lastCheckedAt: doc.lastCheckedAt.toISOString() } : {}),
});

export class MongoListingsRepository implements ListingsRepository {
  async create(input: ListingInput): Promise<Listing> {
    const doc = await ListingModel.create(input);
    return toListing(doc.toObject());
  }

  async list(filter: ListingFilter, { page, limit }: PageQuery): Promise<Page<Listing>> {
    const where = {
      ...(filter.channel ? { channel: filter.channel } : {}),
      ...(filter.status ? { status: filter.status } : {}),
    };
    const [docs, total] = await Promise.all([
      ListingModel.find(where)
        .sort({ updatedAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      ListingModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toListing), page, limit, total };
  }

  async findById(id: string): Promise<Listing | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await ListingModel.findById(id).lean<Lean>();
    return doc ? toListing(doc) : null;
  }

  async update(id: string, patch: ListingPatch): Promise<Listing | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await ListingModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { new: true, runValidators: true },
    ).lean<Lean>();
    return doc ? toListing(doc) : null;
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await ListingModel.deleteOne({ _id: id })).deletedCount === 1;
  }

  async all(): Promise<Listing[]> {
    return (await ListingModel.find().limit(5000).maxTimeMS(5000).lean<Lean[]>()).map(toListing);
  }

  async statuses(): Promise<{ channel: Channel; status: ListingStatus }[]> {
    return ListingModel.find({}, { channel: 1, status: 1, _id: 0 })
      .limit(5000)
      .maxTimeMS(5000)
      .lean<{ channel: Channel; status: ListingStatus }[]>();
  }
}
