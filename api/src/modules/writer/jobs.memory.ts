import { randomUUID } from 'node:crypto';
import type { JobInput, JobPatch, JobsRepository, WritingJob } from './jobs.types';

export const newJob = (input: JobInput, title: string): Omit<WritingJob, 'id'> => ({
  input,
  title,
  status: 'queued',
  step: null,
  error: null,
  articleId: null,
  warnings: [],
  costMicros: 0,
  createdAt: new Date().toISOString(),
  finishedAt: null,
});

export class MemoryJobsRepository implements JobsRepository {
  private readonly jobs = new Map<string, WritingJob>();

  async create(input: JobInput, title: string): Promise<WritingJob> {
    const job: WritingJob = { ...newJob(input, title), id: randomUUID() };
    this.jobs.set(job.id, job);
    return job;
  }

  async update(id: string, patch: JobPatch): Promise<void> {
    const job = this.jobs.get(id);
    if (job) this.jobs.set(id, { ...job, ...patch });
  }

  async recent(limit: number): Promise<readonly WritingJob[]> {
    return [...this.jobs.values()].reverse().slice(0, limit);
  }

  async spentSince(from: string): Promise<number> {
    return [...this.jobs.values()].filter((job) => job.createdAt >= from).reduce((sum, job) => sum + job.costMicros, 0);
  }

  async failUnfinished(error: string): Promise<void> {
    for (const job of this.jobs.values())
      if (job.status === 'queued' || job.status === 'running') await this.update(job.id, { status: 'failed', error });
  }
}
