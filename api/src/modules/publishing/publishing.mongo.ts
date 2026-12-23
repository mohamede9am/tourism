import { Schema, model } from 'mongoose';
import type { PublishingStore } from './publishing.routes';

const KEY = 'site';
const schema = new Schema<{ key: string; at: string }>({
  key: { type: String, required: true },
  at: { type: String, required: true },
});
schema.index({ key: 1 }, { name: 'key_unique', unique: true });
const PublishingModel = model('Publishing', schema);

export class MongoPublishingStore implements PublishingStore {
  async lastPublishedAt(): Promise<string | null> {
    return (await PublishingModel.findOne({ key: KEY }).maxTimeMS(5000).lean<{ at: string }>())?.at ?? null;
  }

  async setPublishedAt(at: string): Promise<void> {
    await PublishingModel.updateOne({ key: KEY }, { $set: { at } }, { upsert: true });
  }
}
