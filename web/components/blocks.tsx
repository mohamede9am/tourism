import { SECTIONS, faqPage, type SectionCode } from '@siyaha/seo-core';
import type { FaqEntry, Tour, TourText } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';
import { tourCardData } from '@/lib/tour-card';
import { whatsappNumber } from '@/lib/site';
import { whatsappLink } from '@/lib/whatsapp';
import { JsonLd } from './seo';
import { TourCard as TourCardView } from './tour/tour-card';

type TourView = Tour & { text: TourText };

/** Always US dollars, written the same way in every language so a price never reads as another currency. */
export const formatPrice = (minor: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: SECTIONS.en.currency,
    maximumFractionDigits: 0,
  }).format(minor / 100);

/** The price line. With no real price yet it invites a question instead of showing a made-up number. */
export function PriceLine({ section, priceMinor }: { section: SectionCode; priceMinor: number | undefined }) {
  const t = dictionary(section);
  const price = priceMinor;
  if (price === undefined) return <p className="text-sm text-muted">{t.askPrice}</p>;
  return (
    <p>
      <span className="text-sm text-muted">{t.priceFrom} </span>
      <span className="text-2xl font-semibold" dir="ltr">
        {formatPrice(price)}
      </span>
      <span className="text-sm text-muted"> {t.perPerson}</span>
    </p>
  );
}

export function WhatsAppButton({ section, subject, path }: { section: SectionCode; subject: string; path: string }) {
  const t = dictionary(section);
  const href = whatsappLink(whatsappNumber(), { greeting: t.whatsappHello, subject, path });
  if (!href) return null;
  return (
    <a
      data-measure="whatsapp"
      href={href}
      target="_blank"
      rel="noopener nofollow"
      className="inline-flex items-center justify-center rounded-full bg-whatsapp px-5 py-3 font-medium text-paper"
    >
      {t.whatsapp}
    </a>
  );
}

/** A tour as a card, from the catalogue's own record. The listing page builds the same card from the same data. */
export function TourCard({ section, tour }: { section: SectionCode; tour: TourView }) {
  return <TourCardView tour={tourCardData(section, tour)} />;
}

export function Faq({ section, items }: { section: SectionCode; items: readonly FaqEntry[] }) {
  if (!items.length) return null;
  const t = dictionary(section);
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{t.faq}</h2>
      <div className="mt-4 divide-y divide-line rounded-2xl bg-paper shadow-[0_1px_2px_rgb(var(--ink)/0.12)]">
        {items.map((item, index) => (
          <details key={item.question} className="group" open={index === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                aria-hidden="true"
                className="text-2xl leading-none text-accent transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqPage(items)} />
    </section>
  );
}

interface BulletListProps {
  readonly title: string;
  readonly items: readonly string[];
  /** What the price does not cover: a dash in place of the tick. */
  readonly without?: boolean;
}

export function BulletList({ title, items, without = false }: BulletListProps) {
  if (!items.length) return null;
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill={without ? '#dbe2e2' : '#ffd08a'} />
              <path
                d={without ? 'M8 12h8' : 'M7.5 12.5l3 3 6-7'}
                fill="none"
                stroke="#1c2430"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
