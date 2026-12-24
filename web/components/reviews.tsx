import Link from 'next/link';
import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { ratingOf, type Review } from '@/lib/content/reviews';
import { dictionary } from '@/lib/i18n';
import { dateLocale, numberLocale } from '@/lib/language';

const STAR = 'M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z';

/** Five stars, filled up to `value`. The number is said in words for a screen reader; the stars are decoration. */
export function Stars({ value, label }: { value: number; label: string }) {
  const percent = Math.max(0, Math.min(100, (value / 5) * 100));
  const row = (className: string) => (
    <span className={`flex ${className}`}>
      {[0, 1, 2, 3, 4].map((index) => (
        <svg key={index} viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path d={STAR} fill="currentColor" />
        </svg>
      ))}
    </span>
  );
  return (
    <span className="relative inline-block align-middle" role="img" aria-label={label} dir="ltr">
      {row('text-line')}
      <span className="absolute inset-y-0 start-0 overflow-hidden" style={{ width: `${percent}%` }}>
        {row('text-gold')}
      </span>
    </span>
  );
}

const outOfFive = (section: SectionCode, value: number): string =>
  dictionary(section).outOfFive.replace(
    '{value}',
    new Intl.NumberFormat(numberLocale(section), { maximumFractionDigits: 1 }).format(value),
  );

/** One review: who, when, how many stars, their words, where it comes from, and the team's answer if any. */
export function ReviewCard({ section, review }: { section: SectionCode; review: Review }) {
  const t = dictionary(section);
  const when = review.tripDate
    ? new Intl.DateTimeFormat(dateLocale(section), {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(`${review.tripDate}T00:00:00Z`))
    : '';
  const origin =
    review.source === 'verified' ? t.reviewVerified : t.reviewFrom.replace('{source}', review.sourceName ?? '');
  return (
    <article className="rounded-2xl border border-line bg-paper p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold">
          <bdi>{review.authorName}</bdi>
        </p>
        <Stars value={review.rating} label={outOfFive(section, review.rating)} />
      </div>
      <p className="mt-1 text-sm text-muted">
        {[when, origin].filter(Boolean).join(' · ')}
        {review.sourceUrl && (
          <>
            {' '}
            <a href={review.sourceUrl} rel="noopener nofollow" className="underline underline-offset-2">
              {t.reviewSeeOriginal}
            </a>
          </>
        )}
      </p>
      <p className="mt-3 leading-relaxed" lang={review.language} dir="auto">
        {review.text}
      </p>
      {review.reply && (
        <p className="mt-3 border-s-2 border-accent ps-3 text-sm leading-relaxed">
          <span className="font-medium">{t.reviewReply}</span> {review.reply}
        </p>
      )}
    </article>
  );
}

/** The average and how many reviews it rests on. Rendered only when there is at least one. */
export function RatingSummary({ section, reviews }: { section: SectionCode; reviews: readonly Review[] }) {
  const rating = ratingOf(reviews);
  if (!rating) return null;
  const t = dictionary(section);
  return (
    <p className="flex flex-wrap items-center gap-3">
      <span className="text-3xl font-semibold tabular-nums">{rating.value.toFixed(1)}</span>
      <Stars value={rating.value} label={outOfFive(section, rating.value)} />
      <span className="text-muted">{t.reviewsCount.replace('{count}', String(rating.count))}</span>
    </p>
  );
}

const SHOWN_ON_TOUR = 4;

/**
 * A tour's reviews. With none yet it says so plainly, and says where reviews will come from; it never shows a
 * placeholder review or a rating that nobody gave.
 */
export function TourReviews({ section, reviews }: { section: SectionCode; reviews: readonly Review[] }) {
  const t = dictionary(section);
  return (
    <section className="mt-10" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="text-2xl font-semibold">
        {t.reviewsTitle}
      </h2>
      {reviews.length === 0 ? (
        <p className="mt-3 max-w-prose rounded-lg border border-dashed border-line p-5 text-muted">{t.reviewsEmpty}</p>
      ) : (
        <>
          <div className="mt-3">
            <RatingSummary section={section} reviews={reviews} />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {reviews.slice(0, SHOWN_ON_TOUR).map((review) => (
              <ReviewCard key={review.id} section={section} review={review} />
            ))}
          </div>
          <p className="mt-4">
            <Link
              href={pathFor(section, { type: 'reviews' })}
              className="font-medium text-accent underline underline-offset-4"
            >
              {t.reviewsAll}
            </Link>
          </p>
        </>
      )}
    </section>
  );
}
