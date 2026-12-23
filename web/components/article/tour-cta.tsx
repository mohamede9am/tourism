import Link from 'next/link';
import type { SectionCode } from '@siyaha/seo-core';
import { WhatsAppButton } from '@/components/blocks';
import { StickyCta } from '@/components/sticky-cta';
import { bookingCopy } from '@/lib/booking/copy';
import type { Tour, TourText } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';
import { tourCardData } from '@/lib/tour-card';

type TourView = Tour & { text: TourText };

interface CtaProps {
  readonly section: SectionCode;
  /** Undefined when the page has no tour to send the reader to: nothing is drawn then. */
  readonly tour: TourView | null | undefined;
  /** The article's own path, so a WhatsApp message says which page it came from. */
  readonly fromPath: string;
  /** The line above the tour's name, when the page's own would promise a place the tour does not go to. */
  readonly lead?: string | undefined;
}

const BUTTON = 'inline-flex items-center justify-center rounded-md px-5 py-3 font-medium';

/** Where the main button goes and what it says: straight to the calendar when the tour is booked online. */
const mainAction = (section: SectionCode, tour: TourView) => {
  const card = tourCardData(section, tour);
  const online = Boolean(card.onlineText);
  return {
    card,
    href: online ? `${card.path}#book-online` : card.path,
    label: online ? bookingCopy(section).bookOnline : dictionary(section).viewTour,
  };
};

/**
 * One line in the middle of an article: the tour that goes where the article is, how long it is and what it costs.
 * It sits where the reader has seen enough to care and not so much that they have left.
 */
export function TourCtaInline({ section, tour, lead }: CtaProps) {
  if (!tour) return null;
  const t = dictionary(section);
  const { card, href, label } = mainAction(section, tour);
  return (
    <aside
      data-cta="article-inline"
      className="my-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-line py-4"
    >
      <p className="min-w-0 flex-1 basis-64">
        <span className="block text-sm text-muted">{lead ?? t.ctaInlineLead}</span>
        <Link href={card.path} className="font-semibold underline-offset-4 hover:underline">
          {card.title}
        </Link>
        <span className="mt-0.5 block text-sm text-muted">
          {card.durationText} · {card.priceText}
        </span>
      </p>
      <Link href={href} className={`${BUTTON} bg-accent text-paper`}>
        {label}
      </Link>
    </aside>
  );
}

/**
 * The card that closes an article: the tour with its picture, its length, its price and two ways to act. The same
 * facts a tour card shows, from the same place, so the price here is the price on the tour page.
 */
export function TourCtaCard({ section, tour, fromPath, lead }: CtaProps) {
  if (!tour) return null;
  const t = dictionary(section);
  const { card, href, label } = mainAction(section, tour);
  return (
    <aside
      data-cta="article-end"
      data-reveal
      className="mt-10 overflow-hidden rounded-xl border border-accent/40 bg-paper sm:grid sm:grid-cols-[2fr_3fr]"
    >
      {card.photo && (
        <img
          src={card.photo.src}
          srcSet={card.photo.srcSet}
          sizes="(min-width: 640px) 290px, 100vw"
          width={card.photo.width}
          height={card.photo.height}
          alt={card.photo.alt}
          loading="lazy"
          decoding="async"
          className="h-48 w-full bg-line object-cover sm:h-full"
        />
      )}
      <div className="p-6">
        <p className="text-sm font-medium text-accent">{lead ?? t.seeItYourself}</p>
        <p className="mt-1 text-xl font-semibold leading-snug">{card.title}</p>
        <p className="mt-2 line-clamp-2 text-muted">{card.summary}</p>
        <p className="mt-3 text-sm">
          <span className="font-medium">{card.durationText}</span>
          <span className="text-muted"> · </span>
          <span className={card.priceMinor === undefined ? 'text-muted' : 'font-semibold'}>{card.priceText}</span>
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={href} className={`${BUTTON} bg-accent text-paper`}>
            {label}
          </Link>
          <WhatsAppButton section={section} subject={card.title} path={fromPath} />
        </div>
      </div>
    </aside>
  );
}

/** On a phone the tour stays in reach at the bottom of the screen while the article is read. */
export function ArticleSticky({ section, tour, fromPath }: CtaProps) {
  if (!tour) return null;
  const { card, href } = mainAction(section, tour);
  const action = { href, label: dictionary(section).viewTour };
  return (
    <StickyCta section={section} subject={card.title} path={fromPath} priceMinor={card.priceMinor} action={action} />
  );
}
