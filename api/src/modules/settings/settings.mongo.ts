import { Schema, model } from 'mongoose';
import { COLOR_KEYS, type SettingsRepository, type SiteSettings, type StoredSettings } from './settings.types';

/** One document holds the settings. Its key is fixed, so saving twice can never make a second copy. */
const KEY = 'site';

interface SettingsDoc extends SiteSettings {
  key: string;
  updatedAt: Date;
}

const color = { type: String, required: true };
const schema = new Schema<SettingsDoc>(
  {
    key: { type: String, required: true },
    brandName: { type: String, required: true },
    brandNameAr: { type: String, required: true },
    colors: Object.fromEntries(COLOR_KEYS.map((name) => [name, color])),
    whatsappNumber: { type: String, default: '' },
    contactEmail: { type: String, default: '' },
    legalLine: { type: String, default: '' },
    legalLineAr: { type: String, default: '' },
  },
  { timestamps: true },
);
schema.index({ key: 1 }, { name: 'key_unique', unique: true });

const SettingsModel = model<SettingsDoc>('SiteSettings', schema);

const toStored = (doc: SettingsDoc): StoredSettings => ({
  brandName: doc.brandName,
  brandNameAr: doc.brandNameAr,
  colors: { ...doc.colors },
  whatsappNumber: doc.whatsappNumber,
  contactEmail: doc.contactEmail,
  legalLine: doc.legalLine,
  legalLineAr: doc.legalLineAr,
  updatedAt: doc.updatedAt.toISOString(),
});

export class MongoSettingsRepository implements SettingsRepository {
  async get(): Promise<StoredSettings | null> {
    const doc = await SettingsModel.findOne({ key: KEY }).lean<SettingsDoc>().maxTimeMS(5000);
    return doc ? toStored(doc) : null;
  }

  async save(settings: SiteSettings): Promise<StoredSettings> {
    const doc = await SettingsModel.findOneAndUpdate(
      { key: KEY },
      { $set: { ...settings, key: KEY } },
      { upsert: true, new: true, runValidators: true },
    )
      .lean<SettingsDoc>()
      .maxTimeMS(5000);
    if (!doc) throw new Error('Settings were not saved');
    return toStored(doc);
  }
}
