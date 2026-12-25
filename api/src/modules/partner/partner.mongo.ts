import { Schema, isValidObjectId, model, type Types } from 'mongoose';
import type { PartnerRate, PartnerRepository, Payout, PayoutInput, RateInput, TripCost } from './partner.types';

type Kept<T> = T & { _id: Types.ObjectId };
type PayoutDoc = PayoutInput & { voidedAt?: Date };

const MAX_ROWS = 1000;
const MAX_MS = 5000;

const rateSchema = new Schema<RateInput>({
  itemRef: { type: String, required: true },
  itemTitle: { type: String, required: true },
  startsOn: { type: String, required: true },
  tiers: { type: [{ _id: false, upTo: Number, perPersonMinor: Number }], required: true },
  childPercent: { type: Number, required: true },
  addOns: { type: [{ _id: false, kind: String, id: String, netMinor: Number, per: String }], default: [] },
});
rateSchema.index({ itemRef: 1, startsOn: -1 }, { name: 'item_day_unique', unique: true });

const costSchema = new Schema<TripCost>({
  bookingId: { type: String, required: true },
  netMinor: { type: Number, required: true, min: 0 },
  note: { type: String, default: '' },
});
costSchema.index({ bookingId: 1 }, { name: 'booking_unique', unique: true });

const payoutSchema = new Schema<PayoutDoc>({
  forMonth: { type: String, required: true },
  paidOn: { type: String, required: true },
  amountMinor: { type: Number, required: true, min: 1 },
  note: { type: String, default: '' },
  voidedAt: Date,
});
payoutSchema.index({ forMonth: 1, paidOn: 1 }, { name: 'month_day' });

const RateModel = model<RateInput>('PartnerRate', rateSchema);
const CostModel = model<TripCost>('PartnerCost', costSchema);
const PayoutModel = model<PayoutDoc>('PartnerPayout', payoutSchema);

const toRate = ({ _id, itemRef, itemTitle, startsOn, tiers, childPercent, addOns }: Kept<RateInput>): PartnerRate => ({
  id: String(_id),
  itemRef,
  itemTitle,
  startsOn,
  tiers: tiers.map(({ upTo, perPersonMinor }) => ({ upTo, perPersonMinor })),
  childPercent,
  addOns: (addOns ?? []).map(({ kind, id, netMinor, per }) => ({ kind, id, netMinor, per })),
});

const toPayout = ({ _id, forMonth, paidOn, amountMinor, note, voidedAt }: Kept<PayoutDoc>): Payout => ({
  id: String(_id),
  forMonth,
  paidOn,
  amountMinor,
  note,
  ...(voidedAt ? { voidedAt: voidedAt.toISOString() } : {}),
});

export class MongoPartnerRepository implements PartnerRepository {
  async rates(): Promise<PartnerRate[]> {
    const docs = await RateModel.find().limit(MAX_ROWS).maxTimeMS(MAX_MS).lean<Kept<RateInput>[]>();
    return docs
      .map(toRate)
      .sort((a, b) => a.itemTitle.localeCompare(b.itemTitle) || b.startsOn.localeCompare(a.startsOn));
  }

  async saveRate(input: RateInput): Promise<PartnerRate> {
    const { itemRef, startsOn } = input;
    const doc = await RateModel.findOneAndUpdate(
      { itemRef, startsOn },
      { $set: input },
      { new: true, upsert: true, runValidators: true },
    )
      .maxTimeMS(MAX_MS)
      .lean<Kept<RateInput>>();
    return toRate(doc as Kept<RateInput>);
  }

  async removeRate(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await RateModel.deleteOne({ _id: id }).maxTimeMS(MAX_MS)).deletedCount > 0;
  }

  async costs(bookingIds: readonly string[]): Promise<TripCost[]> {
    const docs = await CostModel.find({ bookingId: { $in: [...bookingIds] } })
      .maxTimeMS(MAX_MS)
      .lean<TripCost[]>();
    return docs.map(({ bookingId, netMinor, note }) => ({ bookingId, netMinor, note }));
  }

  async saveCost(cost: TripCost): Promise<void> {
    const { bookingId } = cost;
    await CostModel.updateOne({ bookingId }, { $set: cost }, { upsert: true, runValidators: true }).maxTimeMS(MAX_MS);
  }

  async removeCost(bookingId: string): Promise<void> {
    await CostModel.deleteOne({ bookingId }).maxTimeMS(MAX_MS);
  }

  async payouts(forMonth: string): Promise<Payout[]> {
    const docs = await PayoutModel.find({ forMonth })
      .sort({ paidOn: 1 })
      .limit(MAX_ROWS)
      .maxTimeMS(MAX_MS)
      .lean<Kept<PayoutDoc>[]>();
    return docs.map(toPayout);
  }

  async addPayout(input: PayoutInput): Promise<Payout> {
    return toPayout((await PayoutModel.create(input)).toObject());
  }

  async voidPayout(id: string, at: Date): Promise<Payout | null> {
    if (!isValidObjectId(id)) return null;
    await PayoutModel.updateOne({ _id: id, voidedAt: { $exists: false } }, { $set: { voidedAt: at } }).maxTimeMS(
      MAX_MS,
    );
    const doc = await PayoutModel.findById(id).maxTimeMS(MAX_MS).lean<Kept<PayoutDoc>>();
    return doc ? toPayout(doc) : null;
  }
}
