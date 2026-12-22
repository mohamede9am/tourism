import type { ItineraryStop, Tour, TourText } from '../types';
import { DRAFT } from './shared';

type Stop = readonly [time: string, minutes: number, kind: NonNullable<ItineraryStop['kind']>, attractionId: string];

/** The schedule is the same in every language; only the words change. */
const itinerary = (stops: readonly Stop[], words: readonly (readonly [name: string, description: string])[]) =>
  stops.map(([time, minutes, kind, attractionId], index): ItineraryStop => {
    const [name, description] = words[index] ?? ['', ''];
    return {
      time,
      kind,
      name,
      description,
      ...(minutes > 0 ? { minutes } : {}),
      ...(attractionId ? { attractionId } : {}),
    };
  });

const COMMON_EN = {
  included: ['Private guide', 'Private air-conditioned car', 'Hotel pickup and drop-off'],
  excluded: ['Anything not listed as included'],
  pickup: 'Any hotel in Cairo or Giza.',
  faq: [],
} satisfies Omit<TourText, 'slug' | 'title' | 'summary' | 'highlights' | 'itinerary'>;
const COMMON_AR = {
  included: ['مرشد خاص', 'سيارة خاصة مكيفة', 'الاستقبال والتوصيل من وإلى الفندق'],
  excluded: ['كل ما لم يُذكر ضمن المشمول'],
  pickup: 'أي فندق في القاهرة أو الجيزة.',
  faq: [],
} satisfies Omit<TourText, 'slug' | 'title' | 'summary' | 'highlights' | 'itinerary'>;

const PICKUP_EN = ['Hotel pickup', 'Your guide meets you in the hotel lobby.'] as const;
const PICKUP_AR = ['الاستقبال من الفندق', 'يلتقي بك المرشد في بهو الفندق.'] as const;
const LUNCH_EN = ['Lunch break', 'A stop at a local restaurant.'] as const;
const LUNCH_AR = ['استراحة الغداء', 'توقف في مطعم محلي.'] as const;
const RETURN_EN = ['Return to your hotel', 'Drop-off at your hotel.'] as const;
const RETURN_AR = ['العودة إلى الفندق', 'التوصيل إلى فندقك.'] as const;

const PYRAMIDS_GEM: readonly Stop[] = [
  ['08:00', 0, 'pickup', ''],
  ['08:45', 150, 'visit', 'giza-pyramids'],
  ['11:15', 30, 'visit', 'sphinx'],
  ['12:15', 60, 'meal', ''],
  ['13:30', 150, 'visit', 'gem'],
  ['16:00', 0, 'dropoff', ''],
];
const PYRAMID_FIELDS: readonly Stop[] = [
  ['08:00', 0, 'pickup', ''],
  ['09:00', 60, 'visit', 'dahshur'],
  ['10:30', 120, 'visit', 'saqqara'],
  ['12:45', 45, 'visit', 'memphis'],
  ['13:45', 60, 'meal', ''],
  ['15:00', 0, 'dropoff', ''],
];
const OLD_CITY: readonly Stop[] = [
  ['09:00', 0, 'pickup', ''],
  ['09:30', 45, 'visit', 'hanging-church'],
  ['10:15', 30, 'visit', 'ben-ezra'],
  ['10:45', 45, 'visit', 'coptic-museum'],
  ['12:00', 75, 'visit', 'citadel'],
  ['13:30', 60, 'meal', ''],
  ['14:45', 45, 'visit', 'sultan-hassan'],
  ['15:45', 30, 'visit', 'al-azhar'],
  ['16:15', 60, 'visit', 'khan-el-khalili'],
  ['17:30', 0, 'dropoff', ''],
];
const MUSEUMS: readonly Stop[] = [
  ['09:00', 0, 'pickup', ''],
  ['09:30', 150, 'visit', 'egyptian-museum'],
  ['12:15', 60, 'meal', ''],
  ['13:30', 120, 'visit', 'nmec'],
  ['15:45', 0, 'dropoff', ''],
];

export const tours: readonly Tour[] = [
  {
    id: 'pyramids-gem',
    destinationId: 'cairo',
    categoryIds: ['pyramids', 'museums'],
    attractionIds: ['giza-pyramids', 'sphinx', 'gem'],
    durationHours: 8,
    guideLanguages: ['en', 'ar', 'de', 'ru', 'it'],
    updatedAt: DRAFT,
    t: {
      en: {
        ...COMMON_EN,
        slug: 'giza-pyramids-grand-egyptian-museum-private-tour',
        summary:
          'A full day on the Giza plateau with your own guide and car: the three pyramids, the Sphinx, and then the Grand Egyptian Museum, where what you saw outside starts to make sense.',
        metaDescription:
          'Private pyramids and Grand Egyptian Museum tour from Cairo with your own guide and car: the three pyramids, the Sphinx, then the museum, hour by hour.',
        title: 'Pyramids and Grand Egyptian Museum tour from Cairo',
        highlights: [
          'The three pyramids and the Sphinx with a private guide',
          'The Grand Egyptian Museum the same day',
        ],
        itinerary: itinerary(PYRAMIDS_GEM, [
          PICKUP_EN,
          ['Giza Pyramids', 'Guided visit of the plateau and the three pyramids.'],
          ['Great Sphinx', 'A walk down to the Sphinx with your guide.'],
          LUNCH_EN,
          ['Grand Egyptian Museum', 'Guided visit of the main galleries.'],
          RETURN_EN,
        ]),
      },
      ar: {
        ...COMMON_AR,
        slug: 'جولة-خاصة-الأهرامات-والمتحف-المصري-الكبير',
        summary:
          'يوم كامل في هضبة الجيزة مع مرشدك وسيارتك الخاصة: الأهرامات الثلاثة وأبو الهول، ثم المتحف المصري الكبير حيث يكتمل فهم ما رأيته في الخارج.',
        title: 'جولة خاصة: أهرامات الجيزة والمتحف المصري الكبير',
        highlights: ['الأهرامات الثلاثة وأبو الهول مع مرشد خاص', 'المتحف المصري الكبير في اليوم نفسه'],
        itinerary: itinerary(PYRAMIDS_GEM, [
          PICKUP_AR,
          ['أهرامات الجيزة', 'جولة مع المرشد في الهضبة وبين الأهرامات الثلاثة.'],
          ['أبو الهول', 'نزول إلى أبو الهول مع المرشد.'],
          LUNCH_AR,
          ['المتحف المصري الكبير', 'جولة مع المرشد في القاعات الرئيسية.'],
          RETURN_AR,
        ]),
      },
    },
  },
  {
    id: 'pyramid-fields',
    destinationId: 'cairo',
    categoryIds: ['pyramids'],
    attractionIds: ['dahshur', 'saqqara', 'memphis'],
    durationHours: 7,
    guideLanguages: ['en', 'ar', 'de', 'ru', 'it'],
    updatedAt: DRAFT,
    t: {
      en: {
        ...COMMON_EN,
        slug: 'saqqara-memphis-dahshur-private-tour',
        summary:
          'The pyramids before the pyramids. A day south of Giza with your own guide, following the shape of the pyramid from the Step Pyramid at Saqqara to the Bent and Red pyramids at Dahshur, with a stop at Memphis.',
        metaDescription:
          'Private day tour from Cairo to Saqqara, Memphis and Dahshur with your own guide: the Step Pyramid, the Bent and Red pyramids, and ancient Memphis.',
        title: 'Saqqara, Memphis and Dahshur day tour from Cairo',
        highlights: ['The pyramid fields south of Giza in one day', 'Quieter sites with a private guide'],
        itinerary: itinerary(PYRAMID_FIELDS, [
          PICKUP_EN,
          ['Dahshur', 'The Bent Pyramid and the Red Pyramid.'],
          ['Saqqara', 'The Step Pyramid and the tombs around it.'],
          ['Memphis', 'The open-air museum at Mit Rahina.'],
          LUNCH_EN,
          RETURN_EN,
        ]),
      },
      ar: {
        ...COMMON_AR,
        slug: 'جولة-خاصة-سقارة-وممفيس-ودهشور',
        summary:
          'الأهرامات التي سبقت أهرامات الجيزة. يوم جنوب الجيزة مع مرشدك الخاص، تتتبع فيه شكل الهرم من الهرم المدرج في سقارة إلى الهرم المنحني والهرم الأحمر في دهشور، مع توقف في ممفيس.',
        metaDescription:
          'جولة خاصة ليوم واحد من القاهرة إلى سقارة وممفيس ودهشور مع مرشدك: الهرم المدرج، والهرم المنحني والهرم الأحمر، وممفيس القديمة.',
        title: 'جولة خاصة: سقارة وممفيس ودهشور',
        highlights: ['حقول الأهرامات جنوب الجيزة في يوم واحد', 'مواقع أهدأ مع مرشد خاص'],
        itinerary: itinerary(PYRAMID_FIELDS, [
          PICKUP_AR,
          ['دهشور', 'الهرم المنحني والهرم الأحمر.'],
          ['سقارة', 'الهرم المدرج والمقابر المحيطة به.'],
          ['ممفيس', 'المتحف المفتوح في ميت رهينة.'],
          LUNCH_AR,
          RETURN_AR,
        ]),
      },
    },
  },
  {
    id: 'old-city',
    destinationId: 'cairo',
    categoryIds: ['old-city'],
    attractionIds: [
      'hanging-church',
      'ben-ezra',
      'coptic-museum',
      'citadel',
      'sultan-hassan',
      'al-azhar',
      'khan-el-khalili',
    ],
    durationHours: 9,
    guideLanguages: ['en', 'ar', 'de', 'ru', 'it'],
    updatedAt: DRAFT,
    t: {
      en: {
        ...COMMON_EN,
        slug: 'islamic-and-coptic-cairo-private-tour',
        summary:
          'The old city in one day with your own guide: the church, synagogue and museum of Old Cairo in the morning, then the Citadel, the great mosques and the lanes of Khan el-Khalili.',
        metaDescription:
          'Private tour of Islamic and Coptic Cairo in one day: the Hanging Church, the Citadel, the great mosques and Khan el-Khalili, with your own guide.',
        title: 'Islamic and Coptic Cairo private tour',
        highlights: ['Old Cairo’s church, synagogue and museum', 'The Citadel, the great mosques and Khan el-Khalili'],
        itinerary: itinerary(OLD_CITY, [
          PICKUP_EN,
          ['Hanging Church', 'Guided visit of the church.'],
          ['Ben Ezra Synagogue', 'A short visit with your guide.'],
          ['Coptic Museum', 'Guided visit of the collection.'],
          ['Cairo Citadel', 'The fortress and the view over the old city.'],
          LUNCH_EN,
          ['Mosque-Madrasa of Sultan Hassan', 'Guided visit below the Citadel.'],
          ['Al-Azhar Mosque', 'A visit to the mosque in the heart of the old city.'],
          ['Khan el-Khalili', 'Free time in the bazaar with your guide nearby.'],
          RETURN_EN,
        ]),
      },
      ar: {
        ...COMMON_AR,
        slug: 'جولة-خاصة-القاهرة-الإسلامية-والقبطية',
        summary:
          'المدينة القديمة في يوم واحد مع مرشدك الخاص: كنيسة مصر القديمة ومعبدها ومتحفها صباحًا، ثم القلعة والمساجد الكبرى وأزقة خان الخليلي.',
        title: 'جولة خاصة: القاهرة الإسلامية والقبطية',
        highlights: ['كنيسة مصر القديمة ومعبدها ومتحفها', 'القلعة والمساجد الكبرى وخان الخليلي'],
        itinerary: itinerary(OLD_CITY, [
          PICKUP_AR,
          ['الكنيسة المعلقة', 'جولة مع المرشد داخل الكنيسة.'],
          ['معبد بن عزرا', 'زيارة قصيرة مع المرشد.'],
          ['المتحف القبطي', 'جولة مع المرشد بين المقتنيات.'],
          ['قلعة صلاح الدين', 'القلعة والإطلالة على المدينة القديمة.'],
          LUNCH_AR,
          ['مسجد ومدرسة السلطان حسن', 'جولة مع المرشد أسفل القلعة.'],
          ['الجامع الأزهر', 'زيارة الجامع في قلب المدينة القديمة.'],
          ['خان الخليلي', 'وقت حر في السوق والمرشد قريب منك.'],
          RETURN_AR,
        ]),
      },
    },
  },
  {
    id: 'museums-day',
    destinationId: 'cairo',
    categoryIds: ['museums'],
    attractionIds: ['egyptian-museum', 'nmec'],
    durationHours: 7,
    guideLanguages: ['en', 'ar', 'de', 'ru', 'it'],
    updatedAt: DRAFT,
    t: {
      en: {
        ...COMMON_EN,
        slug: 'egyptian-museum-and-civilization-museum-private-tour',
        summary:
          'Two museums with a guide who tells you what you are looking at and why it matters: the Egyptian Museum in Tahrir in the morning, the National Museum of Egyptian Civilization after lunch.',
        metaDescription:
          'Private tour of the Egyptian Museum in Tahrir and the National Museum of Egyptian Civilization in one day, with a guide who explains what you see.',
        title: 'Egyptian Museum and Civilization Museum private tour',
        highlights: ['Two museums with a guide who explains what you are looking at', 'A day mostly indoors'],
        itinerary: itinerary(MUSEUMS, [
          PICKUP_EN,
          ['Egyptian Museum in Tahrir', 'Guided visit of the main halls.'],
          LUNCH_EN,
          ['National Museum of Egyptian Civilization', 'Guided visit of the galleries.'],
          RETURN_EN,
        ]),
      },
      ar: {
        ...COMMON_AR,
        slug: 'جولة-خاصة-المتحف-المصري-ومتحف-الحضارة',
        summary:
          'متحفان مع مرشد يشرح لك ما تراه ولماذا يهم: المتحف المصري بالتحرير صباحًا، والمتحف القومي للحضارة المصرية بعد الغداء.',
        title: 'جولة خاصة: المتحف المصري ومتحف الحضارة',
        highlights: ['متحفان مع مرشد يشرح لك ما تراه', 'يوم أغلبه في أماكن مغلقة'],
        itinerary: itinerary(MUSEUMS, [
          PICKUP_AR,
          ['المتحف المصري بالتحرير', 'جولة مع المرشد في القاعات الرئيسية.'],
          LUNCH_AR,
          ['المتحف القومي للحضارة المصرية', 'جولة مع المرشد في القاعات.'],
          RETURN_AR,
        ]),
      },
    },
  },
  {
    id: 'alexandria-day',
    destinationId: 'cairo',
    categoryIds: ['day-trips'],
    attractionIds: [],
    durationHours: 12,
    guideLanguages: ['en', 'ar'],
    updatedAt: DRAFT,
    t: {
      en: {
        ...COMMON_EN,
        slug: 'alexandria-day-tour-from-cairo',
        summary:
          'A long day out of Cairo and back, with your own guide and car: the drive to the Mediterranean, the city of Alexandria, and your hotel again in the evening.',
        title: 'Alexandria day tour from Cairo',
        highlights: ['Private guide and car', 'Full day'],
        itinerary: [
          { kind: 'pickup', name: 'Hotel pickup in Cairo', description: 'Drive to Alexandria.' },
          { kind: 'visit', name: 'Alexandria', description: 'Guided visit of the city.' },
          { kind: 'dropoff', name: 'Return to Cairo', description: 'Drop-off at your hotel.' },
        ],
      },
      ar: {
        ...COMMON_AR,
        slug: 'رحلة-الإسكندرية-من-القاهرة',
        summary:
          'يوم طويل خارج القاهرة والعودة إليها، مع مرشدك وسيارتك الخاصة: الطريق إلى البحر المتوسط، ثم مدينة الإسكندرية، والعودة إلى فندقك مساءً.',
        title: 'رحلة يوم واحد إلى الإسكندرية من القاهرة',
        highlights: ['مرشد وسيارة خاصة', 'يوم كامل'],
        itinerary: [
          { kind: 'pickup', name: 'الاستقبال من الفندق في القاهرة', description: 'الانطلاق إلى الإسكندرية.' },
          { kind: 'visit', name: 'الإسكندرية', description: 'جولة مع المرشد في المدينة.' },
          { kind: 'dropoff', name: 'العودة إلى القاهرة', description: 'التوصيل إلى فندقك.' },
        ],
      },
    },
  },
];
