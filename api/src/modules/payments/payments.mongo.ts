import { Schema, isValidObjectId, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  PAYMENT_PROVIDERS,
  PAYMENT_STATUSES,
  type Payment,
  type PaymentChange,
  type PaymentDraft,
  type PaymentStatus,
  type PaymentsRepository,
} from './payments.types';

interface PaymentDoc extends PaymentDraft {
  status: PaymentStatus;
  providerRef?: string;
  transactionId?: string;
  note?: string;
  paidAt?: string;
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<PaymentDoc>(
  {
    bookingId: { type: String, required: true },
    bookingReference: { type: String, required: true },
    provider: { type: String, enum: PAYMENT_PROVIDERS, required: true },
    amountMinor: { type: Number, required: true, min: 1 },
    chargeMinor: { type: Number, required: true, min: 1 },
    chargeCurrency: { type: String, enum: ['USD', 'EGP'], required: true },
    rateMicro: Number,
    status: { type: String, enum: PAYMENT_STATUSES, default: 'created' },
    providerRef: String,
    transactionId: String,
    note: String,
    paidAt: String,
  },
  { timestamps: true },
);
schema.index({ bookingId: 1, createdAt: -1, _id: -1 }, { name: 'by_booking' });
schema.index({ transactionId: 1 }, { name: 'by_transaction', sparse: true });
schema.index({ createdAt: -1, _id: -1 }, { name: 'newest' });

const PaymentModel = model<PaymentDoc>('Payment', schema);

type Lean = PaymentDoc & { _id: unknown };
const OPTIONAL = ['rateMicro', 'providerRef', 'transactionId', 'note', 'paidAt'] as const;

const toPayment = (doc: Lean): Payment => ({
  id: String(doc._id),
  bookingId: doc.bookingId,
  bookingReference: doc.bookingReference,
  provider: doc.provider,
  amountMinor: doc.amountMinor,
  chargeMinor: doc.chargeMinor,
  chargeCurrency: doc.chargeCurrency,
  status: doc.status,
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
  ...Object.fromEntries(OPTIONAL.filter((key) => doc[key] != null).map((key) => [key, doc[key]])),
});

export class MongoPaymentsRepository implements PaymentsRepository {
  async create(draft: PaymentDraft): Promise<Payment> {
    return toPayment((await PaymentModel.create(draft)).toObject());
  }

  async findById(id: string): Promise<Payment | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await PaymentModel.findById(id).maxTimeMS(5000).lean<Lean>();
    return doc ? toPayment(doc) : null;
  }

  async findByBooking(bookingId: string): Promise<Payment | null> {
    const doc = await PaymentModel.findOne({ bookingId }).sort({ createdAt: -1, _id: -1 }).maxTimeMS(5000).lean<Lean>();
    return doc ? toPayment(doc) : null;
  }

  async findByTransaction(transactionId: string): Promise<Payment | null> {
    const doc = await PaymentModel.findOne({ transactionId }).maxTimeMS(5000).lean<Lean>();
    return doc ? toPayment(doc) : null;
  }

  async move(id: string, from: readonly PaymentStatus[], change: PaymentChange): Promise<Payment | null> {
    if (!isValidObjectId(id)) return null;
    // One conditional write: of two webhooks racing for the same payment, only the first finds it in `from`.
    const doc = await PaymentModel.findOneAndUpdate(
      { _id: id, status: { $in: from } },
      { $set: change },
      { new: true, runValidators: true },
    )
      .maxTimeMS(5000)
      .lean<Lean>();
    return doc ? toPayment(doc) : null;
  }

  async list({ page, limit }: PageQuery): Promise<Page<Payment>> {
    const [docs, total] = await Promise.all([
      PaymentModel.find({})
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      PaymentModel.estimatedDocumentCount().maxTimeMS(5000),
    ]);
    return { items: docs.map(toPayment), page, limit, total };
  }
}
