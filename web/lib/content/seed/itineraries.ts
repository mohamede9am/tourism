import type { Itinerary } from '../types';
import { DRAFT } from './shared';

/**
 * Suggested plans built only from the tours we run. The order is editorial: the pyramids and the Grand Egyptian Museum
 * first, the old city second, the older pyramid fields third.
 */
export const itineraries: readonly Itinerary[] = [
  {
    id: 'cairo-1-day',
    updatedAt: DRAFT,
    dayTourIds: ['pyramids-gem'],
    t: {
      en: {
        slug: 'one-day-in-cairo',
        name: '1 day',
        title: 'One day in Cairo: what to see',
        intro:
          'With a single day in Cairo, spend it at the Giza pyramids and the Grand Egyptian Museum. This is the day, stop by stop, with its route on the map.',
      },
      ar: {
        slug: 'يوم-واحد-في-القاهرة',
        name: 'يوم واحد',
        title: 'يوم واحد في القاهرة: ماذا ترى؟',
        intro:
          'إذا كان لديك يوم واحد في القاهرة فاقضه في أهرامات الجيزة والمتحف المصري الكبير. هذا هو اليوم محطة بمحطة، ومساره على الخريطة.',
      },
    },
  },
  {
    id: 'cairo-2-days',
    updatedAt: DRAFT,
    dayTourIds: ['pyramids-gem', 'old-city'],
    t: {
      en: {
        slug: 'two-days-in-cairo',
        name: '2 days',
        title: 'Two days in Cairo: a day-by-day plan',
        intro:
          'Two days cover the two sides of Cairo: ancient Egypt at Giza on the first day, and the old Islamic and Coptic city on the second. Each day is shown with its stops and its map.',
      },
      ar: {
        slug: 'يومان-في-القاهرة',
        name: 'يومان',
        title: 'يومان في القاهرة: خطة يوم بيوم',
        intro:
          'يومان يغطيان وجهي القاهرة: مصر القديمة في الجيزة في اليوم الأول، والمدينة الإسلامية والقبطية في اليوم الثاني. كل يوم معروض بمحطاته وخريطته.',
      },
    },
  },
  {
    id: 'cairo-3-days',
    updatedAt: DRAFT,
    dayTourIds: ['pyramids-gem', 'old-city', 'pyramid-fields'],
    t: {
      en: {
        slug: 'three-days-in-cairo',
        name: '3 days',
        title: 'Three days in Cairo: a day-by-day plan',
        intro:
          'Three days add the older pyramid fields south of Giza to the two classic days. Each day is one private tour, shown with its stops and its route on the map.',
      },
      ar: {
        slug: 'ثلاثة-أيام-في-القاهرة',
        name: '3 أيام',
        title: 'ثلاثة أيام في القاهرة: خطة يوم بيوم',
        intro:
          'ثلاثة أيام تضيف إلى اليومين الأساسيين حقول الأهرامات الأقدم جنوب الجيزة. كل يوم جولة خاصة واحدة، معروضة بمحطاتها ومسارها على الخريطة.',
      },
    },
  },
  {
    id: 'cairo-4-days',
    updatedAt: DRAFT,
    dayTourIds: ['pyramids-gem', 'old-city', 'pyramid-fields', 'museums-day'],
    t: {
      en: {
        slug: 'four-days-in-cairo',
        name: '4 days',
        title: 'Four days in Cairo: a day-by-day itinerary',
        intro:
          'Four days leave room for the museums in the city after the three classic days: the Egyptian Museum in Tahrir and the National Museum of Egyptian Civilization. Each day is one private tour, shown with its stops and its route on the map.',
      },
      ar: {
        slug: 'أربعة-أيام-في-القاهرة',
        name: '4 أيام',
        title: 'برنامج سياحي في القاهرة 4 أيام: خطة يوم بيوم',
        intro:
          'أربعة أيام تتسع لمتاحف المدينة بعد الأيام الثلاثة الأساسية: المتحف المصري بالتحرير والمتحف القومي للحضارة المصرية. كل يوم جولة خاصة واحدة، معروضة بمحطاتها ومسارها على الخريطة.',
      },
    },
  },
  {
    id: 'cairo-5-days',
    updatedAt: DRAFT,
    dayTourIds: ['pyramids-gem', 'old-city', 'pyramid-fields', 'museums-day', 'alexandria-day'],
    t: {
      en: {
        slug: 'five-days-in-cairo',
        name: '5 days',
        title: 'Five days in Cairo: a day-by-day itinerary with Alexandria',
        intro:
          'Five days cover Cairo and a day out of it: the pyramids, the old city, the older pyramid fields, the museums and Alexandria. Each day is one private tour, shown with its stops.',
      },
      ar: {
        slug: 'خمسة-أيام-في-القاهرة',
        name: '5 أيام',
        title: 'برنامج سياحي في القاهرة 5 أيام مع يوم في الإسكندرية',
        intro:
          'خمسة أيام تغطي القاهرة ويومًا خارجها: الأهرامات، والمدينة القديمة، وحقول الأهرامات الأقدم، والمتاحف، والإسكندرية. كل يوم جولة خاصة واحدة معروضة بمحطاتها.',
      },
    },
  },
];
