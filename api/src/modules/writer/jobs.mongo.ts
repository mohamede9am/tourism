import { Schema, model } from 'mongoose';
import { newJob } from './jobs.memory';
import { JOB_STATUSES, type JobInput, type JobPatch, type JobsRepository, type WritingJob } from './jobs.types';

type JobDoc = Omit<WritingJob, 'id'>;

const mixed = { type: Schema.Types.Mixed };
const schema = new Schema<JobDoc>(
  {
    input: { ...mixed, required: true },
    title: { type: String, required: true },
    status: { type: String, enum: JOB_STATUSES, required: true },
    step: mixed,
    error: { type: String },
    articleId: { type: String },
    warnings: mixed,
    costMicros: { type: Number, default: 0 },
    createdAt: { type: String, required: true },
    finishedAt: { type: String },
  },
  { minimize: false },
);
schema.index({ createdAt: -1, _id: -1 }, { name: 'newest' });
schema.index({ status: 1 }, { name: 'by_status' });
const JobModel = model<JobDoc>('WritingJob', schema);

type Lean = JobDoc & { _id: unknown };
const toJob = ({ _id, ...doc }: Lean): WritingJob => ({
  ...doc,
  id: String(_id),
  step: doc.step ?? null,
  error: doc.error ?? null,
  articleId: doc.articleId ?? null,
  finishedAt: doc.finishedAt ?? null,
});

export class MongoJobsRepository implements JobsRepository {
  async create(input: JobInput, title: string): Promise<WritingJob> {
    return toJob((await JobModel.create(newJob(input, title))).toObject() as Lean);
  }

  async update(id: string, patch: JobPatch): Promise<void> {
    await JobModel.updateOne({ _id: id }, { $set: patch }).maxTimeMS(5000);
  }

  async recent(limit: number): Promise<readonly WritingJob[]> {
    return (await JobModel.find().sort({ createdAt: -1, _id: -1 }).limit(limit).maxTimeMS(5000).lean<Lean[]>()).map(
      toJob,
    );
  }

  async spentSince(from: string): Promise<number> {
    const [sum] = await JobModel.aggregate<{ total: number }>([
      { $match: { createdAt: { $gte: from } } },
      { $group: { _id: null, total: { $sum: '$costMicros' } } },
    ]);
    return sum?.total ?? 0;
  }

  async failUnfinished(error: string): Promise<void> {
    await JobModel.updateMany({ status: { $in: ['queued', 'running'] } }, { $set: { status: 'failed', error } });
  }
}
