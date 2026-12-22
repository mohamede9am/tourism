import type { Article, Topic } from '../types';
import { history } from './history';
import { DRAFT, NOTE_EN } from './shared';

const guides: readonly Article[] = [
  {
    id: 'gem-what-to-see',
    kind: 'guide',
    topicIds: ['museums-guide'],
    primaryTourId: 'pyramids-gem',
    author: 'Siyaha editorial team',
    publishedAt: DRAFT,
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'what-to-see-in-the-grand-egyptian-museum',
        title: 'What to see in the Grand Egyptian Museum',
        description:
          'A visitor guide to the Grand Egyptian Museum: how to plan the visit and how a private guide changes the day.',
        answer: NOTE_EN,
        sections: [
          {
            heading: 'Planning the visit',
            paragraphs: ['The article body is written and sourced before this page goes live.'],
          },
        ],
        sources: [],
        faq: [],
      },
    },
  },
];

type TopicWords = [slug: string, name: string, title: string, intro: string];

export const articles: readonly Article[] = [...history, ...guides];

const topic = (key: `${Topic['kind']}:${string}`, en: TopicWords, ar: TopicWords): Topic => ({
  id: key.slice(key.indexOf(':') + 1),
  kind: key.startsWith('history') ? 'history' : 'guide',
  updatedAt: DRAFT,
  t: {
    en: { slug: en[0], name: en[1], title: en[2], intro: en[3] },
    ar: { slug: ar[0], name: ar[1], title: ar[2], intro: ar[3] },
  },
});

/** A topic gets a page only once an article is filed under it. */
export const topics: readonly Topic[] = [
  topic(
    'history:pyramids-age',
    [
      'pyramids',
      'The pyramids',
      'History of the pyramids',
      'Who built the pyramids, how and why, explained with sources.',
    ],
    ['الأهرامات', 'الأهرامات', 'تاريخ الأهرامات', 'من بنى الأهرامات وكيف ولماذا، بشرح موثق بالمصادر.'],
  ),
  topic(
    'history:islamic-cairo-history',
    [
      'islamic-cairo',
      'Islamic Cairo',
      'History of Islamic Cairo',
      'The city’s mosques, rulers and markets, explained with sources.',
    ],
    [
      'القاهرة-الإسلامية',
      'القاهرة الإسلامية',
      'تاريخ القاهرة الإسلامية',
      'مساجد المدينة وحكامها وأسواقها، بشرح موثق بالمصادر.',
    ],
  ),
  topic(
    'guide:museums-guide',
    ['museums', 'Museums', 'Guides to Cairo’s museums', 'How to plan a museum visit in Cairo and what to look for.'],
    ['المتاحف', 'المتاحف', 'أدلة متاحف القاهرة', 'كيف تخطط لزيارة متاحف القاهرة وما الذي تبحث عنه.'],
  ),
];
