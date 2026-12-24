import { Schema, model } from 'mongoose';
import { CodeTaken, type Coupon, type CouponChange, type CouponInput, type CouponsRepository } from './coupons.types';

type CouponDoc = CouponInput & { createdAt: Date };

const DUPLICATE_KEY = 11000;
const MAX_COUPONS = 500;

const schema = new Schema<CouponDoc>({
  code: { type: String, required: true },
  source: { type: String, required: true },
  kind: { type: String, enum: ['percent', 'amount'], required: true },
  value: { type: Number, required: true, min: 1 },
  endsOn: String,
  maxUses: Number,
  tourRefs: { type: [String], default: [] },
  active: { type: Boolean, required: true },
  createdAt: { type: Date, required: true },
});
schema.index({ code: 1 }, { name: 'code_unique', unique: true });

const CouponModel = model<CouponDoc>('Coupon', schema);

const toCoupon = (doc: CouponDoc): Coupon => ({
  code: doc.code,
  source: doc.source,
  kind: doc.kind,
  value: doc.value,
  ...(doc.endsOn ? { endsOn: doc.endsOn } : {}),
  ...(doc.maxUses ? { maxUses: doc.maxUses } : {}),
  tourRefs: [...doc.tourRefs],
  active: doc.active,
  createdAt: doc.createdAt.toISOString(),
});

export class MongoCouponsRepository implements CouponsRepository {
  async create(input: CouponInput): Promise<Coupon> {
    try {
      return toCoupon((await CouponModel.create({ ...input, createdAt: new Date() })).toObject());
    } catch (error) {
      if ((error as { code?: number }).code === DUPLICATE_KEY) throw new CodeTaken();
      throw error;
    }
  }

  async replace(code: string, change: CouponChange): Promise<Coupon | null> {
    const gone = (['endsOn', 'maxUses'] as const).filter((key) => change[key] === undefined);
    const doc = await CouponModel.findOneAndUpdate(
      { code },
      { $set: change, ...(gone.length > 0 ? { $unset: Object.fromEntries(gone.map((key) => [key, 1])) } : {}) },
      { new: true, runValidators: true },
    )
      .maxTimeMS(5000)
      .lean<CouponDoc>();
    return doc ? toCoupon(doc) : null;
  }

  async find(code: string): Promise<Coupon | null> {
    const doc = await CouponModel.findOne({ code }).maxTimeMS(5000).lean<CouponDoc>();
    return doc ? toCoupon(doc) : null;
  }

  async list(): Promise<Coupon[]> {
    const docs = await CouponModel.find()
      .sort({ createdAt: -1, _id: -1 })
      .limit(MAX_COUPONS)
      .maxTimeMS(5000)
      .lean<CouponDoc[]>();
    return docs.map(toCoupon);
  }
}
