import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import {
  questionKey,
  type QuestionFilter,
  type QuestionInput,
  type QuestionsRepository,
  type VisitorQuestion,
} from './questions.types';

/** Asked most often first; among equals, the most recent. */
const byDemand = (a: VisitorQuestion, b: VisitorQuestion): number =>
  b.count - a.count || b.lastAskedAt.localeCompare(a.lastAskedAt);

export class MemoryQuestionsRepository implements QuestionsRepository {
  private readonly questions = new Map<string, VisitorQuestion>();

  async record(input: QuestionInput, at: Date): Promise<void> {
    const id = questionKey(input.section, input.question);
    const seen = this.questions.get(id);
    const now = at.toISOString();
    this.questions.set(id, {
      ...input,
      id,
      count: (seen?.count ?? 0) + 1,
      firstAskedAt: seen?.firstAskedAt ?? now,
      lastAskedAt: now,
    });
  }

  async list(filter: QuestionFilter, page: PageQuery): Promise<Page<VisitorQuestion>> {
    const found = [...this.questions.values()]
      .filter((item) => filter.answered === undefined || item.answered === filter.answered)
      .filter((item) => !filter.section || item.section === filter.section)
      .sort(byDemand);
    return paginate(found, page);
  }

  async remove(id: string): Promise<boolean> {
    return this.questions.delete(id);
  }
}
