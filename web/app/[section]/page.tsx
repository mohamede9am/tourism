import { HeroSlides } from '@/components/home/hero-slides';
import { TimeExplorer } from '@/components/history/time-explorer';
import type { Metadata } from 'next';
import { SECTIONS, absoluteUrl, pathFor, webSite } from '@siyaha/seo-core';
import { TourCard } from '@/components/blocks';
import { DayPreview } from '@/components/home/day-preview';
import { PlaceExplorer } from '@/components/home/place-explorer';
import { HomeQuestions } from '@/components/home/questions';
import { HeroActions, HomeSection, HowItWorks } from '@/components/home/sections';
import { TripPlanner, type PlannerCopy } from '@/components/home/trip-planner';
import { PageShell } from '@/components/page-shell';
import { JsonLd } from '@/components/seo';
import { brandName } from '@/components/site';
import { listTours } from '@/lib/content/repository';
import { explorerThemes, homeQuestions, plannerData } from '@/lib/home-data';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, organizationId, siteUrl } from '@/lib/site';

/** The places a first-time visitor comes for, shown in pictures under the opening. */
const HOME_PLACES = ['giza-pyramids', 'sphinx', 'gem', 'citadel', 'ibn-tulun', 'saqqara'];

type Props = { params: Promise<{ section: string }> };

const homeTranslations = () =>
  enabledSections().map((section) => ({ section, path: pathFor(section, { type: 'home' }) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  return pageMetadata({
    section,
    path: pathFor(section, { type: 'home' }),
    title: t.homeTitle,
    description: t.homeDescription,
    translations: homeTranslations(),
  });
}

/** The guides whose opening answers the home page shows, in the order people ask them. */
const HOME_QUESTIONS = [
  'is-cairo-safe',
  'egypt-tourist-visa',
  'best-time-to-visit-cairo',
  'how-many-days-in-cairo',
  'cairo-museums-compared',
  'things-to-do-in-cairo',
];

const plannerCopy = (t: ReturnType<typeof dictionary>): PlannerCopy => ({
  days: t.plannerDays,
  month: t.plannerMonth,
  anyMonth: t.plannerAnyMonth,
  day: t.plannerDay,
  add: t.plannerAdd,
  open: t.plannerOpen,
  ask: t.plannerAsk,
  about: t.plannerAbout,
  aboutMonth: t.plannerAboutMonth,
  weather: t.plannerWeather,
  cool: t.plannerCool,
  warm: t.plannerWarm,
  hot: t.plannerHot,
  source: t.plannerSource,
});

export default async function HomePage({ params }: Props) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const tours = listTours(section);
  const featured = tours.find((tour) => tour.text.itinerary.some((stop) => stop.time));
  const planner = plannerData(section);
  const themes = explorerThemes(section);
  const questions = homeQuestions(section, HOME_QUESTIONS);

  return (
    <PageShell section={section} translations={homeTranslations()}>
      <section className="grid items-center gap-x-10 gap-y-8 py-6 lg:grid-cols-[1.15fr_1fr] lg:py-10">
        <div>
          <h1 className="text-4xl font-semibold leading-[1.15] sm:text-5xl">{t.heroTitle}</h1>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">{t.heroText}</p>
          <HeroActions
            section={section}
            actions={[
              { label: t.seeTours, route: { type: 'toursIndex' } },
              { label: t.planTrip, route: { type: 'planYourTrip' } },
              { label: t.map, route: { type: 'mapIndex' } },
            ]}
          />
        </div>
        {/* On a phone the photos come before the day's programme; on a wide screen they run under both columns. */}
        <div className="lg:col-span-2 lg:row-start-2">
          <HeroSlides section={section} placeIds={HOME_PLACES} label={t.placesInPhotos} />
        </div>
        <div className="lg:col-start-2 lg:row-start-1">
          {featured && <DayPreview section={section} tour={featured} />}
        </div>
      </section>

      {planner && (
        <HomeSection
          title={t.plannerTitle}
          intro={t.plannerIntro}
          more={{ label: t.itineraries, path: pathFor(section, { type: 'itinerariesIndex' }) }}
        >
          <TripPlanner data={planner} copy={plannerCopy(t)} />
        </HomeSection>
      )}

      <HomeSection
        title={t.toursTitle}
        intro={t.toursIntro}
        more={{ label: t.viewAll, path: pathFor(section, { type: 'toursIndex' }) }}
      >
        <div data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tours.slice(0, 6).map((tour) => (
            <TourCard key={tour.id} section={section} tour={tour} />
          ))}
        </div>
      </HomeSection>

      <HomeSection
        title={t.explorerTitle}
        intro={t.explorerIntro}
        more={{ label: t.mapTitle, path: pathFor(section, { type: 'mapIndex' }) }}
      >
        <PlaceExplorer themes={themes} onMap={t.explorerOnMap} />
      </HomeSection>

      {questions.length > 0 && (
        <HomeSection
          title={t.questionsTitle}
          intro={t.questionsIntro}
          more={{ label: t.viewAll, path: pathFor(section, { type: 'guideIndex' }) }}
        >
          <HomeQuestions items={questions} more={t.questionsMore} />
        </HomeSection>
      )}

      <HomeSection
        title={t.history}
        intro={t.historyHomeIntro}
        more={{ label: t.viewAll, path: pathFor(section, { type: 'historyIndex' }) }}
      >
        <TimeExplorer section={section} level="h3" />
      </HomeSection>

      <HomeSection title={t.howItWorks}>
        <HowItWorks section={section} />
      </HomeSection>
      <JsonLd
        data={webSite({
          name: brandName(section),
          url: absoluteUrl(siteUrl(), pathFor(section, { type: 'home' })),
          language: SECTIONS[section].language,
          organizationId: organizationId(),
        })}
      />
    </PageShell>
  );
}
