import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pathFor } from '@siyaha/seo-core';
import { BulletList, Faq, PriceLine, TourCard } from '@/components/blocks';
import { DayPlan, type PackageDay } from '@/components/package/day-plan';
import { PageShell } from '@/components/page-shell';
import { StickyCta } from '@/components/sticky-cta';
import { MakeItYours } from '@/components/trip/make-it-yours';
import { BookingBox } from '@/components/tour/booking-box';
import {
  decodeSlug,
  findPackage,
  listAttractions,
  listPackages,
  tourById,
  translationsOf,
} from '@/lib/content/repository';
import type { HotelTier } from '@/lib/content/types';
import { BOOK_ID } from '@/lib/booking/anchor';
import { dictionary, type Dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, whatsappNumber } from '@/lib/site';
import { pageReference } from '@/lib/whatsapp';

type Props = { params: Promise<{ section: string; slug: string }> };

const TIER_LABEL: Readonly<Record<HotelTier, keyof Dictionary>> = {
  comfort: 'tierComfort',
  pyramidsView: 'tierPyramidsView',
  deluxe: 'tierDeluxe',
  luxury: 'tierLuxury',
};

export const generateStaticParams = () =>
  enabledSections().flatMap((section) => listPackages(section).map((item) => ({ section, slug: item.text.slug })));

const load = async (params: Props['params']) => {
  const raw = await params;
  const section = requireSection(raw.section);
  const item = findPackage(section, decodeSlug(raw.slug));
  if (!item) notFound();
  const path = pathFor(section, { type: 'package', slug: item.text.slug });
  const translations = translationsOf(item.t, (text) => ({ type: 'package', slug: text.slug }));
  return { section, item, path, translations };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, item, path, translations } = await load(params);
  return pageMetadata({
    section,
    path,
    title: item.text.title,
    description: item.text.metaDescription ?? item.text.summary,
    translations,
  });
}

export default async function PackagePage({ params }: Props) {
  const { section, item, path, translations } = await load(params);
  const t = dictionary(section);
  const tours = item.tourIds.flatMap((id) => tourById(section, id) ?? []);
  const places = listAttractions(section);
  const days: PackageDay[] = item.text.itinerary.map((day, index) => {
    const tour = tourById(section, item.dayTourIds[index] ?? '');
    if (!tour) return day;
    const visited = places.filter((place) => tour.attractionIds.includes(place.id));
    return {
      ...day,
      tour: { slug: tour.text.slug, title: tour.text.title, stops: tour.text.itinerary, places: visited },
    };
  });
  const lowest = item.tiers.flatMap((tier) => tier.fromPriceMinor ?? []).sort((a, b) => a - b)[0];

  return (
    <PageShell
      section={section}
      translations={translations}
      crumbs={[
        { name: t.home, path: pathFor(section, { type: 'home' }) },
        { name: t.packages, path: pathFor(section, { type: 'packages' }) },
        { name: item.text.title, path },
      ]}
      intro={{
        title: item.text.title,
        text: item.text.summary,
        backdrop: { scene: 'today', sky: 'dusk' },
        after: (
          <>
            <ul className="page-opening-facts">
              <li>
                {item.days} {t.days}
              </li>
              <li>
                {item.nights} {t.nights}
              </li>
            </ul>
            <p className="page-opening-actions">
              <Link href={`#${BOOK_ID}`} data-measure="book_open" className="gold-button">
                {t.bookJump}
              </Link>
            </p>
          </>
        ),
      }}
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <article>
          <DayPlan section={section} days={days} />

          <BulletList title={t.included} items={item.text.included} />
          <BulletList title={t.excluded} items={item.text.excluded} without />
          <Faq section={section} items={item.text.faq} />
          <MakeItYours section={section} placeIds={tours.flatMap((tour) => tour.attractionIds)} />
        </article>

        <aside
          id={BOOK_ID}
          aria-label={t.bookJump}
          className="h-fit scroll-mt-24 rounded-2xl border border-line bg-paper p-6 lg:sticky lg:top-24"
        >
          <h2 className="text-lg font-semibold">{t.hotelTiers}</h2>
          <ul className="mt-4 divide-y divide-line">
            {item.tiers.map(({ tier, fromPriceMinor }) => (
              <li key={tier} className="py-3">
                <p className="font-medium">{t[TIER_LABEL[tier]]}</p>
                <PriceLine section={section} priceMinor={fromPriceMinor} />
              </li>
            ))}
          </ul>
          <BookingBox
            subject={item.text.title}
            kind="package"
            section={section}
            whatsappNumber={whatsappNumber()}
            reference={pageReference(path)}
            copy={{
              date: t.bookArrival,
              people: t.bookPeople,
              send: t.bookSend,
              hello: t.whatsappHello,
              noNumber: t.planNoNumber,
            }}
          />
        </aside>
      </div>

      {tours.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">{t.allTours}</h2>
          <div className="swipe-row mt-5 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.id} section={section} tour={tour} />
            ))}
          </div>
        </section>
      )}
      <StickyCta
        section={section}
        subject={item.text.title}
        path={path}
        priceMinor={lowest}
        action={{ href: `#${BOOK_ID}`, label: t.bookJump }}
      />
    </PageShell>
  );
}
