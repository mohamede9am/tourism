import { Schema, model } from 'mongoose';
import type { ScheduleInput, SchedulesRepository, TourSchedule } from './availability.types';

interface ScheduleDoc extends ScheduleInput {
  tourRef: string;
  updatedAt: Date;
}

const schema = new Schema<ScheduleDoc>(
  {
    tourRef: { type: String, required: true },
    enabled: { type: Boolean, default: false },
    weekdays: { type: [Number], default: [] },
    partiesPerDay: { type: Number, required: true, min: 1 },
    maxPartySize: { type: Number, required: true, min: 1 },
    cutoffHours: { type: Number, required: true, min: 0 },
    horizonDays: { type: Number, required: true, min: 7 },
    startTime: { type: String, required: true },
    priceTiers: {
      type: [{ _id: false, upTo: { type: Number, required: true }, perPersonMinor: { type: Number, required: true } }],
      default: [],
    },
    childPercent: { type: Number, required: true, min: 0, max: 100 },
    dayTags: {
      type: [
        { _id: false, weekdays: [Number], en: { type: String, required: true }, ar: { type: String, default: '' } },
      ],
      default: [],
    },
    exceptions: {
      type: [
        {
          _id: false,
          date: { type: String, required: true },
          closed: { type: Boolean, default: false },
          parties: Number,
          pricePercent: Number,
        },
      ],
      default: [],
    },
    extras: {
      type: [
        {
          _id: false,
          id: { type: String, required: true },
          en: { type: String, required: true },
          ar: { type: String, default: '' },
          priceMinor: { type: Number, required: true },
          per: { type: String, enum: ['person', 'party'], required: true },
        },
      ],
      default: [],
    },
    levels: {
      type: [
        {
          _id: false,
          id: { type: String, required: true },
          en: { type: String, required: true },
          ar: { type: String, default: '' },
          includesEn: { type: [String], default: [] },
          includesAr: { type: [String], default: [] },
          addPerPersonMinor: { type: Number, required: true, min: 0 },
          suggested: { type: Boolean, default: false },
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
);
// One schedule per tour: saving twice changes it, it never makes a second one.
schema.index({ tourRef: 1 }, { name: 'tour_unique', unique: true });

const ScheduleModel = model<ScheduleDoc>('TourSchedule', schema);

const toSchedule = (doc: ScheduleDoc): TourSchedule => ({
  tourRef: doc.tourRef,
  enabled: doc.enabled,
  weekdays: [...doc.weekdays],
  partiesPerDay: doc.partiesPerDay,
  maxPartySize: doc.maxPartySize,
  cutoffHours: doc.cutoffHours,
  horizonDays: doc.horizonDays,
  startTime: doc.startTime,
  priceTiers: doc.priceTiers.map((item) => ({ upTo: item.upTo, perPersonMinor: item.perPersonMinor })),
  childPercent: doc.childPercent,
  dayTags: doc.dayTags.map((item) => ({ weekdays: [...item.weekdays], en: item.en, ar: item.ar })),
  exceptions: doc.exceptions.map((item) => ({
    date: item.date,
    closed: item.closed,
    ...(item.parties == null ? {} : { parties: item.parties }),
    ...(item.pricePercent == null ? {} : { pricePercent: item.pricePercent }),
  })),
  extras: (doc.extras ?? []).map(({ id, en, ar, priceMinor, per }) => ({ id, en, ar, priceMinor, per })),
  levels: (doc.levels ?? []).map((item) => ({
    id: item.id,
    en: item.en,
    ar: item.ar,
    includesEn: [...item.includesEn],
    includesAr: [...item.includesAr],
    addPerPersonMinor: item.addPerPersonMinor,
    suggested: item.suggested,
  })),
  updatedAt: doc.updatedAt.toISOString(),
});

export class MongoSchedulesRepository implements SchedulesRepository {
  async get(tourRef: string): Promise<TourSchedule | null> {
    const doc = await ScheduleModel.findOne({ tourRef }).maxTimeMS(5000).lean<ScheduleDoc>();
    return doc ? toSchedule(doc) : null;
  }

  async save(tourRef: string, input: ScheduleInput): Promise<TourSchedule> {
    const doc = await ScheduleModel.findOneAndUpdate(
      { tourRef },
      { $set: { ...input, tourRef } },
      { upsert: true, new: true, runValidators: true },
    )
      .maxTimeMS(5000)
      .lean<ScheduleDoc>();
    if (!doc) throw new Error('The schedule was not saved');
    return toSchedule(doc);
  }

  async list(): Promise<TourSchedule[]> {
    const docs = await ScheduleModel.find({}).sort({ tourRef: 1 }).limit(500).maxTimeMS(5000).lean<ScheduleDoc[]>();
    return docs.map(toSchedule);
  }
}
