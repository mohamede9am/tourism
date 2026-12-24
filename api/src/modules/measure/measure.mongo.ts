import { Schema, model } from 'mongoose';
import {
  EVENTS,
  toPages,
  type EventInput,
  type EventName,
  type MeasureQuery,
  type MeasureStore,
  type PageCounts,
} from './measure.types';

interface CountDoc {
  day: string;
  event: EventName;
  path: string;
  count: number;
  expiresAt: Date;
}

/** A little over a year, so a month can be compared with the same month before. */
const KEEP_DAYS = 400;
const DAY_MS = 24 * 60 * 60 * 1000;
/** More lines than the site has pages, so one report never grows without end. */
const MAX_ROWS = 5000;

const schema = new Schema<CountDoc>({
  day: { type: String, required: true },
  event: { type: String, enum: EVENTS, required: true },
  path: { type: String, required: true },
  count: { type: Number, required: true, default: 0 },
  expiresAt: { type: Date, required: true },
});
schema.index({ day: 1, event: 1, path: 1 }, { name: 'day_event_path_unique', unique: true });
schema.index({ expiresAt: 1 }, { name: 'expire_old', expireAfterSeconds: 0 });

const CountModel = model<CountDoc>('PageCount', schema);

export class MongoMeasureStore implements MeasureStore {
  async add({ event, path }: EventInput, day: string): Promise<void> {
    await CountModel.updateOne(
      { day, event, path },
      { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(Date.parse(day) + KEEP_DAYS * DAY_MS) } },
      { upsert: true },
    ).maxTimeMS(5000);
  }

  async byPage({ from, to }: MeasureQuery): Promise<PageCounts[]> {
    const rows = await CountModel.aggregate<{ _id: { path: string; event: EventName }; count: number }>([
      { $match: { day: { $gte: from, $lte: to } } },
      { $group: { _id: { path: '$path', event: '$event' }, count: { $sum: '$count' } } },
      { $sort: { count: -1 } },
      { $limit: MAX_ROWS },
    ]).option({ maxTimeMS: 5000 });
    return toPages(rows.map(({ _id, count }) => ({ ..._id, count })));
  }
}
