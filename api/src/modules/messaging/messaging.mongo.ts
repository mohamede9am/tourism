import { Schema, isValidObjectId, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  ALL_OFF,
  GONE,
  KINDS,
  MESSAGE_STATUSES,
  type Kind,
  type Message,
  type MessageChange,
  type MessageStatus,
  type MessagingRepository,
  type Switches,
} from './messaging.types';

interface MessageDoc {
  bookingId: string;
  bookingReference: string;
  kind: Kind;
  status: MessageStatus;
  attempts: number;
  nextTryAt: Date;
  error?: string;
  test?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DUPLICATE_KEY = 11000;
/** One document holds the switches. Its key is fixed, so saving twice can never make a second copy. */
const KEY = 'messaging';

const schema = new Schema<MessageDoc>(
  {
    bookingId: { type: String, required: true },
    bookingReference: { type: String, required: true },
    kind: { type: String, enum: KINDS, required: true },
    status: { type: String, enum: MESSAGE_STATUSES, required: true },
    attempts: { type: Number, required: true, min: 0 },
    nextTryAt: { type: Date, required: true },
    error: String,
    test: Boolean,
  },
  { timestamps: true },
);
// What makes a second message of one kind for one booking impossible, whichever server tries.
schema.index({ bookingId: 1, kind: 1 }, { name: 'once', unique: true });
schema.index({ status: 1, nextTryAt: 1, _id: 1 }, { name: 'due' });
schema.index({ createdAt: -1, _id: -1 }, { name: 'newest' });
const MessageModel = model<MessageDoc>('WhatsappMessage', schema);

interface SwitchesDoc {
  key: string;
  on: Record<Kind, string | null>;
}
const switchesSchema = new Schema<SwitchesDoc>({
  key: { type: String, required: true },
  on: Object.fromEntries(KINDS.map((kind) => [kind, { type: String, default: null }])),
});
switchesSchema.index({ key: 1 }, { name: 'key_unique', unique: true });
const SwitchesModel = model<SwitchesDoc>('MessagingSwitches', switchesSchema);

type Lean = MessageDoc & { _id: unknown };

const toMessage = (doc: Lean): Message => ({
  id: String(doc._id),
  bookingId: doc.bookingId,
  bookingReference: doc.bookingReference,
  kind: doc.kind,
  status: doc.status,
  attempts: doc.attempts,
  nextTryAt: doc.nextTryAt.toISOString(),
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
  ...(doc.error ? { error: doc.error } : {}),
  ...(doc.test ? { test: true } : {}),
});

const toSwitches = (doc: SwitchesDoc | null): Switches => (doc ? { ...ALL_OFF, ...doc.on } : ALL_OFF);

export class MongoMessagingRepository implements MessagingRepository {
  async switches(): Promise<Switches> {
    return toSwitches(await SwitchesModel.findOne({ key: KEY }).maxTimeMS(5000).lean<SwitchesDoc>());
  }

  async setSwitches(switches: Switches): Promise<Switches> {
    const doc = await SwitchesModel.findOneAndUpdate(
      { key: KEY },
      { $set: { on: switches } },
      { new: true, upsert: true, runValidators: true },
    )
      .maxTimeMS(5000)
      .lean<SwitchesDoc>();
    return toSwitches(doc);
  }

  async add(message: Pick<Message, 'bookingId' | 'bookingReference' | 'kind'>, now: Date): Promise<boolean> {
    try {
      await MessageModel.create({ ...message, status: 'waiting', attempts: 0, nextTryAt: now });
      return true;
    } catch (error) {
      if ((error as { code?: number }).code === DUPLICATE_KEY) return false;
      throw error;
    }
  }

  async told(bookingId: string, kind: Kind): Promise<boolean> {
    return Boolean(await MessageModel.exists({ bookingId, kind, status: { $in: GONE } }).maxTimeMS(5000));
  }

  async claim(now: Date, leaseMs: number): Promise<Message | null> {
    const doc = await MessageModel.findOneAndUpdate(
      { status: 'waiting', nextTryAt: { $lte: now } },
      { $set: { nextTryAt: new Date(now.getTime() + leaseMs) }, $inc: { attempts: 1 } },
      { new: true, sort: { nextTryAt: 1, _id: 1 } },
    )
      .maxTimeMS(5000)
      .lean<Lean>();
    return doc ? toMessage(doc) : null;
  }

  async change(id: string, from: readonly MessageStatus[], change: MessageChange): Promise<Message | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await MessageModel.findOneAndUpdate(
      { _id: id, status: { $in: from } },
      { $set: change, ...(change.error ? {} : { $unset: { error: 1 } }) },
      { new: true, runValidators: true },
    )
      .maxTimeMS(5000)
      .lean<Lean>();
    return doc ? toMessage(doc) : null;
  }

  async list({ page, limit }: PageQuery): Promise<Page<Message>> {
    const [docs, total] = await Promise.all([
      MessageModel.find()
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      MessageModel.countDocuments().maxTimeMS(5000),
    ]);
    return { items: docs.map(toMessage), page, limit, total };
  }
}
