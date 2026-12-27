import type { Package } from '../types';
import { DRAFT } from './shared';

export const packages: readonly Package[] = [
  {
    id: 'cairo-4-days',
    destinationId: 'cairo',
    days: 4,
    nights: 3,
    tourIds: ['pyramids-gem', 'old-city'],
    dayTourIds: [null, 'pyramids-gem', 'old-city', null],
    // From the package prices of competing companies; the other hotels are priced when asked for.
    tiers: [
      { tier: 'comfort', fromPriceMinor: 54900 },
      { tier: 'pyramidsView' },
      { tier: 'deluxe' },
      { tier: 'luxury' },
    ],
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'cairo-4-days',
        title: 'Cairo in 4 days: private package',
        summary:
          'Four days in Cairo with everything arranged: your hotel at the level you choose, airport transfers, and two full days with your own guide, one at the pyramids and the Grand Egyptian Museum and one in the old city.',
        metaDescription:
          'Cairo tour package for 4 days: hotel at the level you choose, airport transfers, and two full days with a private guide at the pyramids and the old city.',
        itinerary: [
          { title: 'Arrival in Cairo', description: 'Airport pickup and transfer to your hotel.' },
          { title: 'Giza Pyramids and Grand Egyptian Museum', description: 'Full day with your private guide.' },
          { title: 'Islamic and Coptic Cairo', description: 'The old city with your private guide.' },
          { title: 'Departure', description: 'Transfer to Cairo airport.' },
        ],
        included: ['3 nights in the hotel tier you choose', 'Private guide and car on tour days', 'Airport transfers'],
        excluded: ['International flights', 'Anything not listed as included'],
        faq: [],
      },
      ar: {
        slug: 'القاهرة-4-أيام',
        title: 'القاهرة في 4 أيام: برنامج خاص',
        summary:
          'أربعة أيام في القاهرة وكل شيء مرتب: فندقك بالمستوى الذي تختاره، والتوصيل من وإلى المطار، ويومان كاملان مع مرشدك الخاص، يوم للأهرامات والمتحف المصري الكبير ويوم للمدينة القديمة.',
        metaDescription:
          'باقة القاهرة 4 أيام: فندق بالمستوى الذي تختاره، وتوصيل المطار، ويومان كاملان مع مرشد خاص في الأهرامات والمدينة القديمة.',
        itinerary: [
          { title: 'الوصول إلى القاهرة', description: 'الاستقبال من المطار والتوصيل إلى الفندق.' },
          { title: 'أهرامات الجيزة والمتحف المصري الكبير', description: 'يوم كامل مع مرشدك الخاص.' },
          { title: 'القاهرة الإسلامية والقبطية', description: 'المدينة القديمة مع مرشدك الخاص.' },
          { title: 'المغادرة', description: 'التوصيل إلى مطار القاهرة.' },
        ],
        included: ['3 ليالٍ في فئة الفندق التي تختارها', 'مرشد وسيارة خاصة في أيام الجولات', 'التوصيل من وإلى المطار'],
        excluded: ['الطيران الدولي', 'كل ما لم يُذكر ضمن المشمول'],
        faq: [],
      },
    },
  },
];
