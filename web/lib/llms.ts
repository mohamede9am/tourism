import { absoluteUrl, pathFor, type LlmsGroup, type Route, type SectionCode } from '@siyaha/seo-core';
import { audioCopy } from './audio/copy';
import { audioRoute, listAudioStops } from './audio/repository';
import {
  listArticles,
  listAttractions,
  listDestinations,
  listItineraries,
  listMapThemes,
  listPackages,
  listTopics,
  listTours,
} from './content/repository';
import { dictionary } from './i18n';
import { siteUrl } from './site';

interface Entry {
  readonly title: string;
  readonly route: Route;
  readonly note?: string;
}

const group = (section: SectionCode, title: string, entries: readonly Entry[]): LlmsGroup => ({
  title,
  links: entries.map((entry) => ({
    title: entry.title,
    url: absoluteUrl(siteUrl(), pathFor(section, entry.route)),
    ...(entry.note ? { note: entry.note } : {}),
  })),
});

const articleEntries = (section: SectionCode, kind: 'guide' | 'history'): Entry[] =>
  listArticles(section, kind).map((item) => ({
    title: item.text.title,
    route: { type: kind === 'guide' ? 'guideArticle' : 'historyArticle', slug: item.text.slug },
  }));

const topicEntries = (section: SectionCode, kind: 'guide' | 'history'): Entry[] =>
  listTopics(section, kind).map((item) => ({
    title: item.text.title,
    route:
      kind === 'guide'
        ? { type: 'guideTopic', topic: item.text.slug }
        : { type: 'historyTopic', topic: item.text.slug },
  }));

const planningGroups = (section: SectionCode): LlmsGroup[] => {
  const t = dictionary(section);
  return [
    group(section, t.map, [
      { title: t.mapTitle, route: { type: 'mapIndex' } },
      ...listMapThemes(section).map((item): Entry => ({
        title: item.text.title,
        route: { type: 'mapTheme', slug: item.text.slug },
      })),
    ]),
    group(section, t.planTrip, [
      { title: t.planTitle, route: { type: 'planYourTrip' }, note: t.planIntro },
      { title: t.itinerariesTitle, route: { type: 'itinerariesIndex' } },
      ...listItineraries(section).map((item): Entry => ({
        title: item.text.title,
        route: { type: 'itinerary', slug: item.text.slug },
      })),
      { title: t.faq, route: { type: 'static', page: 'faq' } },
      { title: t.aboutUs, route: { type: 'static', page: 'about' } },
    ]),
  ];
};

/** The link groups of llms.txt for one section. Empty groups are left out. */
export const llmsGroups = (section: SectionCode): LlmsGroup[] => {
  const t = dictionary(section);
  return [
    group(
      section,
      'Destinations',
      listDestinations(section).map((item) => ({
        title: item.text.title,
        route: { type: 'destination', destination: item.text.slug },
      })),
    ),
    group(
      section,
      t.tours,
      listTours(section).map((item) => ({
        title: item.text.title,
        route: { type: 'tour', slug: item.text.slug },
        note: `${item.durationHours} ${t.hours}`,
      })),
    ),
    group(
      section,
      t.packages,
      listPackages(section).map((item) => ({
        title: item.text.title,
        route: { type: 'package', slug: item.text.slug },
        note: `${item.days} ${t.days}`,
      })),
    ),
    group(
      section,
      t.attractions,
      listAttractions(section).map((item) => ({
        title: item.text.title,
        route: { type: 'attraction', slug: item.text.slug },
      })),
    ),
    group(section, t.guide, [...topicEntries(section, 'guide'), ...articleEntries(section, 'guide')]),
    group(section, t.history, [...topicEntries(section, 'history'), ...articleEntries(section, 'history')]),
    group(
      section,
      audioCopy(section).name,
      listAudioStops(section).map((item) => ({ title: item.text.title, route: audioRoute(item.text.slug) })),
    ),
    ...planningGroups(section),
  ].filter((item) => item.links.length > 0);
};
