import { Schema, model } from 'mongoose';
import type { Page, PageQuery } from '../../infra/pagination';
import {
  questionKey,
  type QuestionFilter,
  type QuestionInput,
  type QuestionsRepository,
  type VisitorQuestion,
} from './questions.types';

interface QuestionDoc {
  key: string;
  section: string;
  question: string;
  answered: boolean;
  mode: 'model' | 'search';
  topPath?: string;
  count: number;
  firstAskedAt: Date;
  lastAskedAt: Date;
}

const KEEP_DAYS = 180;

const schema = new Schema<QuestionDoc>({
  key: { type: String, required: true },
  section: { type: String, required: true },
  question: { type: String, required: true },
  answered: { type: Boolean, required: true },
  mode: { type: String, enum: ['model', 'search'], required: true },
  topPath: String,
  count: { type: Number, required: true, default: 0 },
  firstAskedAt: { type: Date, required: true },
  lastAskedAt: { type: Date, required: true },
});
schema.index({ key: 1 }, { name: 'key_unique', unique: true });
schema.index({ answered: 1, count: -1, lastAskedAt: -1, _id: -1 }, { name: 'by_demand' });
// A question nobody has asked for half a year is dropped by the database itself.
schema.index({ lastAskedAt: 1 }, { name: 'expire_old', expireAfterSeconds: KEEP_DAYS * 24 * 60 * 60 });

const QuestionModel = model<QuestionDoc>('VisitorQuestion', schema);

type Stored = QuestionDoc & { _id: unknown };

const toQuestion = (doc: Stored): VisitorQuestion => ({
  id: doc.key,
  section: doc.section,
  question: doc.question,
  answered: doc.answered,
  mode: doc.mode,
  topPath: doc.topPath,
  count: doc.count,
  firstAskedAt: doc.firstAskedAt.toISOString(),
  lastAskedAt: doc.lastAskedAt.toISOString(),
});

export class MongoQuestionsRepository implements QuestionsRepository {
  async record(input: QuestionInput, at: Date): Promise<void> {
    const key = questionKey(input.section, input.question);
    await QuestionModel.updateOne(
      { key },
      {
        $set: { ...input, lastAskedAt: at },
        $setOnInsert: { firstAskedAt: at },
        $inc: { count: 1 },
        ...(input.topPath ? {} : { $unset: { topPath: '' } }),
      },
      { upsert: true },
    ).maxTimeMS(5000);
  }

  async list(filter: QuestionFilter, page: PageQuery): Promise<Page<VisitorQuestion>> {
    const where = {
      ...(filter.answered === undefined ? {} : { answered: filter.answered }),
      ...(filter.section ? { section: filter.section } : {}),
    };
    const [docs, total] = await Promise.all([
      QuestionModel.find(where)
        .sort({ count: -1, lastAskedAt: -1, _id: -1 })
        .skip((page.page - 1) * page.limit)
        .limit(page.limit)
        .maxTimeMS(5000)
        .lean<Stored[]>(),
      QuestionModel.countDocuments(where).maxTimeMS(5000),
    ]);
    return { items: docs.map(toQuestion), total, page: page.page, limit: page.limit };
  }

  async remove(id: string): Promise<boolean> {
    const result = await QuestionModel.deleteOne({ key: id }).maxTimeMS(5000);
    return result.deletedCount === 1;
  }
}
