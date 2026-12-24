import type { Metadata } from 'next';
import { SECTIONS, absoluteUrl, pathFor, webSite, type Route } from '@siyaha/seo-core';
import { TourCard } from '@/components/blocks';
import { PlaceExplorer } from '@/components/home/place-explorer';
import { HomeQuestions } from '@/components/home/questions';
import { HomeSection, HowItWorks, OpeningActions } from '@/components/home/sections';
import { StoryDoors } from '@/components/home/story-doors';
import { Opening } from '@/components/opening/opening';
import { PageShell } from '@/components/page-shell';
import { DrawnAndReal } from '@/components/real/drawn-and-real';
import { People } from '@/components/real/people';
import { JsonLd } from '@/components/seo';
import { brandName } from '@/components/header/site-header';
import { TripBuilder } from '@/components/trip/trip-builder';
import { listTours } from '@/lib/content/repository';
import { explorerThemes, homeQuestions } from '@/lib/home-data';
import { dictionary } from '@/lib/i18n';
import { requireSection } from '@/lib/params';
import { pageExists } from '@/lib/section-pages';
import { pageMetadata } from '@/lib/seo';
import { enabledSections, organizationId, siteUrl } from '@/lib/site';
import { tripCopy } from '@/lib/trip-copy';
import { tripData } from '@/lib/trip-data';

const HISTORY: Route = { type: 'historyIndex' };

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

export default async function HomePage({ params }: Props) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const trip = tripCopy(section);
  const tours = listTours(section);
  const themes = explorerThemes(section);
  const questions = homeQuestions(section, HOME_QUESTIONS);

  return (
    <PageShell
      section={section}
      translations={homeTranslations()}
      opening={
        <Opening section={section} title={t.heroTitle} text={t.heroText}>
          <OpeningActions
            build={{ label: trip.title, href: '#build' }}
            tours={{ label: t.seeTours, href: pathFor(section, { type: 'toursIndex' }) }}
          />
        </Opening>
      }
    >
      <HomeSection id="build" title={trip.title} intro={trip.intro}>
        <TripBuilder data={tripData(section)} copy={trip} />
      </HomeSection>

      <DrawnAndReal section={section} />

      {pageExists(section, HISTORY) && (
        <HomeSection
          title={t.storiesTitle}
          intro={t.storiesIntro}
          more={{ label: t.history, path: pathFor(section, HISTORY) }}
        >
          <StoryDoors section={section} />
        </HomeSection>
      )}

      <HomeSection
        title={t.explorerTitle}
        intro={t.explorerIntro}
        more={{ label: t.mapTitle, path: pathFor(section, { type: 'mapIndex' }) }}
      >
        <PlaceExplorer themes={themes} onMap={t.explorerOnMap} />
      </HomeSection>

      <HomeSection
        title={t.toursTitle}
        intro={t.toursIntro}
        more={{ label: t.viewAll, path: pathFor(section, { type: 'toursIndex' }) }}
      >
        <div data-stagger className="swipe-row sm:grid-cols-2 lg:grid-cols-3">
          {tours.slice(0, 6).map((tour) => (
            <TourCard key={tour.id} section={section} tour={tour} />
          ))}
        </div>
      </HomeSection>

      <People section={section} href="#build" />

      {questions.length > 0 && (
        <HomeSection
          title={t.questionsTitle}
          intro={t.questionsIntro}
          more={{ label: t.viewAll, path: pathFor(section, { type: 'guideIndex' }) }}
        >
          <HomeQuestions items={questions} more={t.questionsMore} />
        </HomeSection>
      )}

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
