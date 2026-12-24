import { randomUUID } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';
import { Schema, model } from 'mongoose';
import { HttpError } from '../../infra/http';

interface TurnDoc {
  _id: string;
  owner: string;
  until: Date;
}

/** Longer than the work can take, so a turn is only ever taken over from a process that died. */
const LEASE_MS = 20_000;
const PATIENCE_MS = 8_000;
const DUPLICATE_KEY = 11000;

const schema = new Schema<TurnDoc>({
  _id: { type: String, required: true },
  owner: { type: String, required: true },
  until: { type: Date, required: true },
});
schema.index({ until: 1 }, { name: 'expire_old', expireAfterSeconds: 60 });

const TurnModel = model<TurnDoc>('BookingTurn', schema);

/** Takes the turn if nobody holds it. The unique `_id` makes the database pick one of any number of askers. */
const take = async (key: string, owner: string): Promise<boolean> => {
  const now = Date.now();
  try {
    await TurnModel.updateOne(
      { _id: key, until: { $lt: new Date(now) } },
      { $set: { owner, until: new Date(now + LEASE_MS) } },
      { upsert: true },
    ).maxTimeMS(5000);
    return true;
  } catch (error) {
    if ((error as { code?: number }).code === DUPLICATE_KEY) return false;
    throw error;
  }
};

/** Runs work one at a time for a key, across every API process that shares the database. */
export const inTurn = async <T>(key: string, work: () => Promise<T>): Promise<T> => {
  const owner = randomUUID();
  const giveUpAt = Date.now() + PATIENCE_MS;
  while (!(await take(key, owner))) {
    if (Date.now() > giveUpAt) throw new HttpError(503, 'busy', 'Many people are booking this day. Try again shortly.');
    await wait(15 + Math.random() * 45);
  }
  try {
    return await work();
  } finally {
    await TurnModel.deleteOne({ _id: key, owner }).maxTimeMS(5000);
  }
};
