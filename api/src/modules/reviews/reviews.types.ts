import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';

/**
 * A review is either `verified`, written by a traveller through the link of a booking that went ahead, or
 * `imported`, copied by the team from somewhere a traveller published it and shown with that source. Nothing else
 * exists: there is no way to add a review that no traveller wrote.
 */
export const REVIEW_SOURCES = ['verified', 'imported'] as const;
export type ReviewSource = (typeof REVIEW_SOURCES)[number];

/** `pending` until someone has read it for abuse and personal details. It is never held back for being critical. */
export const REVIEW_STATUSES = ['pending', 'published', 'hidden'] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

const rating = z.number().int().min(1).max(5);
const text = z.string().trim().min(10).max(2000);
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');
const language = z.string().regex(/^[a-z]{2}$/);
const tourRef = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(80);

/** What a traveller sends from their booking's page. Who they are comes from the booking, not from the form. */
export const travellerReview = z.object({
  reference: z.string().regex(/^[A-Z0-9-]{4,32}$/),
  token: z.string().min(8).max(100),
  rating,
  text,
  /** The name to show. Left out, it is the first name and the last initial from the booking. */
  name: z.string().trim().min(2).max(60).optional(),
});
export type TravellerReview = z.infer<typeof travellerReview>;

/** A review the team copies in. It must say where it was published, so a reader can check it. */
export const importedReview = z.object({
  tourRef,
  rating,
  text,
  authorName: z.string().trim().min(2).max(60),
  language: language.default('en'),
  tripDate: day.optional(),
  /** Where the traveller published it: "Google", "Tripadvisor", "WhatsApp message". */
  sourceName: z.string().trim().min(2).max(60),
  sourceUrl: z.string().trim().url().max(500).optional(),
});
export type ImportedReview = z.infer<typeof importedReview>;

export const reviewPatch = z.object({
  status: z.enum(REVIEW_STATUSES).optional(),
  /** The team's public answer under the review. Empty removes it. */
  reply: z.string().trim().max(1000).optional(),
});
export type ReviewPatch = z.infer<typeof reviewPatch>;

export interface ReviewDraft {
  readonly tourRef: string;
  readonly rating: number;
  readonly text: string;
  readonly authorName: string;
  readonly language: string;
  readonly tripDate?: string | undefined;
  readonly source: ReviewSource;
  readonly sourceName?: string | undefined;
  readonly sourceUrl?: string | undefined;
  /** The booking a verified review belongs to. One booking, one review. */
  readonly bookingReference?: string | undefined;
  readonly status: ReviewStatus;
}

export interface Review extends ReviewDraft {
  readonly id: string;
  readonly reply: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface ReviewFilter {
  readonly status?: ReviewStatus | undefined;
  readonly tourRef?: string | undefined;
}

/** Thrown when a booking that already has a review sends another. */
export class AlreadyReviewed extends Error {}

export interface ReviewsRepository {
  /** @throws AlreadyReviewed */
  create(draft: ReviewDraft): Promise<Review>;
  list(filter: ReviewFilter, page: PageQuery): Promise<Page<Review>>;
  update(id: string, patch: ReviewPatch): Promise<Review | null>;
  remove(id: string): Promise<boolean>;
  /** Everything visitors may read, newest first. */
  published(limit: number): Promise<Review[]>;
}

/** A review as the public site shows it: no booking reference, no status. */
export type PublicReview = Omit<Review, 'bookingReference' | 'status' | 'updatedAt'>;

export const toPublicReview = (review: Review): PublicReview => {
  const { bookingReference: _reference, status: _status, updatedAt: _updated, ...shown } = review;
  void [_reference, _status, _updated];
  return shown;
};

/** "Sara Ahmed" as "Sara A.": enough to be a person, not enough to find one. */
export const displayName = (fullName: string): string => {
  const [first = '', ...rest] = fullName.trim().split(/\s+/);
  const last = rest.at(-1);
  return last ? `${first} ${last.charAt(0).toUpperCase()}.` : first;
};
