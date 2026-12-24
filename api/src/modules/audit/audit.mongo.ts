import { Schema, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import { ACTIONS, type AuditEntry, type AuditFilter, type AuditStore, type NewAuditEntry } from './audit.types';

type AuditDoc = Omit<AuditEntry, 'id' | 'at' | 'fields'> & { at: Date; fields: string[] };

const KEEP_DAYS = 365;

const schema = new Schema<AuditDoc>({
  at: { type: Date, required: true },
  actorId: { type: String, required: true },
  actorName: { type: String, required: true },
  area: { type: String, required: true },
  action: { type: String, enum: ACTIONS, required: true },
  target: { type: String, default: '' },
  fields: { type: [String], default: [] },
});
schema.index({ at: -1, _id: -1 }, { name: 'newest' });
schema.index({ at: 1 }, { name: 'expire_old', expireAfterSeconds: KEEP_DAYS * 24 * 60 * 60 });
schema.index({ actorId: 1, at: -1, _id: -1 }, { name: 'by_actor' });
schema.index({ area: 1, at: -1, _id: -1 }, { name: 'by_area' });

const AuditModel = model<AuditDoc>('AuditEntry', schema);

export class MongoAuditStore implements AuditStore {
  async add(entry: NewAuditEntry): Promise<void> {
    await AuditModel.create(entry);
  }

  async list({ actorId, area }: AuditFilter, { page, limit }: PageQuery): Promise<Page<AuditEntry>> {
    const where = { ...(actorId ? { actorId } : {}), ...(area ? { area } : {}) };
    const [docs, total] = await Promise.all([
      AuditModel.find(where)
        .sort({ at: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<(AuditDoc & { _id: unknown })[]>(),
      AuditModel.countDocuments(where).maxTimeMS(5000),
    ]);
    const items = docs.map(({ _id, at, ...entry }) => ({
      id: String(_id),
      at: at.toISOString(),
      actorId: entry.actorId,
      actorName: entry.actorName,
      area: entry.area,
      action: entry.action,
      target: entry.target,
      fields: entry.fields,
    }));
    return { items, page, limit, total };
  }
}
