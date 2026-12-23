import { Schema, model } from 'mongoose';
import type { SeoDocuments, SeoKey, SeoStore } from './seo.types';

interface SeoDoc {
  key: SeoKey;
  value: unknown;
}

const schema = new Schema<SeoDoc>(
  { key: { type: String, required: true }, value: { type: Schema.Types.Mixed, required: true } },
  { timestamps: true, minimize: false },
);
schema.index({ key: 1 }, { name: 'key_unique', unique: true });
const SeoModel = model<SeoDoc>('SeoDocument', schema);

export class MongoSeoStore implements SeoStore {
  async read<K extends SeoKey>(key: K): Promise<SeoDocuments[K] | null> {
    const doc = await SeoModel.findOne({ key }).maxTimeMS(5000).lean<SeoDoc>();
    return doc ? (doc.value as SeoDocuments[K]) : null;
  }

  async write<K extends SeoKey>(key: K, value: SeoDocuments[K]): Promise<void> {
    await SeoModel.updateOne({ key }, { $set: { value } }, { upsert: true }).maxTimeMS(10_000);
  }

  async clear(key: SeoKey): Promise<void> {
    await SeoModel.deleteOne({ key });
  }
}
