import { Schema, isValidObjectId, model, type FilterQuery } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  ARTICLE_KINDS,
  ARTICLE_STATUSES,
  ArticleConflict,
  articleSlugKeys,
  type Article,
  type ArticleFilter,
  type ArticleRecord,
  type ArticlesRepository,
} from './article.types';

interface ArticleDoc extends ArticleRecord {
  /** `section:slug` for every language the article is written in. */
  slugKeys: string[];
  /** Titles and keywords in one lower-case line, for the dashboard's search box. */
  searchText: string;
  createdAt: Date;
  updatedAt: Date;
}

const mixed = { type: Schema.Types.Mixed };
const schema = new Schema<ArticleDoc>(
  {
    ref: { type: String, required: true },
    kind: { type: String, enum: ARTICLE_KINDS, required: true },
    status: { type: String, enum: ARTICLE_STATUSES, default: 'draft' },
    topicIds: { type: [String], default: [] },
    attractionIds: { type: [String], default: [] },
    primaryTourId: { type: String, default: '' },
    author: { type: String },
    series: mixed,
    photos: { type: [String], default: [] },
    reviewAt: { type: String, default: '' },
    publishedAt: { type: String },
    contentUpdatedAt: { type: String, required: true },
    // Validated by zod before it gets here; stored as written.
    texts: { ...mixed, required: true },
    slugKeys: { type: [String], default: [] },
    searchText: { type: String, default: '' },
  },
  { timestamps: true, minimize: false },
);
schema.index({ ref: 1 }, { name: 'ref_unique', unique: true });
schema.index({ slugKeys: 1 }, { name: 'slug_unique_per_section', unique: true });
schema.index({ status: 1, kind: 1, updatedAt: -1, _id: -1 }, { name: 'by_status_and_kind' });

const ArticleModel = model<ArticleDoc>('Article', schema);
type Lean = ArticleDoc & { _id: unknown };

const toArticle = (doc: Lean): Article => ({
  id: String(doc._id),
  ref: doc.ref,
  kind: doc.kind,
  status: doc.status,
  topicIds: doc.topicIds,
  attractionIds: doc.attractionIds,
  primaryTourId: doc.primaryTourId,
  ...(doc.author ? { author: doc.author } : {}),
  ...(doc.series ? { series: doc.series } : {}),
  photos: doc.photos,
  reviewAt: doc.reviewAt,
  ...(doc.publishedAt ? { publishedAt: doc.publishedAt } : {}),
  contentUpdatedAt: doc.contentUpdatedAt,
  texts: doc.texts,
  createdAt: doc.createdAt.toISOString(),
  updatedAt: doc.updatedAt.toISOString(),
});

const toDoc = (record: ArticleRecord) => ({
  ...record,
  slugKeys: articleSlugKeys(record.texts),
  searchText: [record.ref, ...Object.values(record.texts).flatMap((text) => [text.title, text.focusKeyword])]
    .join(' ')
    .toLowerCase(),
});

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const query = (filter: ArticleFilter): FilterQuery<ArticleDoc> => ({
  ...(filter.status ? { status: filter.status } : {}),
  ...(filter.kind ? { kind: filter.kind } : {}),
  ...(filter.search ? { searchText: { $regex: escapeRegex(filter.search.toLowerCase()) } } : {}),
});

const DUPLICATE_KEY = 11000;
const asConflict = (error: unknown): never => {
  const mongo = error as { code?: number; keyPattern?: Record<string, unknown> };
  if (mongo.code !== DUPLICATE_KEY) throw error;
  throw new ArticleConflict(mongo.keyPattern && 'ref' in mongo.keyPattern ? 'ref' : 'slug');
};

export class MongoArticlesRepository implements ArticlesRepository {
  async create(record: ArticleRecord): Promise<Article> {
    try {
      return toArticle((await ArticleModel.create(toDoc(record))).toObject());
    } catch (error) {
      return asConflict(error);
    }
  }

  async list(filter: ArticleFilter, { page, limit }: PageQuery): Promise<Page<Article>> {
    const where = query(filter);
    const [docs, total] = await Promise.all([
      ArticleModel.find(where)
        .sort({ updatedAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .maxTimeMS(5000)
        .lean<Lean[]>(),
      ArticleModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toArticle), page, limit, total };
  }

  async live(): Promise<readonly Article[]> {
    const docs = await ArticleModel.find({ status: { $ne: 'archived' } })
      .limit(5000)
      .maxTimeMS(10_000)
      .lean<Lean[]>();
    return docs.map(toArticle);
  }

  async findById(id: string): Promise<Article | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await ArticleModel.findById(id).maxTimeMS(5000).lean<Lean>();
    return doc ? toArticle(doc) : null;
  }

  async findByRef(ref: string): Promise<Article | null> {
    const doc = await ArticleModel.findOne({ ref }).maxTimeMS(5000).lean<Lean>();
    return doc ? toArticle(doc) : null;
  }

  async update(id: string, record: ArticleRecord): Promise<Article | null> {
    if (!isValidObjectId(id)) return null;
    // A field the editor emptied (the author, the series) has to leave the document, not only stop being sent.
    const cleared = Object.fromEntries(
      (['author', 'series', 'publishedAt'] as const).flatMap((key) => (record[key] === undefined ? [[key, 1]] : [])),
    );
    try {
      const doc = await ArticleModel.findByIdAndUpdate(
        id,
        { $set: toDoc(record), ...(Object.keys(cleared).length > 0 ? { $unset: cleared } : {}) },
        { new: true, runValidators: true },
      )
        .maxTimeMS(5000)
        .lean<Lean>();
      return doc ? toArticle(doc) : null;
    } catch (error) {
      return asConflict(error);
    }
  }

  async remove(id: string): Promise<boolean> {
    if (!isValidObjectId(id)) return false;
    return (await ArticleModel.deleteOne({ _id: id })).deletedCount === 1;
  }
}
