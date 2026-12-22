import Link from 'next/link';
import { SECTIONS, faqPage, pathFor, type SectionCode } from '@siyaha/seo-core';
import type { FaqEntry, Tour, TourText } from '@/lib/content/types';
import { dictionary } from '@/lib/i18n';
import { whatsappNumber } from '@/lib/site';
import { whatsappLink } from '@/lib/whatsapp';
import { JsonLd } from './seo';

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
      href={href}
      target="_blank"
      rel="noopener nofollow"
      className="inline-flex items-center justify-center rounded-md bg-whatsapp px-5 py-3 font-medium text-paper"
    >
      {t.whatsapp}
    </a>
  );
}

export function TourCard({ section, tour }: { section: SectionCode; tour: TourView }) {
  const t = dictionary(section);
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-line bg-paper p-5">
      <h3 className="text-lg font-semibold">
        <Link
          href={pathFor(section, { type: 'tour', slug: tour.text.slug })}
          className="underline-offset-4 hover:underline"
        >
          {tour.text.title}
        </Link>
      </h3>
      <p className="line-clamp-3 text-sm leading-relaxed text-muted">{tour.text.summary}</p>
      <p className="mt-auto text-sm font-medium">
        {t.duration}: {tour.durationHours} {t.hours}
      </p>
      <PriceLine section={section} priceMinor={tour.fromPriceMinor} />
    </article>
  );
}

/** The call to action every article carries: the tour the article sells, and WhatsApp. */
export function TourCta({ section, tour, fromPath }: { section: SectionCode; tour: TourView; fromPath: string }) {
  const t = dictionary(section);
  return (
    <aside className="my-8 rounded-lg border border-accent/40 bg-accent/5 p-6">
      <p className="text-sm font-medium text-accent">{t.seeItYourself}</p>
      <p className="mt-2 text-xl font-semibold">{tour.text.title}</p>
      <div className="mt-2">
        <PriceLine section={section} priceMinor={tour.fromPriceMinor} />
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          href={pathFor(section, { type: 'tour', slug: tour.text.slug })}
          className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-3 font-medium text-paper"
        >
          {t.viewTour}
        </Link>
        <WhatsAppButton section={section} subject={tour.text.title} path={fromPath} />
      </div>
    </aside>
  );
}

export function Faq({ section, items }: { section: SectionCode; items: readonly FaqEntry[] }) {
  if (!items.length) return null;
  const t = dictionary(section);
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{t.faq}</h2>
      <dl className="mt-4 divide-y divide-line">
        {items.map((item) => (
          <div key={item.question} className="py-4">
            <dt className="font-medium">{item.question}</dt>
            <dd className="mt-2 text-muted">{item.answer}</dd>
          </div>
        ))}
      </dl>
      <JsonLd data={faqPage(items)} />
    </section>
  );
}

export function BulletList({ title, items }: { title: string; items: readonly string[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-3 list-disc space-y-1 ps-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
