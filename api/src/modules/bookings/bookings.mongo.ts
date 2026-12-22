import { Schema, isValidObjectId, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  BOOKING_SOURCES,
  BOOKING_STATUSES,
  type Booking,
  type BookingFilter,
  type BookingInput,
  type BookingPatch,
  type BookingsRepository,
} from './bookings.types';

interface BookingDoc extends BookingInput {
  reference: string;
  /** `endDate` or, for a day tour, `date`: lets one index answer "which bookings touch this range". */
  lastDay: string;
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<BookingDoc>(
  {
    reference: { type: String, required: true },
    customerName: { type: String, required: true },
    customerPhone: String,
    customerEmail: String,
    itemKind: { type: String, enum: ['tour', 'package'], required: true },
    itemRef: { type: String, required: true },
    itemTitle: { type: String, required: true },
    date: { type: String, required: true },
    endDate: String,
    lastDay: { type: String, required: true },
    partySize: { type: Number, required: true, min: 1 },
    source: { type: String, enum: BOOKING_SOURCES, required: true },
    status: { type: String, enum: BOOKING_STATUSES, default: 'pending' },
    totalMinor: Number,
    externalReference: String,
    pickup: String,
    notes: { type: String, default: '' },
  },
  { timestamps: true },
);
schema.index({ reference: 1 }, { name: 'reference', unique: true });
schema.index({ date: 1, lastDay: 1 }, { name: 'calendar' });
schema.index({ status: 1, date: -1 }, { name: 'by_status' });
schema.index({ source: 1, date: -1 }, { name: 'by_source' });

const BookingModel = model<BookingDoc>('Booking', schema);

type Lean = BookingDoc & { _id: unknown };

const OPTIONAL = ['customerPhone', 'customerEmail', 'endDate', 'totalMinor', 'externalReference', 'pickup'] as const;

const toBooking = (doc: Lean): Booking => {
  const optional = Object.fromEntries(OPTIONAL.filter((key) => doc[key] != null).map((key) => [key, doc[key]]));
  return {
    id: String(doc._id),
    reference: doc.reference,
    customerName: doc.customerName,
    itemKind: doc.itemKind,
    itemRef: doc.itemRef,
    itemTitle: doc.itemTitle,
    date: doc.date,
    partySize: doc.partySize,
    source: doc.source,
    status: doc.status,
    notes: doc.notes,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
    ...optional,
  };
};

export class MongoBookingsRepository implements BookingsRepository {
  async create(input: BookingInput, reference: string): Promise<Booking> {
    const doc = await BookingModel.create({ ...input, reference, lastDay: input.endDate ?? input.date });
    return toBooking(doc.toObject());
  }

  async list(filter: BookingFilter, { page, limit }: PageQuery): Promise<Page<Booking>> {
    const where = {
      ...(filter.status ? { status: filter.status } : {}),
      ...(filter.source ? { source: filter.source } : {}),
    };
    const [docs, total] = await Promise.all([
      BookingModel.find(where)
        .sort({ date: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      BookingModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toBooking), page, limit, total };
  }

  async findById(id: string): Promise<Booking | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await BookingModel.findById(id).lean<Lean>();
    return doc ? toBooking(doc) : null;
  }

  async update(id: string, patch: BookingPatch): Promise<Booking | null> {
    if (!isValidObjectId(id)) return null;
    const current = await BookingModel.findById(id).lean<Lean>();
    if (!current) return null;
    const date = patch.date ?? current.date;
    const lastDay = patch.endDate ?? current.endDate ?? date;
    const doc = await BookingModel.findByIdAndUpdate(
      id,
      { $set: { ...patch, lastDay } },
      { new: true, runValidators: true },
    ).lean<Lean>();
    return doc ? toBooking(doc) : null;
  }

  async between(from: string, to: string): Promise<Booking[]> {
    const docs = await BookingModel.find({ date: { $lte: to }, lastDay: { $gte: from } })
      .sort({ date: 1 })
      .limit(2000)
      .maxTimeMS(5000)
      .lean<Lean[]>();
    return docs.map(toBooking);
  }
}
