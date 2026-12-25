import { Schema, isValidObjectId, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  BOOKING_SOURCES,
  BOOKING_STATUSES,
  PAYMENT_STATES,
  type Booking,
  type BookingChange,
  type BookingFilter,
  type BookingInput,
  type BookingOrigin,
  type BookingPatch,
  type BookingSource,
  type BookingsRepository,
  type ChannelDetails,
  type CodeResult,
  type OnlineDetails,
} from './bookings.types';
import { inTurn } from './turns.mongo';

interface BookingDoc extends BookingInput {
  online?: OnlineDetails;
  channel?: ChannelDetails;
  reference: string;
  /** `endDate` or, for a day tour, `date`: lets one index answer "which bookings touch this range". */
  lastDay: string;
  createdAt: Date;
  updatedAt: Date;
}

const LEVEL = { type: { _id: false, id: String, en: String, ar: String }, required: false } as const;

const channelSchema = new Schema<ChannelDetails>(
  {
    adults: { type: Number, required: true, min: 0 },
    children: { type: Number, required: true, min: 0 },
    level: LEVEL,
    guideLanguage: String,
    holdExpiresAt: String,
    commissionPercent: Number,
  },
  { _id: false },
);

const schema = new Schema<BookingDoc>(
  {
    reference: { type: String, required: true },
    customerName: { type: String, required: true },
    customerPhone: String,
    customerEmail: String,
    whatsapp: Boolean,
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
    online: {
      type: new Schema<OnlineDetails>(
        {
          section: { type: String, required: true },
          adults: { type: Number, required: true, min: 1 },
          children: { type: Number, required: true, min: 0 },
          guideLanguage: String,
          extras: {
            type: [{ _id: false, id: String, en: String, ar: String, totalMinor: Number }],
            default: undefined,
          },
          level: LEVEL,
          code: String,
          discountMinor: Number,
          holdExpiresAt: { type: String, required: true },
          accessToken: { type: String, required: true },
          paymentStatus: { type: String, enum: PAYMENT_STATES, required: true },
          paidAt: String,
        },
        { _id: false },
      ),
      required: false,
    },
    channel: { type: channelSchema, required: false },
  },
  { timestamps: true },
);
schema.index({ reference: 1 }, { name: 'reference', unique: true });
schema.index({ date: 1, lastDay: 1 }, { name: 'calendar' });
schema.index({ itemRef: 1, date: 1, lastDay: 1 }, { name: 'by_item_day' });
schema.index({ date: -1, _id: -1 }, { name: 'newest' });
schema.index({ createdAt: -1, _id: -1 }, { name: 'newest_made' });
schema.index({ updatedAt: -1, _id: -1 }, { name: 'newest_changed' });
schema.index({ 'online.code': 1, 'online.paymentStatus': 1 }, { name: 'by_code', sparse: true });
schema.index({ status: 1, date: -1, _id: -1 }, { name: 'by_status' });
schema.index({ source: 1, date: -1, _id: -1 }, { name: 'by_source' });
schema.index({ source: 1, externalReference: 1, _id: -1 }, { name: 'by_platform_number', sparse: true });

const BookingModel = model<BookingDoc>('Booking', schema);

type Lean = BookingDoc & { _id: unknown };

const OPTIONAL = [
  'customerPhone',
  'customerEmail',
  'whatsapp',
  'endDate',
  'totalMinor',
  'externalReference',
  'pickup',
] as const;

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
    ...(doc.online ? { online: { ...doc.online } } : {}),
    ...(doc.channel ? { channel: { ...doc.channel } } : {}),
  };
};

/** `{ paymentStatus: 'paid' }` as `{ 'online.paymentStatus': 'paid' }`, so one field changes and the rest stay. */
const pathsUnder = (part: 'online' | 'channel', values: object = {}): Record<string, unknown> =>
  Object.fromEntries(Object.entries(values).map(([key, value]) => [`${part}.${key}`, value]));

export class MongoBookingsRepository implements BookingsRepository {
  readonly inTurn = inTurn;

  async holdingCode(code: string, now: Date): Promise<number> {
    const holding = [{ 'online.paymentStatus': 'paid' }, { 'online.holdExpiresAt': { $gt: now.toISOString() } }];
    return BookingModel.countDocuments({
      'online.code': code,
      status: { $ne: 'cancelled' },
      $or: [...holding, { status: { $in: ['confirmed', 'completed'] } }],
    }).maxTimeMS(5000);
  }

  async byCode(): Promise<ReadonlyMap<string, CodeResult>> {
    const rows = await BookingModel.aggregate<CodeResult & { _id: string }>([
      { $match: { 'online.code': { $exists: true }, 'online.paymentStatus': 'paid' } },
      {
        $group: {
          _id: '$online.code',
          bookings: { $sum: 1 },
          guests: { $sum: '$partySize' },
          totalMinor: { $sum: '$totalMinor' },
          discountMinor: { $sum: '$online.discountMinor' },
        },
      },
    ]).option({ maxTimeMS: 5000 });
    return new Map(rows.map(({ _id, ...result }) => [_id, result]));
  }

  async startedOnline(since: Date): Promise<Booking[]> {
    const docs = await BookingModel.find({ createdAt: { $gte: since }, online: { $exists: true } })
      .sort({ createdAt: -1, _id: -1 })
      .limit(1000)
      .maxTimeMS(5000)
      .lean<Lean[]>();
    return docs.map(toBooking);
  }

  async changedSince(since: Date): Promise<Booking[]> {
    const docs = await BookingModel.find({ updatedAt: { $gte: since } })
      .sort({ updatedAt: -1, _id: -1 })
      .limit(1000)
      .maxTimeMS(5000)
      .lean<Lean[]>();
    return docs.map(toBooking);
  }

  async create(input: BookingInput, reference: string, origin: BookingOrigin = {}): Promise<Booking> {
    const doc = await BookingModel.create({
      ...input,
      ...origin,
      reference,
      lastDay: input.endDate ?? input.date,
    });
    return toBooking(doc.toObject());
  }

  async list(filter: BookingFilter, { page, limit }: PageQuery): Promise<Page<Booking>> {
    const where = {
      ...(filter.status ? { status: filter.status } : {}),
      ...(filter.source ? { source: filter.source } : {}),
    };
    const [docs, total] = await Promise.all([
      BookingModel.find(where)
        .sort({ date: -1, _id: -1 })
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
      .sort({ date: 1, _id: 1 })
      .limit(2000)
      .maxTimeMS(5000)
      .lean<Lean[]>();
    return docs.map(toBooking);
  }

  async findByReference(reference: string): Promise<Booking | null> {
    const doc = await BookingModel.findOne({ reference }).maxTimeMS(5000).lean<Lean>();
    return doc ? toBooking(doc) : null;
  }

  async findByExternal(source: BookingSource, externalReference: string): Promise<Booking | null> {
    const docs = await BookingModel.find({ source, externalReference })
      .sort({ _id: -1 })
      .limit(20)
      .maxTimeMS(5000)
      .lean<Lean[]>();
    const doc = docs.find((item) => item.status !== 'cancelled') ?? docs[0];
    return doc ? toBooking(doc) : null;
  }

  async forItem(itemRef: string, from: string, to: string): Promise<Booking[]> {
    const docs = await BookingModel.find({ itemRef, date: { $lte: to }, lastDay: { $gte: from } })
      .sort({ createdAt: 1, _id: 1 })
      .limit(2000)
      .maxTimeMS(5000)
      .lean<Lean[]>();
    return docs.map(toBooking);
  }

  async settle(id: string, change: BookingChange): Promise<Booking | null> {
    if (!isValidObjectId(id)) return null;
    const set = {
      ...(change.status ? { status: change.status } : {}),
      ...pathsUnder('online', change.online),
      ...pathsUnder('channel', change.channel),
    };
    const doc = await BookingModel.findByIdAndUpdate(id, { $set: set }, { new: true, runValidators: true })
      .maxTimeMS(5000)
      .lean<Lean>();
    return doc ? toBooking(doc) : null;
  }
}
