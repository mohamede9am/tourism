import generated from './generated/reviews.json';

/**
 * A traveller's review, as the API published it when the site was built. `verified` ones were written through the
 * link of a booking that went ahead; `imported` ones were published elsewhere and carry that source. The site holds
 * no review of any other kind, and shows no rating while it holds none.
 */
export interface Review {
  readonly id: string;
  readonly tourRef: string;
  readonly rating: number;
  readonly text: string;
  readonly authorName: string;
  readonly language: string;
  readonly tripDate?: string;
  readonly source: 'verified' | 'imported';
  readonly sourceName?: string;
  readonly sourceUrl?: string;
  readonly reply: string;
  readonly createdAt: string;
}

const REVIEWS = generated as Review[];

export const allReviews = (): readonly Review[] => REVIEWS;
export const reviewsOf = (tourId: string): readonly Review[] => REVIEWS.filter((item) => item.tourRef === tourId);

/** The average and the count behind it, or undefined while there is nothing to average. */
export const ratingOf = (reviews: readonly Review[]): { value: number; count: number } | undefined =>
  reviews.length === 0
    ? undefined
    : { value: reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length, count: reviews.length };
