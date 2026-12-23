import { z } from 'zod';
import { ARTICLE_SECTIONS } from '../content';
import type { Step, Warning } from './write-article';

const code = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(80);
const section = z.enum(ARTICLE_SECTIONS);

/** Ask for a new article. It always lands as a draft: nothing a model wrote is published without a person. */
export const writeInput = z.object({
  type: z.literal('write'),
  ref: code,
  kind: z.enum(['guide', 'history']),
  section,
  subject: z.string().trim().min(8).max(300),
  focusKeyword: z.string().trim().max(120).default(''),
  angle: z.string().trim().max(1000).default(''),
  primaryTourId: z.union([z.literal(''), code]).default(''),
  topicIds: z.array(code).max(8).default([]),
  attractionIds: z.array(code).max(30).default([]),
  /** Pages the writer may link to, sent by the dashboard, which knows what the site publishes. */
  links: z
    .array(
      z.object({
        code: z.string().regex(/^(article|attraction|itinerary|tour):[a-z0-9-]+$/),
        title: z.string().max(200),
      }),
    )
    .max(60)
    .default([]),
});

export const translateInput = z
  .object({ type: z.literal('translate'), articleId: z.string().min(1).max(60), from: section, to: section })
  .refine(({ from, to }) => from !== to, { path: ['to'], message: 'Choose another language' });

export const jobInput = z.union([writeInput, translateInput]);
export type JobInput = z.infer<typeof jobInput>;

export const JOB_STATUSES = ['queued', 'running', 'done', 'failed'] as const;

export interface WritingJob {
  readonly id: string;
  readonly input: JobInput;
  readonly title: string;
  readonly status: (typeof JOB_STATUSES)[number];
  /** The last step finished and how much it gave: 31 facts, section 4. */
  readonly step: { readonly name: Step; readonly count: number } | null;
  readonly error: string | null;
  readonly articleId: string | null;
  readonly warnings: readonly Warning[];
  /** Millionths of a US dollar. */
  readonly costMicros: number;
  readonly createdAt: string;
  readonly finishedAt: string | null;
}

export type JobPatch = Partial<Omit<WritingJob, 'id' | 'input' | 'createdAt'>>;

export interface JobsRepository {
  create(input: JobInput, title: string): Promise<WritingJob>;
  update(id: string, patch: JobPatch): Promise<void>;
  recent(limit: number): Promise<readonly WritingJob[]>;
  /** What every job since this moment cost. */
  spentSince(from: string): Promise<number>;
  /** Jobs a restart cut off cannot go on; they are marked so nobody waits for them. */
  failUnfinished(error: string): Promise<void>;
}
