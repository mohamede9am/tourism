import type { Metadata } from 'next';
import Link from 'next/link';
import { pathFor, type Route } from '@siyaha/seo-core';
import { ListingPage, type SectionParams } from '@/components/listing-page';
import { RatingSummary, ReviewCard } from '@/components/reviews';
import { listTours } from '@/lib/content/repository';
import { allReviews } from '@/lib/content/reviews';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections } from '@/lib/site';

const ROUTE: Route = { type: 'reviews' };

export async function generateMetadata({ params }: { params: SectionParams }): Promise<Metadata> {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  return pageMetadata({
    section,
    path: pathFor(section, ROUTE),
    title: t.reviewsPageTitle,
    description: t.reviewsPageIntro,
    translations: enabledSections().map((code) => ({ section: code, path: pathFor(code, ROUTE) })),
    // A page of reviews with no reviews is not worth a place in search results.
    index: allReviews().length > 0,
  });
}

export default async function ReviewsPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const reviews = allReviews();
  const tours = new Map(listTours(section).map((tour) => [tour.id, tour]));
  const copy = { name: t.reviewsTitle, title: t.reviewsPageTitle, intro: t.reviewsPageIntro };

  return (
    <ListingPage section={section} route={ROUTE} copy={copy}>
      <section className="max-w-prose rounded-2xl border border-line bg-paper p-5">
        <h2 className="text-xl font-semibold">{t.reviewsHowTitle}</h2>
        <ul className="mt-3 list-disc space-y-2 ps-5">
          {t.reviewsHow.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      {reviews.length === 0 ? (
        <p className="mt-8 max-w-prose text-muted">{t.reviewsEmpty}</p>
      ) : (
        <>
          <div className="mt-8">
            <RatingSummary section={section} reviews={reviews} />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {reviews.map((review) => {
              const tour = tours.get(review.tourRef);
              return (
                <div key={review.id}>
                  <ReviewCard section={section} review={review} />
                  {tour && (
                    <p className="mt-2 text-sm">
                      <Link
                        href={pathFor(section, { type: 'tour', slug: tour.text.slug })}
                        className="text-muted underline underline-offset-4"
                      >
                        {tour.text.title}
                      </Link>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </ListingPage>
  );
}
