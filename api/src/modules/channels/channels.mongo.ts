import { Schema, model } from 'mongoose';
import { CHANNELS, type Channel } from '../integrations';
import type { CallCount, ChannelCall, ChannelsStore, NewChannelCall, SentDays } from './channels.types';

type CallDoc = Omit<NewChannelCall, 'at'> & { at: Date };
interface SentDoc {
  channel: Channel;
  product: string;
  days: Record<string, number>;
}
interface ClosedDoc {
  listingId: string;
  date: string;
  /** The day itself, so the mark is forgotten once it has passed. */
  until: Date;
}

const KEEP_DAYS = 60;
const MAX_MS = 5000;
const DAY_SECONDS = 24 * 60 * 60;

const callSchema = new Schema<CallDoc>({
  at: { type: Date, required: true },
  channel: { type: String, enum: CHANNELS, required: true },
  direction: { type: String, enum: ['in', 'out'], required: true },
  call: { type: String, required: true },
  ok: { type: Boolean, required: true },
  code: String,
  product: String,
  reference: String,
  ms: { type: Number, required: true },
});
callSchema.index({ at: -1, _id: -1 }, { name: 'newest' });
callSchema.index({ at: 1 }, { name: 'expire_old', expireAfterSeconds: KEEP_DAYS * DAY_SECONDS });

const sentSchema = new Schema<SentDoc>(
  {
    channel: { type: String, enum: CHANNELS, required: true },
    product: { type: String, required: true },
    days: { type: Schema.Types.Mixed, default: {} },
  },
  { minimize: false },
);
sentSchema.index({ channel: 1, product: 1 }, { name: 'product_unique', unique: true });

const closedSchema = new Schema<ClosedDoc>({
  listingId: { type: String, required: true },
  date: { type: String, required: true },
  until: { type: Date, required: true },
});
closedSchema.index({ listingId: 1, date: 1 }, { name: 'day_unique', unique: true });
closedSchema.index({ until: 1 }, { name: 'expire_old', expireAfterSeconds: 2 * DAY_SECONDS });

const CallModel = model<CallDoc>('ChannelCall', callSchema);
const SentModel = model<SentDoc>('ChannelSent', sentSchema);
const ClosedModel = model<ClosedDoc>('ChannelClosedDay', closedSchema);

const toCall = ({ _id, at, ...doc }: CallDoc & { _id: unknown }): ChannelCall => ({
  id: String(_id),
  at: at.toISOString(),
  channel: doc.channel,
  direction: doc.direction,
  call: doc.call,
  ok: doc.ok,
  ms: doc.ms,
  ...(doc.code ? { code: doc.code } : {}),
  ...(doc.product ? { product: doc.product } : {}),
  ...(doc.reference ? { reference: doc.reference } : {}),
});

export class MongoChannelsStore implements ChannelsStore {
  async log(entry: NewChannelCall): Promise<void> {
    await CallModel.create(entry);
  }

  async recent(limit: number): Promise<ChannelCall[]> {
    const docs = await CallModel.find()
      .sort({ at: -1, _id: -1 })
      .limit(limit)
      .maxTimeMS(MAX_MS)
      .lean<(CallDoc & { _id: unknown })[]>();
    return docs.map(toCall);
  }

  async counts(since: Date): Promise<CallCount[]> {
    const rows = await CallModel.aggregate<{ _id: Channel; ok: number; failed: number; lastAt: Date }>([
      { $match: { at: { $gte: since } } },
      {
        $group: {
          _id: '$channel',
          ok: { $sum: { $cond: ['$ok', 1, 0] } },
          failed: { $sum: { $cond: ['$ok', 0, 1] } },
          lastAt: { $max: '$at' },
        },
      },
    ]).option({ maxTimeMS: MAX_MS });
    return rows.map(({ _id, ok, failed, lastAt }) => ({ channel: _id, ok, failed, lastAt: lastAt.toISOString() }));
  }

  async sent(channel: Channel, product: string): Promise<SentDays> {
    return (await SentModel.findOne({ channel, product }).maxTimeMS(MAX_MS).lean<SentDoc>())?.days ?? {};
  }

  async saveSent(key: { channel: Channel; product: string }, days: SentDays): Promise<void> {
    await SentModel.updateOne(key, { $set: { days } }, { upsert: true }).maxTimeMS(MAX_MS);
  }

  async closedByHand(): Promise<ReadonlySet<string>> {
    const docs = await ClosedModel.find().limit(5000).maxTimeMS(MAX_MS).lean<ClosedDoc[]>();
    return new Set(docs.map(({ listingId, date }) => `${listingId}|${date}`));
  }

  async markClosed(listingId: string, date: string): Promise<void> {
    const until = new Date(`${date}T00:00:00Z`);
    await ClosedModel.updateOne({ listingId, date }, { $set: { until } }, { upsert: true }).maxTimeMS(MAX_MS);
  }

  async unmarkClosed(listingId: string, date: string): Promise<void> {
    await ClosedModel.deleteOne({ listingId, date }).maxTimeMS(MAX_MS);
  }
}
