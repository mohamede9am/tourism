import { HeroSlides } from '@/components/home/hero-slides';
import { TimeExplorer } from '@/components/history/time-explorer';
import type { Metadata } from 'next';
import { SECTIONS, absoluteUrl, pathFor, webSite } from '@siyaha/seo-core';
import { TourCard } from '@/components/blocks';
import { DayPreview } from '@/components/home/day-preview';
import { HeroActions, HomeSection, HowItWorks, LinkCards } from '@/components/home/sections';
import { PageShell } from '@/components/page-shell';
import { JsonLd } from '@/components/seo';
import { brandName } from '@/components/site';
import { listArticles, listItineraries, listMapThemes, listTours } from '@/lib/content/repository';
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

/** The home page shows a few articles of each kind; the index pages hold the rest. */
const HOME_ARTICLES = 4;

export default async function HomePage({ params }: Props) {
  const section = requireSection((await params).section);
  const t = dictionary(section);
  const tours = listTours(section);
  const featured = tours.find((tour) => tour.text.itinerary.some((stop) => stop.time));
  const maps = listMapThemes(section).map((theme) => ({
    key: theme.id,
    title: theme.text.name,
    note: theme.text.intro,
    path: pathFor(section, { type: 'mapTheme', slug: theme.text.slug }),
  }));
  const plans = listItineraries(section).map((item) => ({
    key: item.id,
    title: item.text.title,
    note: item.text.intro,
    path: pathFor(section, { type: 'itinerary', slug: item.text.slug }),
  }));
  const cards = (kind: 'history' | 'guide') =>
    listArticles(section, kind)
      .slice(0, HOME_ARTICLES)
      .map((item) => ({
        key: item.id,
        title: item.text.title,
        note: item.text.description,
        path: pathFor(section, { type: kind === 'guide' ? 'guideArticle' : 'historyArticle', slug: item.text.slug }),
      }));
  const history = cards('history');
  const guides = cards('guide');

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
        title={t.itinerariesTitle}
        intro={t.itinerariesIntro}
        more={{ label: t.viewAll, path: pathFor(section, { type: 'itinerariesIndex' }) }}
      >
        <LinkCards items={plans} />
      </HomeSection>

      <HomeSection
        title={t.mapHomeTitle}
        intro={t.mapIntro}
        more={{ label: t.mapTitle, path: pathFor(section, { type: 'mapIndex' }) }}
      >
        <LinkCards items={maps} />
      </HomeSection>

      {guides.length > 0 && (
        <HomeSection
          title={t.guide}
          intro={t.guideIntro}
          more={{ label: t.viewAll, path: pathFor(section, { type: 'guideIndex' }) }}
        >
          <LinkCards items={guides} />
        </HomeSection>
      )}

      {history.length > 0 && (
        <HomeSection
          title={t.history}
          intro={t.historyHomeIntro}
          more={{ label: t.viewAll, path: pathFor(section, { type: 'historyIndex' }) }}
        >
          <TimeExplorer section={section} level="h3" />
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
