import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import {
  AlreadyReviewed,
  type Review,
  type ReviewDraft,
  type ReviewFilter,
  type ReviewPatch,
  type ReviewsRepository,
} from './reviews.types';

const newestFirst = (a: Review, b: Review): number => b.createdAt.localeCompare(a.createdAt);

export class MemoryReviewsRepository implements ReviewsRepository {
  private readonly reviews = new Map<string, Review>();

  async create(draft: ReviewDraft): Promise<Review> {
    const taken = [...this.reviews.values()].some(
      (item) => draft.bookingReference && item.bookingReference === draft.bookingReference,
    );
    if (taken) throw new AlreadyReviewed();
    const now = new Date().toISOString();
    const review: Review = { ...draft, id: randomUUID(), reply: '', createdAt: now, updatedAt: now };
    this.reviews.set(review.id, review);
    return review;
  }

  async list(filter: ReviewFilter, page: PageQuery): Promise<Page<Review>> {
    const found = [...this.reviews.values()]
      .filter((item) => !filter.status || item.status === filter.status)
      .filter((item) => !filter.tourRef || item.tourRef === filter.tourRef)
      .sort(newestFirst);
    return paginate(found, page);
  }

  async update(id: string, patch: ReviewPatch): Promise<Review | null> {
    const current = this.reviews.get(id);
    if (!current) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const next: Review = { ...current, ...defined, updatedAt: new Date().toISOString() };
    this.reviews.set(id, next);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    return this.reviews.delete(id);
  }

  async published(limit: number): Promise<Review[]> {
    return [...this.reviews.values()]
      .filter((item) => item.status === 'published')
      .sort(newestFirst)
      .slice(0, limit);
  }
}
