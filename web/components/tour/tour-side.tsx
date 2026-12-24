import Link from 'next/link';
import { SECTIONS, pathFor, type SectionCode } from '@siyaha/seo-core';
import { PriceLine } from '@/components/blocks';
import { BookOnline } from '@/components/booking/book-online';
import { BOOK_ID } from '@/lib/booking/anchor';
import { bookingCopy } from '@/lib/booking/copy';
import type { Tour, TourText } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';
import { whatsappNumber } from '@/lib/site';
import { pageReference } from '@/lib/whatsapp';
import { BookingBox } from './booking-box';
import { BookingFacts } from './booking-facts';

interface TourSideProps {
  readonly section: SectionCode;
  readonly tour: Tour & { readonly text: TourText };
  readonly path: string;
  readonly price: number | undefined;
  readonly online: boolean;
}

/**
 * The price, the date and the button. Beside the text on a wide window; on a phone it comes right after what the tour
 * includes, before anything that leads to another page.
 */
export function TourSide({ section, tour, path, price, online }: TourSideProps) {
  const t = dictionary(section);
  const languageNames = new Intl.DisplayNames([SECTIONS[section].language], { type: 'language' });
  // The planner opens knowing which tour the question is about.
  const quoteHref = `${pathFor(section, { type: 'planYourTrip' })}?about=${encodeURIComponent(tour.text.title)}#request`;
  return (
    <aside
      id={BOOK_ID}
      aria-label={t.bookJump}
      className="h-fit scroll-mt-24 rounded-2xl border border-line bg-paper p-6 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1"
    >
      <PriceLine section={section} priceMinor={price} />
      {online && (
        <BookOnline
          label={bookingCopy(section).bookOnline}
          section={section}
          tourRef={tour.id}
          title={tour.text.title}
          languages={tour.guideLanguages.map((code) => ({ code, name: languageNames.of(code) ?? code }))}
          groupHref={quoteHref}
        />
      )}
      <BookingBox
        subject={tour.text.title}
        kind="tour"
        section={section}
        whatsappNumber={whatsappNumber()}
        reference={pageReference(path)}
        copy={{
          date: t.bookDate,
          people: t.bookPeople,
          send: t.bookSend,
          hello: t.whatsappHello,
          noNumber: t.planNoNumber,
        }}
      />
      <p className="mt-4 text-sm">
        <Link href={quoteHref} className="inline-block py-1 underline underline-offset-4">
          {t.quoteLink}
        </Link>
      </p>
      <BookingFacts section={section} online={online} />
    </aside>
  );
}
