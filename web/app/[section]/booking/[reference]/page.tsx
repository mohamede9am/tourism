import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pathFor } from '@siyaha/seo-core';
import { BookingStatus } from '@/components/booking/status';
import { PageShell } from '@/components/page-shell';
import { bookingCopy } from '@/lib/booking/copy';
import { listTours } from '@/lib/content/repository';
import { requireSection } from '@/lib/params';
import { whatsappNumber } from '@/lib/site';

type Props = { params: Promise<{ section: string; reference: string }> };

// A booking's page belongs to one traveller: it is made when asked for, never stored, never listed, never indexed.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const section = requireSection((await params).section);
  return { title: bookingCopy(section).voucher.pageTitle, robots: { index: false, follow: false } };
}

export default async function BookingPage({ params }: Props) {
  const { section: rawSection, reference } = await params;
  const section = requireSection(rawSection);
  if (!/^[A-Z0-9-]{4,32}$/.test(reference)) notFound();
  const tours = Object.fromEntries(
    listTours(section).map(({ id, text }) => [
      id,
      { path: pathFor(section, { type: 'tour', slug: text.slug }), title: text.title },
    ]),
  );
  return (
    <PageShell section={section} translations={[]} narrow>
      <h1 className="sr-only">{bookingCopy(section).voucher.pageTitle}</h1>
      <BookingStatus
        section={section}
        reference={reference}
        whatsappNumber={whatsappNumber()}
        tours={tours}
        toursPath={pathFor(section, { type: 'toursIndex' })}
      />
    </PageShell>
  );
}
