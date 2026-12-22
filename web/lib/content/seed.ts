import type { Article, Attraction, Category, Destination, Package, Tour } from './types';

/**
 * Placeholder content so the site builds and every page type can be seen. Nothing here is final copy: there are no
 * prices, ratings or ticket prices, because those must come from real data (CLAUDE.md, rule 4). The only facts are
 * the figures in the pyramids article, each covered by a listed source.
 * The API replaces this file.
 */
const DRAFT = '2026-12-22T00:00:00.000Z';
const NOTE_EN = 'Draft text. The final copy is written with the operating partner.';
const NOTE_AR = 'نص مبدئي. النص النهائي يُكتب مع الشركة المنفذة.';

export const destinations: readonly Destination[] = [
  {
    id: 'cairo',
    updatedAt: DRAFT,
    t: {
      en: { slug: 'cairo', name: 'Cairo', title: 'Cairo tours and day trips', intro: NOTE_EN },
      ar: { slug: 'القاهرة', name: 'القاهرة', title: 'رحلات وجولات القاهرة', intro: NOTE_AR },
    },
  },
];

export const categories: readonly Category[] = [
  {
    id: 'pyramids',
    destinationId: 'cairo',
    updatedAt: DRAFT,
    t: {
      en: { slug: 'pyramids-tours', name: 'Pyramids tours', title: 'Giza Pyramids tours from Cairo', intro: NOTE_EN },
      ar: {
        slug: 'جولات-الأهرامات',
        name: 'جولات الأهرامات',
        title: 'جولات أهرامات الجيزة من القاهرة',
        intro: NOTE_AR,
      },
    },
  },
  {
    id: 'day-trips',
    destinationId: 'cairo',
    updatedAt: DRAFT,
    t: {
      en: { slug: 'day-trips', name: 'Day trips', title: 'Day trips from Cairo', intro: NOTE_EN },
      ar: {
        slug: 'رحلات-اليوم-الواحد',
        name: 'رحلات اليوم الواحد',
        title: 'رحلات اليوم الواحد من القاهرة',
        intro: NOTE_AR,
      },
    },
  },
];

export const attractions: readonly Attraction[] = [
  {
    id: 'gem',
    destinationId: 'cairo',
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'grand-egyptian-museum',
        name: 'Grand Egyptian Museum',
        title: 'Grand Egyptian Museum: tickets, hours and how to visit',
        summary: NOTE_EN,
        body: [
          'Ticket prices and opening hours are added here once checked against the official source, with the date of the check.',
        ],
        facts: [],
        faq: [],
      },
      ar: {
        slug: 'المتحف-المصري-الكبير',
        name: 'المتحف المصري الكبير',
        title: 'المتحف المصري الكبير: التذاكر والمواعيد وطريقة الزيارة',
        summary: NOTE_AR,
        body: ['تُضاف أسعار التذاكر والمواعيد هنا بعد مراجعتها من المصدر الرسمي، مع تاريخ المراجعة.'],
        facts: [],
        faq: [],
      },
    },
  },
];

export const tours: readonly Tour[] = [
  {
    id: 'pyramids-gem',
    destinationId: 'cairo',
    categoryIds: ['pyramids'],
    attractionIds: ['gem'],
    durationHours: 8,
    guideLanguages: ['en', 'ar', 'de', 'ru', 'it'],
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'giza-pyramids-grand-egyptian-museum-private-tour',
        title: 'Giza Pyramids and Grand Egyptian Museum private tour',
        summary: NOTE_EN,
        highlights: ['Private guide and car', 'Hotel pickup in Cairo or Giza'],
        itinerary: [
          { name: 'Hotel pickup', description: 'Your guide meets you at your hotel.' },
          { name: 'Giza Pyramids', description: 'Guided visit of the plateau.' },
          { name: 'Grand Egyptian Museum', description: 'Guided visit of the main galleries.' },
          { name: 'Return to your hotel', description: 'Drop-off at your hotel.' },
        ],
        included: ['Private guide', 'Private air-conditioned car', 'Hotel pickup and drop-off'],
        excluded: ['Anything not listed as included'],
        pickup: 'Any hotel in Cairo or Giza.',
        faq: [],
      },
      ar: {
        slug: 'جولة-خاصة-الأهرامات-والمتحف-المصري-الكبير',
        title: 'جولة خاصة: أهرامات الجيزة والمتحف المصري الكبير',
        summary: NOTE_AR,
        highlights: ['مرشد وسيارة خاصة', 'الاستقبال من الفندق في القاهرة أو الجيزة'],
        itinerary: [
          { name: 'الاستقبال من الفندق', description: 'يلتقي بك المرشد في فندقك.' },
          { name: 'أهرامات الجيزة', description: 'جولة مع المرشد في منطقة الأهرامات.' },
          { name: 'المتحف المصري الكبير', description: 'جولة مع المرشد في القاعات الرئيسية.' },
          { name: 'العودة إلى الفندق', description: 'التوصيل إلى فندقك.' },
        ],
        included: ['مرشد خاص', 'سيارة خاصة مكيفة', 'الاستقبال والتوصيل من وإلى الفندق'],
        excluded: ['كل ما لم يُذكر ضمن المشمول'],
        pickup: 'أي فندق في القاهرة أو الجيزة.',
        faq: [],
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
        slug: 'alexandria-day-tour-from-cairo',
        title: 'Alexandria day tour from Cairo',
        summary: NOTE_EN,
        highlights: ['Private guide and car', 'Full day'],
        itinerary: [
          { name: 'Hotel pickup in Cairo', description: 'Drive to Alexandria.' },
          { name: 'Alexandria', description: 'Guided visit of the city.' },
          { name: 'Return to Cairo', description: 'Drop-off at your hotel.' },
        ],
        included: ['Private guide', 'Private air-conditioned car', 'Hotel pickup and drop-off'],
        excluded: ['Anything not listed as included'],
        pickup: 'Any hotel in Cairo or Giza.',
        faq: [],
      },
    },
  },
];

export const articles: readonly Article[] = [
  {
    id: 'gem-what-to-see',
    kind: 'guide',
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
  {
    id: 'how-pyramids-built',
    kind: 'history',
    primaryTourId: 'pyramids-gem',
    author: 'Siyaha editorial team',
    publishedAt: DRAFT,
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'how-were-the-pyramids-built',
        title: 'How were the pyramids built?',
        description:
          'What Egyptologists know about how the pyramids of Giza were built, with sources, and how to see them with a guide.',
        answer: NOTE_EN,
        sections: [
          {
            heading: 'The three pyramids of Giza',
            paragraphs: ['The written explanation is added before this page goes live. The figures below are sourced.'],
            figures: [
              {
                type: 'bars',
                title: 'Original height of each pyramid',
                unit: 'ft',
                items: [
                  { label: 'Khufu (the Great Pyramid)', value: 481 },
                  { label: 'Khafre', value: 471 },
                  { label: 'Menkaure', value: 218 },
                ],
              },
              {
                type: 'timeline',
                title: 'The kings who built them',
                items: [
                  { label: 'Khufu', period: 'c. 2551–2528 BC' },
                  { label: 'Khafre', period: 'c. 2520–2494 BC' },
                  { label: 'Menkaure', period: 'c. 2490–2472 BC' },
                ],
              },
            ],
          },
        ],
        sources: [
          {
            label: 'National Geographic: Standing Tall, Egypt’s Great Pyramids (heights of Khufu and Khafre)',
            url: 'https://www.nationalgeographic.com/history/history-magazine/article/egypt-great-pyramids-giza-plateau',
          },
          {
            label: 'National Geographic: How were the Pyramids of Giza built? (height of Menkaure)',
            url: 'https://www.nationalgeographic.com/archaeology-and-history/archaeology/giza-pyramids/',
          },
          {
            label: 'Live Science: Pyramids of Giza and the Sphinx (reign dates after the Metropolitan Museum of Art)',
            url: 'https://www.livescience.com/22621-pyramids-giza-sphinx.html',
          },
        ],
        faq: [],
      },
      ar: {
        slug: 'كيف-بنيت-الأهرامات',
        title: 'كيف بُنيت الأهرامات؟',
        description: 'ما يعرفه علماء المصريات عن طريقة بناء أهرامات الجيزة، مع المصادر، وكيف تزورها مع مرشد.',
        answer: NOTE_AR,
        sections: [
          {
            heading: 'أهرامات الجيزة الثلاثة',
            paragraphs: ['يُضاف الشرح المكتوب قبل نشر الصفحة. الأرقام في الأشكال التالية موثقة بمصادرها.'],
            figures: [
              {
                type: 'bars',
                title: 'الارتفاع الأصلي لكل هرم',
                unit: 'قدم',
                items: [
                  { label: 'خوفو (الهرم الأكبر)', value: 481 },
                  { label: 'خفرع', value: 471 },
                  { label: 'منكاورع', value: 218 },
                ],
              },
              {
                type: 'timeline',
                title: 'الملوك الذين بنوها',
                items: [
                  { label: 'خوفو', period: 'نحو 2551–2528 ق.م' },
                  { label: 'خفرع', period: 'نحو 2520–2494 ق.م' },
                  { label: 'منكاورع', period: 'نحو 2490–2472 ق.م' },
                ],
              },
            ],
          },
        ],
        sources: [
          {
            label: 'ناشيونال جيوغرافيك: ارتفاع هرمي خوفو وخفرع',
            url: 'https://www.nationalgeographic.com/history/history-magazine/article/egypt-great-pyramids-giza-plateau',
          },
          {
            label: 'ناشيونال جيوغرافيك: ارتفاع هرم منكاورع',
            url: 'https://www.nationalgeographic.com/archaeology-and-history/archaeology/giza-pyramids/',
          },
          {
            label: 'لايف ساينس: سنوات الحكم نقلًا عن متحف المتروبوليتان',
            url: 'https://www.livescience.com/22621-pyramids-giza-sphinx.html',
          },
        ],
        faq: [],
      },
    },
  },
];

export const packages: readonly Package[] = [
  {
    id: 'cairo-4-days',
    destinationId: 'cairo',
    days: 4,
    nights: 3,
    tourIds: ['pyramids-gem', 'alexandria-day'],
    tiers: [{ tier: 'comfort' }, { tier: 'pyramidsView' }, { tier: 'deluxe' }, { tier: 'luxury' }],
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'cairo-4-days',
        title: 'Cairo in 4 days: private package',
        summary: NOTE_EN,
        itinerary: [
          { title: 'Arrival in Cairo', description: 'Airport pickup and transfer to your hotel.' },
          { title: 'Giza Pyramids and Grand Egyptian Museum', description: 'Full day with your private guide.' },
          { title: 'Alexandria', description: 'Day trip from Cairo with your private guide.' },
          { title: 'Departure', description: 'Transfer to Cairo airport.' },
        ],
        included: ['3 nights in the hotel tier you choose', 'Private guide and car on tour days', 'Airport transfers'],
        excluded: ['International flights', 'Anything not listed as included'],
        faq: [],
      },
      ar: {
        slug: 'القاهرة-4-أيام',
        title: 'القاهرة في 4 أيام: برنامج خاص',
        summary: NOTE_AR,
        itinerary: [
          { title: 'الوصول إلى القاهرة', description: 'الاستقبال من المطار والتوصيل إلى الفندق.' },
          { title: 'أهرامات الجيزة والمتحف المصري الكبير', description: 'يوم كامل مع مرشدك الخاص.' },
          { title: 'الإسكندرية', description: 'رحلة يوم واحد من القاهرة مع مرشدك الخاص.' },
          { title: 'المغادرة', description: 'التوصيل إلى مطار القاهرة.' },
        ],
        included: ['3 ليالٍ في فئة الفندق التي تختارها', 'مرشد وسيارة خاصة في أيام الجولات', 'التوصيل من وإلى المطار'],
        excluded: ['الطيران الدولي', 'كل ما لم يُذكر ضمن المشمول'],
        faq: [],
      },
    },
  },
];
