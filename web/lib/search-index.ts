import { pathFor, type SectionCode } from '@siyaha/seo-core';
import { listArticles, listAttractions, listItineraries, listPackages, listTours } from './content/repository';
import { audioRoute, listAudioStops } from './audio/repository';
import type { SearchEntry } from './search';

/** Everything a visitor can look for, in one section's language. Built on the server and sent with the search page. */
export const searchIndex = (section: SectionCode): SearchEntry[] => [
  ...listTours(section).map((item): SearchEntry => ({
    kind: 'tour',
    title: item.text.title,
    note: item.text.summary,
    path: pathFor(section, { type: 'tour', slug: item.text.slug }),
  })),
  ...listPackages(section).map((item): SearchEntry => ({
    kind: 'package',
    title: item.text.title,
    note: item.text.summary,
    path: pathFor(section, { type: 'package', slug: item.text.slug }),
  })),
  ...listItineraries(section).map((item): SearchEntry => ({
    kind: 'itinerary',
    title: item.text.title,
    note: item.text.intro,
    path: pathFor(section, { type: 'itinerary', slug: item.text.slug }),
  })),
  ...listAttractions(section).map((item): SearchEntry => ({
    kind: 'attraction',
    title: item.text.name,
    note: item.text.summary,
    path: pathFor(section, { type: 'attraction', slug: item.text.slug }),
  })),
  ...listAudioStops(section).map((item): SearchEntry => ({
    kind: 'article',
    title: item.text.title,
    note: item.text.description,
    path: pathFor(section, audioRoute(item.text.slug)),
  })),
  ...(['guide', 'history'] as const).flatMap((kind) =>
    listArticles(section, kind).map((item): SearchEntry => ({
      kind: 'article',
      title: item.text.title,
      note: item.text.description,
      text: [...item.text.sections.map((part) => part.heading), ...item.text.faq.map((entry) => entry.question)].join(
        ' ',
      ),
      path: pathFor(section, { type: kind === 'guide' ? 'guideArticle' : 'historyArticle', slug: item.text.slug }),
    })),
  ),
];
