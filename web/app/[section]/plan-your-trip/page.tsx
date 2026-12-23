import { ItineraryLinks } from '@/components/itinerary/links';
import { SECTIONS, pathFor, type Route, type SectionCode } from '@siyaha/seo-core';
import { ListingPage, listingMetadata, type ListingCopy, type SectionParams } from '@/components/listing-page';
import { TripBuilder } from '@/components/trip/trip-builder';
import { tripCopy } from '@/lib/trip-copy';
import { tripData } from '@/lib/trip-data';
import { PlanForm } from '@/components/plan-form';
import { listCategories, listDestinations } from '@/lib/content/repository';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { whatsappNumber } from '@/lib/site';
import { pageReference } from '@/lib/whatsapp';

const ROUTE: Route = { type: 'planYourTrip' };
/** The languages the partner has guides for. */
const GUIDE_LANGUAGES = ['en', 'ar', 'de', 'ru', 'it'] as const;

const copy = (section: SectionCode): ListingCopy => {
  const t = dictionary(section);
  return { name: t.planTrip, title: t.planTitle, intro: t.planIntro };
};

export const generateMetadata = ({ params }: { params: SectionParams }) => listingMetadata(params, ROUTE, copy);

export default async function PlanYourTripPage({ params }: { params: SectionParams }) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const names = new Intl.DisplayNames([SECTIONS[section].language], { type: 'language' });
  const interests = listDestinations(section).flatMap((destination) =>
    listCategories(section, destination.id).map((category) => category.text.name),
  );
  return (
    <ListingPage section={section} route={ROUTE} copy={copy(section)}>
      <h2 className="home-title mb-6">{tripCopy(section).title}</h2>
      <TripBuilder data={tripData(section)} copy={tripCopy(section)} />
      <div
        id="request"
        className="mx-auto mt-14 max-w-prose rounded-3xl bg-paper p-5 shadow-[0_1px_2px_rgb(var(--ink)/0.12)] sm:p-9"
      >
        <h2 className="home-title mb-6">{t.planFormTitle}</h2>
        <PlanForm
          interests={interests}
          languages={GUIDE_LANGUAGES.map((code) => names.of(code) ?? code)}
          whatsappNumber={whatsappNumber()}
          section={section}
          reference={pageReference(pathFor(section, ROUTE))}
          copy={{
            arrival: t.planArrival,
            days: t.planDays,
            adults: t.planAdults,
            children: t.planChildren,
            interests: t.planInterests,
            language: t.planLanguage,
            notes: t.planNotes,
            send: t.planSend,
            noNumber: t.planNoNumber,
            hello: t.planHello,
            about: t.planAbout,
            aboutRemove: t.planAboutRemove,
          }}
        />
      </div>
      <ItineraryLinks section={section} />
    </ListingPage>
  );
}
