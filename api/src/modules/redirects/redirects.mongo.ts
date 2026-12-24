import { Schema, isValidObjectId, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  REDIRECT_REASONS,
  type Redirect,
  type RedirectInput,
  type RedirectReason,
  type RedirectsRepository,
} from './redirects.types';

interface RedirectDoc extends RedirectInput {
  reason: RedirectReason;
  createdAt: Date;
}

const schema = new Schema<RedirectDoc>({
  from: { type: String, required: true },
  to: { type: String, required: true },
  reason: { type: String, enum: REDIRECT_REASONS, required: true },
  createdAt: { type: Date, required: true },
});
schema.index({ from: 1 }, { name: 'from_unique', unique: true });
schema.index({ to: 1 }, { name: 'by_target' });
schema.index({ createdAt: -1, _id: -1 }, { name: 'newest' });

const RedirectModel = model<RedirectDoc>('Redirect', schema);
type Lean = RedirectDoc & { _id: unknown };

const toRedirect = (doc: Lean): Redirect => ({
  id: String(doc._id),
  from: doc.from,
  to: doc.to,
  reason: doc.reason,
  createdAt: doc.createdAt.toISOString(),
});
const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class MongoRedirectsRepository implements RedirectsRepository {
  async list(search: string | undefined, { page, limit }: PageQuery): Promise<Page<Redirect>> {
    const pattern = search ? { $regex: escapeRegex(search) } : null;
    const where = pattern ? { $or: [{ from: pattern }, { to: pattern }] } : {};
    const [docs, total] = await Promise.all([
      RedirectModel.find(where)
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      RedirectModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toRedirect), page, limit, total };
  }

  async all(): Promise<readonly Redirect[]> {
    return (await RedirectModel.find().limit(20_000).maxTimeMS(10_000).lean<Lean[]>()).map(toRedirect);
  }

  async findByFrom(from: string): Promise<Redirect | null> {
    const doc = await RedirectModel.findOne({ from }).maxTimeMS(5000).lean<Lean>();
    return doc ? toRedirect(doc) : null;
  }

  async put(input: RedirectInput, reason: RedirectReason): Promise<Redirect> {
    const doc = await RedirectModel.findOneAndUpdate(
      { from: input.from },
      { $set: { ...input, reason, createdAt: new Date() } },
      { upsert: true, new: true, runValidators: true },
    )
      .maxTimeMS(5000)
      .lean<Lean>();
    if (!doc) throw new Error('The redirect was not saved');
    return toRedirect(doc);
  }

  async repoint(from: string, to: string): Promise<void> {
    await RedirectModel.deleteMany({ to: from, from: to });
    await RedirectModel.updateMany({ to: from }, { $set: { to } });
  }

  async removeByFrom(from: string): Promise<void> {
    await RedirectModel.deleteOne({ from });
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await RedirectModel.deleteOne({ _id: id })).deletedCount === 1;
  }
}
