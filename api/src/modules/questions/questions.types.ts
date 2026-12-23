import { createHash } from 'node:crypto';
import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';

/**
 * What visitors ask the site's assistant. No name, address or contact detail is kept: the web server removes emails
 * and phone numbers before a question is sent here. The same question asked again is counted, not stored twice, so
 * the list reads as "what people want to know" and its unanswered half as "what the site should write next".
 */
export const questionInput = z.object({
  section: z.string().trim().min(2).max(5),
  question: z.string().trim().min(2).max(400),
  answered: z.boolean(),
  mode: z.enum(['model', 'search']),
  /** The page the answer rested on, when there was one. */
  topPath: z.string().trim().max(300).optional(),
});
export type QuestionInput = z.infer<typeof questionInput>;

export interface VisitorQuestion {
  readonly id: string;
  readonly section: string;
  readonly question: string;
  /** Whether the site could answer it the last time it was asked. */
  readonly answered: boolean;
  readonly mode: 'model' | 'search';
  readonly topPath?: string | undefined;
  readonly count: number;
  readonly firstAskedAt: string;
  readonly lastAskedAt: string;
}

export interface QuestionFilter {
  readonly answered?: boolean | undefined;
  readonly section?: string | undefined;
}

export interface QuestionsRepository {
  record(input: QuestionInput, at: Date): Promise<void>;
  list(filter: QuestionFilter, page: PageQuery): Promise<Page<VisitorQuestion>>;
  remove(id: string): Promise<boolean>;
}

/** One key for the ways people type one question: case, spacing and closing punctuation do not make it another. */
export const questionKey = (section: string, question: string): string => {
  const plain = question
    .toLowerCase()
    .replace(/[?؟!.،,]+$/u, '')
    .replace(/\s+/g, ' ')
    .trim();
  return createHash('sha256').update(`${section}\n${plain}`).digest('hex').slice(0, 32);
};
