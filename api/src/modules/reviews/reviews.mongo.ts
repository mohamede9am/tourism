import { Schema, isValidObjectId, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  AlreadyReviewed,
  REVIEW_SOURCES,
  REVIEW_STATUSES,
  type Review,
  type ReviewDraft,
  type ReviewFilter,
  type ReviewPatch,
  type ReviewsRepository,
} from './reviews.types';

interface ReviewDoc extends ReviewDraft {
  reply: string;
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<ReviewDoc>(
  {
    tourRef: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, required: true },
    authorName: { type: String, required: true },
    language: { type: String, required: true },
    tripDate: String,
    source: { type: String, enum: REVIEW_SOURCES, required: true },
    sourceName: String,
    sourceUrl: String,
    bookingReference: String,
    status: { type: String, enum: REVIEW_STATUSES, required: true },
    reply: { type: String, default: '' },
  },
  { timestamps: true },
);
// One booking, one review: a second one for the same booking is refused by the index itself.
schema.index({ bookingReference: 1 }, { name: 'one_per_booking', unique: true, sparse: true });
schema.index({ createdAt: -1, _id: -1 }, { name: 'newest' });
schema.index({ status: 1, createdAt: -1, _id: -1 }, { name: 'by_status' });
schema.index({ tourRef: 1, status: 1, createdAt: -1, _id: -1 }, { name: 'by_tour' });

const ReviewModel = model<ReviewDoc>('Review', schema);

type Lean = ReviewDoc & { _id: unknown };
const OPTIONAL = ['tripDate', 'sourceName', 'sourceUrl', 'bookingReference'] as const;
const DUPLICATE_KEY = 11000;

const toReview = (doc: Lean): Review => ({
  id: String(doc._id),
  tourRef: doc.tourRef,
  rating: doc.rating,
  text: doc.text,
  authorName: doc.authorName,
  language: doc.language,
  source: doc.source,
  status: doc.status,
  reply: doc.reply,
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
  ...Object.fromEntries(OPTIONAL.filter((key) => doc[key] != null).map((key) => [key, doc[key]])),
});

export class MongoReviewsRepository implements ReviewsRepository {
  async create(draft: ReviewDraft): Promise<Review> {
    try {
      return toReview((await ReviewModel.create(draft)).toObject());
    } catch (error) {
      if ((error as { code?: number }).code === DUPLICATE_KEY) throw new AlreadyReviewed();
      throw error;
    }
  }

  async list(filter: ReviewFilter, { page, limit }: PageQuery): Promise<Page<Review>> {
    const where = {
      ...(filter.status ? { status: filter.status } : {}),
      ...(filter.tourRef ? { tourRef: filter.tourRef } : {}),
    };
    const [docs, total] = await Promise.all([
      ReviewModel.find(where)
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      ReviewModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toReview), page, limit, total };
  }

  async update(id: string, patch: ReviewPatch): Promise<Review | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await ReviewModel.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true })
      .maxTimeMS(5000)
      .lean<Lean>();
    return doc ? toReview(doc) : null;
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await ReviewModel.deleteOne({ _id: id })).deletedCount === 1;
  }

  async published(limit: number): Promise<Review[]> {
    const docs = await ReviewModel.find({ status: 'published' })
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit)
      .maxTimeMS(5000)
      .lean<Lean[]>();
    return docs.map(toReview);
  }
}
