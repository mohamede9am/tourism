import type { Article, SourceLink, Topic } from '../types';
import { airportGuide } from './guide-airport';
import { bestTime } from './guide-best-time';
import { howManyDays } from './guide-days';
import { gemTickets } from './guide-gem-tickets';
import { gizaDay } from './guide-giza';
import { kidsGuide } from './guide-kids';
import { layoverGuide } from './guide-layover';
import { museumsCompared } from './guide-museums';
import { oldCityDay } from './guide-old-city';
import { ramadanGuide } from './guide-ramadan';
import { safetyGuide } from './guide-safety';
import { thingsToDo } from './guide-things-to-do';
import { visaGuide } from './guide-visa';
import { whatToWear } from './guide-what-to-wear';
import { history } from './history';
import { DRAFT } from './shared';

const GEM_SOURCES: readonly SourceLink[] = [
  {
    label: 'Grand Egyptian Museum: official ticketing website (what a visit includes)',
    labelAr: 'المتحف المصري الكبير: الموقع الرسمي للتذاكر (ما تشمله الزيارة)',
    url: 'https://visit-gem.com/en/home',
  },
  {
    label: 'Ancient Egypt magazine (The Past): The Grand Egyptian Museum, the parts of the museum',
    labelAr: 'مجلة Ancient Egypt (The Past): المتحف المصري الكبير، أقسام المتحف',
    url: 'https://the-past.com/feature/the-grand-egyptian-museum/',
  },
  {
    label: 'Ancient Egypt magazine (The Past): Visiting the Main Galleries (Grand Hall, staircase, lift)',
    labelAr: 'مجلة Ancient Egypt (The Past): زيارة القاعات الرئيسية (البهو العظيم، الدرج، المصعد)',
    url: 'https://the-past.com/review/travel/the-grand-egyptian-museum-visiting-the-main-galleries/',
  },
  {
    label: 'World Archaeology (The Past): Grand Egyptian Museum (Khufu’s Boats Museum, time needed)',
    labelAr: 'مجلة World Archaeology (The Past): المتحف المصري الكبير (متحف مراكب خوفو، الوقت اللازم)',
    url: 'https://the-past.com/world-archaeology/135/museum/grand-egyptian-museum/',
  },
  {
    label: 'Wanderlust: The Grand Egyptian Museum is now officially open (the boats found by the Great Pyramid)',
    labelAr: 'واندرلست: افتتاح المتحف المصري الكبير رسميًا (المراكب المكتشفة بجوار الهرم الأكبر)',
    url: 'https://www.wanderlustmagazine.com/?p=84170',
  },
];

const guides: readonly Article[] = [
  {
    id: 'gem-what-to-see',
    kind: 'guide',
    topicIds: ['museums-guide'],
    attractionIds: ['gem'],
    primaryTourId: 'pyramids-gem',
    publishedAt: DRAFT,
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'what-to-see-in-the-grand-egyptian-museum',
        title: 'What to see in the Grand Egyptian Museum',
        description:
          'The parts of the Grand Egyptian Museum in the order you meet them, from the Hanging Obelisk to Tutankhamun and Khufu’s boats, and how to plan the day.',
        answer:
          'The Grand Egyptian Museum has six parts worth knowing before you go: the Hanging Obelisk outside, the Grand Hall with the colossus of Ramesses II, the Grand Staircase, twelve Main Galleries, the Tutankhamun Galleries and the separate Khufu’s Boats Museum. Seeing all of it properly takes more than one day.',
        sections: [
          {
            heading: 'What is in the museum?',
            paragraphs: [
              'The museum calls itself the world’s largest museum dedicated to a single civilisation. It opened in stages and has been fully open since November 2025. A visit covers the Tutankhamun Galleries, the Main Galleries, the Grand Hall, the Grand Staircase, Khufu’s Boats Museum and the gardens outside.',
            ],
            figures: [
              {
                type: 'steps',
                title: 'The museum in the order you meet it',
                items: [
                  { title: 'Hanging Obelisk', text: 'Outside, before the entrance.' },
                  { title: 'Grand Hall', text: 'The atrium, dominated by the standing colossus of Ramesses II.' },
                  { title: 'Grand Staircase', text: 'A display in its own right, lined with large statues.' },
                  { title: 'Main Galleries', text: 'Twelve galleries, reached from the top of the staircase.' },
                  { title: 'Tutankhamun Galleries', text: 'The objects found in his tomb, shown together.' },
                  { title: 'Khufu’s Boats Museum', text: 'A separate building at the back of the museum.' },
                ],
              },
            ],
          },
          {
            heading: 'Where do I start?',
            paragraphs: [
              'In the Grand Hall. Past the entrance, the atrium is dominated by the standing colossus of Ramesses II. From there the Grand Staircase leads up, and the Main Galleries are reached from its top. If stairs are difficult, there is a lift.',
              'Do not hurry the staircase. It is an exhibition area in its own right, lined with large statues, and it ends with a view towards the pyramids.',
            ],
          },
          {
            heading: 'What about Tutankhamun and the boats?',
            paragraphs: [
              'The Tutankhamun Galleries show the objects found in his tomb together. They opened with the full opening of the museum.',
              'Khufu’s Boats Museum is a separate building at the back, on the opposite side from the entrance. It holds the boats that were found sealed in a pit beside the Great Pyramid.',
            ],
          },
          {
            heading: 'How long does it take?',
            paragraphs: [
              'Longer than most visitors plan for. Writers who know the collection report spending two or three full days and still not finishing. If you have one day, or half of one after the pyramids, choose what matters to you before you go in, and let a guide plan the route.',
            ],
          },
          {
            heading: 'What about tickets and opening hours?',
            paragraphs: [
              'They change, so we do not repeat them here. The museum sells tickets on its own website and says that it is the only official place to buy them.',
            ],
          },
        ],
        sources: GEM_SOURCES,
        faq: [
          {
            question: 'Is the Grand Egyptian Museum fully open?',
            answer: 'Yes. It opened in stages and has been fully open since November 2025.',
          },
          {
            question: 'Is Khufu’s boat inside the main building?',
            answer:
              'No. Khufu’s Boats Museum is a separate building at the back of the museum, and your visit includes it.',
          },
        ],
      },
      ar: {
        slug: 'ماذا-ترى-في-المتحف-المصري-الكبير',
        title: 'ماذا ترى في المتحف المصري الكبير؟',
        description:
          'أقسام المتحف المصري الكبير بالترتيب الذي تمر به، من المسلة المعلقة إلى توت عنخ آمون ومراكب خوفو، وكيف ترتب يومك.',
        answer:
          'في المتحف المصري الكبير ستة أقسام يحسن أن تعرفها قبل الزيارة: المسلة المعلقة في الخارج، والبهو العظيم وفيه تمثال رمسيس الثاني، والدرج العظيم، واثنتا عشرة قاعة رئيسية، وقاعات توت عنخ آمون، ومتحف مراكب خوفو المنفصل. ورؤيته كله كما ينبغي تحتاج إلى أكثر من يوم.',
        sections: [
          {
            heading: 'ماذا يضم المتحف؟',
            paragraphs: [
              'يصف المتحف نفسه بأنه أكبر متحف في العالم مخصص لحضارة واحدة. افتُتح على مراحل، وهو مفتوح بالكامل منذ نوفمبر 2025. وتشمل الزيارة قاعات توت عنخ آمون والقاعات الرئيسية والبهو العظيم والدرج العظيم ومتحف مراكب خوفو والحدائق الخارجية.',
            ],
            figures: [
              {
                type: 'steps',
                title: 'المتحف بالترتيب الذي تمر به',
                items: [
                  { title: 'المسلة المعلقة', text: 'في الخارج، قبل المدخل.' },
                  { title: 'البهو العظيم', text: 'يتوسطه تمثال رمسيس الثاني الواقف.' },
                  { title: 'الدرج العظيم', text: 'قاعة عرض قائمة بذاتها، تصطف عليها تماثيل كبيرة.' },
                  { title: 'القاعات الرئيسية', text: 'اثنتا عشرة قاعة، يُدخل إليها من أعلى الدرج.' },
                  { title: 'قاعات توت عنخ آمون', text: 'القطع التي عُثر عليها في مقبرته، معروضة معًا.' },
                  { title: 'متحف مراكب خوفو', text: 'مبنى منفصل في الجهة الخلفية من المتحف.' },
                ],
              },
            ],
          },
          {
            heading: 'من أين أبدأ؟',
            paragraphs: [
              'من البهو العظيم. بعد المدخل يتوسط البهو تمثال رمسيس الثاني الواقف. ومنه يصعد الدرج العظيم، ويُدخل إلى القاعات الرئيسية من أعلاه. وإن كان صعود الدرج صعبًا فهناك مصعد.',
              'لا تتعجل في الدرج. هو قاعة عرض قائمة بذاتها تصطف عليها تماثيل كبيرة، وينتهي بإطلالة نحو الأهرامات.',
            ],
          },
          {
            heading: 'وماذا عن توت عنخ آمون والمراكب؟',
            paragraphs: [
              'تعرض قاعات توت عنخ آمون القطع التي عُثر عليها في مقبرته معًا، وقد فُتحت مع الافتتاح الكامل للمتحف.',
              'أما متحف مراكب خوفو فمبنى منفصل في الخلف، في الجهة المقابلة للمدخل. وفيه المراكب التي عُثر عليها مدفونة في حفرة مغلقة بجوار الهرم الأكبر.',
            ],
          },
          {
            heading: 'كم تستغرق الزيارة؟',
            paragraphs: [
              'أكثر مما يخطط له أغلب الزوار. يذكر كتّاب يعرفون المقتنيات أنهم قضوا يومين أو ثلاثة أيام كاملة ولم ينتهوا. فإن كان لديك يوم واحد، أو نصف يوم بعد الأهرامات، فاختر ما يهمك قبل الدخول، ودع المرشد يرتب المسار.',
            ],
          },
          {
            heading: 'وماذا عن التذاكر والمواعيد؟',
            paragraphs: [
              'تتغير، ولذلك لا نكررها هنا. يبيع المتحف التذاكر عبر موقعه، ويذكر أنه الجهة الرسمية الوحيدة لشرائها.',
            ],
          },
        ],
        sources: GEM_SOURCES,
        faq: [
          {
            question: 'هل المتحف المصري الكبير مفتوح بالكامل؟',
            answer: 'نعم. افتُتح على مراحل، وهو مفتوح بالكامل منذ نوفمبر 2025.',
          },
          {
            question: 'هل مركب خوفو داخل المبنى الرئيسي؟',
            answer: 'لا. متحف مراكب خوفو مبنى منفصل في الجهة الخلفية من المتحف، وتشمله الزيارة.',
          },
        ],
      },
    },
  },
];

type TopicWords = [slug: string, name: string, title: string, intro: string];

export const articles: readonly Article[] = [
  ...history,
  ...guides,
  howManyDays,
  oldCityDay,
  gizaDay,
  gemTickets,
  bestTime,
  thingsToDo,
  safetyGuide,
  visaGuide,
  museumsCompared,
  ramadanGuide,
  whatToWear,
  airportGuide,
  layoverGuide,
  kidsGuide,
];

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
      'Who built the pyramids, how and why: articles on the pyramids of Giza, Saqqara and Dahshur, each with its sources.',
    ],
    [
      'الأهرامات',
      'الأهرامات',
      'تاريخ الأهرامات',
      'من بنى الأهرامات وكيف ولماذا: مقالات عن أهرامات الجيزة وسقارة ودهشور، كل مقال بمصادره.',
    ],
  ),
  topic(
    'history:ancient-egypt-history',
    [
      'ancient-egypt',
      'Ancient Egypt',
      'History of ancient Egypt',
      'The ages of ancient Egypt and how its dates are known, as a frame for the pyramids, the kings and the museums.',
    ],
    [
      'مصر-القديمة',
      'مصر القديمة',
      'تاريخ مصر القديمة',
      'عصور مصر القديمة وكيف تُعرف تواريخها، إطارًا لفهم الأهرامات والملوك والمتاحف.',
    ],
  ),
  topic(
    'history:islamic-cairo-history',
    [
      'islamic-cairo',
      'Islamic Cairo',
      'History of Islamic Cairo',
      'A thousand years of Cairo: its founders, its Citadel, its mosques and its markets, in articles that list their sources.',
    ],
    [
      'القاهرة-الإسلامية',
      'القاهرة الإسلامية',
      'تاريخ القاهرة الإسلامية',
      'ألف سنة من تاريخ القاهرة: مؤسسوها وقلعتها ومساجدها وأسواقها، في مقالات تذكر مصادرها.',
    ],
  ),
  topic(
    'history:islamic-figures',
    [
      'people-of-islamic-history',
      'People of Islamic history',
      'People of Islamic history: their lives and what they left',
      'The lives of the men and women who shaped Islamic history, told with dates and sources, and tied to the places you can still stand in.',
    ],
    [
      'أعلام-التاريخ-الإسلامي',
      'أعلام التاريخ الإسلامي',
      'أعلام التاريخ الإسلامي: سِيَرهم وما تركوه',
      'سِيَر من صنعوا التاريخ الإسلامي، بالتواريخ والمصادر، مع ربطها بالأماكن التي ما زلت تستطيع أن تقف فيها.',
    ],
  ),
  topic(
    'history:seerah',
    [
      'the-prophets-life-and-battles',
      'The Prophet’s life and battles',
      'The life of the Prophet and his battles, one by one',
      'The battles of the Prophet, peace be upon him, told one by one: what led to each, how the day went and what followed, with dates, maps and sources. No picture shows a person.',
    ],
    [
      'السيرة-والغزوات',
      'السيرة والغزوات',
      'السيرة النبوية والغزوات: غزوة غزوة',
      'غزوات النبي صلى الله عليه وسلم واحدة واحدة: ما سبق كل غزوة، وكيف جرى يومها، وما تلاها، بالتواريخ والخرائط والمصادر. ولا تظهر في الصور أي شخصيات.',
    ],
  ),
  topic(
    'history:religious-landmarks',
    [
      'religious-landmarks',
      'Religious landmarks',
      'Religious landmarks of Egypt and the Arab world',
      'Mosques, churches and synagogues that carry centuries of faith: when each was built, by whom and what to look for, with sources.',
    ],
    [
      'المعالم-الدينية',
      'المعالم الدينية',
      'المعالم الدينية في مصر والوطن العربي',
      'مساجد وكنائس ومعابد تحمل قرونًا من الإيمان: متى بُني كل منها، ومن بناه، وما الذي تبحث عنه فيه، بالمصادر.',
    ],
  ),
  topic(
    'history:coptic-cairo-history',
    [
      'coptic-cairo',
      'Coptic Cairo',
      'History of Coptic Cairo',
      'The oldest part of the city: the Roman fortress, the churches, the museum and the synagogue, in articles that list their sources.',
    ],
    [
      'القاهرة-القبطية',
      'القاهرة القبطية',
      'تاريخ القاهرة القبطية',
      'أقدم جزء في المدينة: الحصن الروماني والكنائس والمتحف والمعبد، في مقالات تذكر مصادرها.',
    ],
  ),
  topic(
    'guide:planning-guide',
    [
      'planning',
      'Planning',
      'Planning a trip to Cairo',
      'How long to stay, what to see first and how to split your days in Cairo, based on the tours we run.',
    ],
    [
      'التخطيط',
      'التخطيط',
      'التخطيط لرحلة القاهرة',
      'كم تبقى، وبماذا تبدأ، وكيف تقسم أيامك في القاهرة، بناءً على الجولات التي ننظمها.',
    ],
  ),
  topic(
    'guide:museums-guide',
    [
      'museums',
      'Museums',
      'Guides to Cairo’s museums',
      'How to plan a museum visit in Cairo: what each museum holds, where to start and how much time it takes.',
    ],
    [
      'المتاحف',
      'المتاحف',
      'أدلة متاحف القاهرة',
      'كيف تخطط لزيارة متاحف القاهرة: ماذا يضم كل متحف، ومن أين تبدأ، وكم تحتاج من الوقت.',
    ],
  ),
];
