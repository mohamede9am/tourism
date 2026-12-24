import Link from 'next/link';
import type { SectionCode } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';
import { whatsappNumber } from '@/lib/site';
import { whatsappLink } from '@/lib/whatsapp';
import { BOOK_ID } from '@/lib/booking/anchor';
import { PriceLine } from './blocks';
import { StickyWatch } from './sticky-watch';

interface StickyCtaProps {
  readonly section: SectionCode;
  readonly subject: string;
  readonly path: string;
  readonly priceMinor: number | undefined;
  /** The bar's own button, in place of WhatsApp: jump to the booking button, or open the tour from an article. */
  readonly action?: { readonly href: string; readonly label: string } | undefined;
}

/**
 * On a phone the booking box is far down the page, so the price and WhatsApp stay in reach at the bottom of the
 * screen. Plain HTML and CSS: no script. The spacer keeps the bar from covering the footer.
 */
export function StickyCta({ section, subject, path, priceMinor, action }: StickyCtaProps) {
  const t = dictionary(section);
  const href = whatsappLink(whatsappNumber(), { greeting: t.whatsappHello, subject, path });
  if (!href && !action) return null;
  return (
    <>
      <StickyWatch target={BOOK_ID} />
      <div className="h-20 lg:hidden" aria-hidden="true" />
      <div
        data-sticky-cta
        data-floating
        className="fixed inset-x-0 bottom-0 z-[1000] border-t border-line bg-paper/95 backdrop-blur lg:hidden"
      >
        <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-3">
          <PriceLine section={section} priceMinor={priceMinor} />
          {action ? (
            <Link
              href={action.href}
              data-measure="book_open"
              className="shrink-0 rounded-full bg-accent px-5 py-3 font-medium text-paper"
            >
              {action.label}
            </Link>
          ) : (
            <a
              data-measure="whatsapp"
              href={href ?? '#'}
              target="_blank"
              rel="noopener nofollow"
              className="shrink-0 rounded-full bg-whatsapp px-5 py-3 font-medium text-paper"
            >
              {t.whatsapp}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
