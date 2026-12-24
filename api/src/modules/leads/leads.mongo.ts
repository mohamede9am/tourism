import { Schema, isValidObjectId, model, type FilterQuery } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  LEAD_KINDS,
  LEAD_STATUSES,
  emptyCounts,
  type Lead,
  type LeadFilter,
  type LeadInput,
  type LeadPatch,
  type LeadStatus,
  type LeadsRepository,
} from './leads.types';

interface LeadDoc extends LeadInput {
  status: LeadStatus;
  staffNote: string;
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<LeadDoc>(
  {
    code: { type: String, required: true },
    kind: { type: String, enum: LEAD_KINDS, required: true },
    section: { type: String, required: true },
    subject: { type: String },
    pageRef: { type: String, required: true },
    date: { type: String },
    days: { type: Number },
    adults: { type: Number, required: true },
    children: { type: Number, default: 0 },
    interests: { type: [String], default: [] },
    guideLanguage: { type: String },
    notes: { type: String, default: '' },
    status: { type: String, enum: LEAD_STATUSES, default: 'new' },
    staffNote: { type: String, default: '' },
  },
  { timestamps: true },
);
schema.index({ code: 1 }, { name: 'code_unique', unique: true });
// The dashboard list: one status, newest first.
schema.index({ createdAt: -1, _id: -1 }, { name: 'newest' });
schema.index({ status: 1, createdAt: -1, _id: -1 }, { name: 'by_status' });

const LeadModel = model<LeadDoc>('Lead', schema);

type Lean = LeadDoc & { _id: unknown };

const optional = (doc: Lean): Partial<LeadInput> => ({
  ...(doc.subject ? { subject: doc.subject } : {}),
  ...(doc.date ? { date: doc.date } : {}),
  ...(typeof doc.days === 'number' ? { days: doc.days } : {}),
  ...(doc.guideLanguage ? { guideLanguage: doc.guideLanguage } : {}),
});

const toLead = (doc: Lean): Lead => ({
  id: String(doc._id),
  code: doc.code,
  kind: doc.kind,
  section: doc.section,
  pageRef: doc.pageRef,
  adults: doc.adults,
  children: doc.children,
  interests: doc.interests,
  notes: doc.notes,
  ...optional(doc),
  status: doc.status,
  staffNote: doc.staffNote,
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
});

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const query = (filter: LeadFilter): FilterQuery<LeadDoc> => ({
  ...(filter.status ? { status: filter.status } : {}),
  ...(filter.search ? { code: { $regex: `^${escapeRegex(filter.search.toUpperCase())}` } } : {}),
});

export class MongoLeadsRepository implements LeadsRepository {
  async create(input: LeadInput): Promise<Lead> {
    // An upsert on the unique code: a repeated send finds the lead already stored instead of failing.
    const doc = await LeadModel.findOneAndUpdate(
      { code: input.code },
      { $setOnInsert: input },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
    )
      .maxTimeMS(5000)
      .lean<Lean>();
    return toLead(doc);
  }

  async list(filter: LeadFilter, { page, limit }: PageQuery): Promise<Page<Lead>> {
    const where = query(filter);
    const [docs, total] = await Promise.all([
      LeadModel.find(where)
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      LeadModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toLead), page, limit, total };
  }

  async update(id: string, patch: LeadPatch): Promise<Lead | null> {
    if (!isValidObjectId(id)) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const doc = await LeadModel.findByIdAndUpdate(id, { $set: defined }, { new: true, runValidators: true })
      .maxTimeMS(5000)
      .lean<Lean>();
    return doc ? toLead(doc) : null;
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await LeadModel.deleteOne({ _id: id })).deletedCount === 1;
  }

  async countByStatus(): Promise<Record<LeadStatus, number>> {
    const rows = await LeadModel.aggregate<{ _id: LeadStatus; count: number }>([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]).option({ maxTimeMS: 5000 });
    const counts = emptyCounts();
    for (const row of rows) counts[row._id] = row.count;
    return counts;
  }
}
