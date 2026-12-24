import type { Attraction, Category, Destination, MapTheme, SourceLink } from '../types';
import type { PlaceText } from './place-kit';
import { PLACE_PAGES } from './place-pages';
import { DRAFT } from './shared';

export const destinations: readonly Destination[] = [
  {
    id: 'cairo',
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'cairo',
        name: 'Cairo',
        title: 'Visit Cairo: tours, places to see and day trips',
        intro:
          'Private tours of Cairo and Giza with your own guide and car: the pyramids, the museums, the old city, and day trips out of town. Every tour page shows the day hour by hour and the route on a map.',
      },
      ar: {
        slug: 'القاهرة',
        name: 'القاهرة',
        title: 'زيارة القاهرة: الجولات والمعالم ورحلات اليوم الواحد',
        intro:
          'جولات خاصة في القاهرة والجيزة مع مرشدك وسيارتك: الأهرامات والمتاحف والمدينة القديمة ورحلات اليوم الواحد خارجها. كل صفحة جولة تعرض اليوم ساعة بساعة والمسار على الخريطة.',
      },
    },
  },
];

type CategoryWords = [slug: string, name: string, title: string, intro: string];

const category = (id: string, en: CategoryWords, ar: CategoryWords): Category => ({
  id,
  destinationId: 'cairo',
  updatedAt: DRAFT,
  t: {
    en: { slug: en[0], name: en[1], title: en[2], intro: en[3] },
    ar: { slug: ar[0], name: ar[1], title: ar[2], intro: ar[3] },
  },
});

export const categories: readonly Category[] = [
  category(
    'pyramids',
    [
      'pyramids-tours',
      'Pyramids tours',
      'Pyramids tours from Cairo: Giza, Saqqara and Dahshur',
      'Private tours of the pyramid fields, from Giza to Saqqara and Dahshur, with a guide who explains what you are looking at.',
    ],
    [
      'جولات-الأهرامات',
      'جولات الأهرامات',
      'جولات أهرامات الجيزة من القاهرة',
      'جولات خاصة في حقول الأهرامات، من الجيزة إلى سقارة ودهشور، مع مرشد يشرح لك ما تراه.',
    ],
  ),
  category(
    'museums',
    [
      'museum-tours',
      'Museum tours',
      'Cairo museum tours with a private guide',
      'Cairo’s museums are large. A private guide chooses the route, tells the story behind each piece and keeps the day at your pace.',
    ],
    [
      'جولات-المتاحف',
      'جولات المتاحف',
      'جولات متاحف القاهرة مع مرشد خاص',
      'متاحف القاهرة واسعة. المرشد الخاص يختار المسار ويحكي قصة كل قطعة ويجعل اليوم على وتيرتك.',
    ],
  ),
  category(
    'old-city',
    [
      'islamic-and-coptic-cairo-tours',
      'Islamic and Coptic Cairo',
      'Islamic and Coptic Cairo tours',
      'The old city on foot and by car with your own guide: churches, a synagogue, mosques, the Citadel and the bazaar.',
    ],
    [
      'جولات-القاهرة-الإسلامية-والقبطية',
      'القاهرة الإسلامية والقبطية',
      'جولات القاهرة الإسلامية والقبطية',
      'المدينة القديمة سيرًا وبالسيارة مع مرشدك الخاص: الكنائس والمعبد والمساجد والقلعة والسوق.',
    ],
  ),
  category(
    'day-trips',
    [
      'day-trips',
      'Day trips',
      'Day tours from Cairo: private day trips',
      'Full days out of Cairo and back with your own guide and car, starting and ending at your hotel.',
    ],
    [
      'رحلات-اليوم-الواحد',
      'رحلات اليوم الواحد',
      'رحلات اليوم الواحد من القاهرة',
      'أيام كاملة خارج القاهرة والعودة إليها مع مرشدك وسيارتك الخاصة، تبدأ من فندقك وتنتهي عنده.',
    ],
  ),
];

const theme = (
  id: string,
  en: [slug: string, name: string, title: string, intro: string],
  ar: typeof en,
): MapTheme => ({
  id,
  updatedAt: DRAFT,
  t: {
    en: { slug: en[0], name: en[1], title: en[2], intro: en[3] },
    ar: { slug: ar[0], name: ar[1], title: ar[2], intro: ar[3] },
  },
});

export const mapThemes: readonly MapTheme[] = [
  theme(
    'pharaonic',
    [
      'pyramids-and-ancient-egypt',
      'Pyramids and ancient Egypt',
      'Pyramids map: Giza, Saqqara, Dahshur and Memphis',
      'The pyramid fields run along the west bank of the Nile, from Giza in the north to Dahshur in the south. This map shows where each site is and which tours visit it.',
    ],
    [
      'الأهرامات-ومصر-القديمة',
      'الأهرامات ومصر القديمة',
      'خريطة الأهرامات: الجيزة وسقارة ودهشور وممفيس',
      'تمتد حقول الأهرامات على الضفة الغربية للنيل، من الجيزة شمالًا إلى دهشور جنوبًا. توضح هذه الخريطة موقع كل منطقة والجولات التي تزورها.',
    ],
  ),
  theme(
    'islamic',
    [
      'islamic-cairo',
      'Islamic Cairo',
      'Map of Islamic Cairo: mosques, Citadel and bazaar',
      'The mosques, the Citadel and the old bazaar of Historic Cairo sit close together on the east side of the city. This map shows where they are and how a day there fits together.',
    ],
    [
      'القاهرة-الإسلامية',
      'القاهرة الإسلامية',
      'خريطة القاهرة الإسلامية: المساجد والقلعة والسوق',
      'تتقارب مساجد القاهرة التاريخية وقلعتها وسوقها القديم في شرق المدينة. توضح هذه الخريطة مواقعها وكيف تجتمع في يوم واحد.',
    ],
  ),
  theme(
    'old-cairo',
    [
      'coptic-cairo',
      'Coptic Cairo',
      'Map of Coptic Cairo: church, museum and synagogue',
      'Old Cairo keeps a church, a museum and a synagogue within a few minutes’ walk of each other. This map shows where they are.',
    ],
    [
      'القاهرة-القبطية',
      'القاهرة القبطية',
      'خريطة القاهرة القبطية: الكنيسة والمتحف والمعبد',
      'تضم مصر القديمة كنيسة ومتحفًا ومعبدًا على بعد دقائق سيرًا بعضها من بعض. توضح هذه الخريطة مواقعها.',
    ],
  ),
  theme(
    'museums',
    [
      'cairo-museums',
      'Museums',
      'Map of Cairo museums',
      'Cairo’s main museums are spread across the city, from Giza to the city centre and Old Cairo. This map helps you see which ones fit in the same day.',
    ],
    [
      'متاحف-القاهرة',
      'المتاحف',
      'خريطة متاحف القاهرة',
      'تتوزع متاحف القاهرة الرئيسية بين الجيزة ووسط المدينة ومصر القديمة. تساعدك هذه الخريطة على معرفة ما يمكن جمعه في يوم واحد.',
    ],
  ),
];

const MEMPHIS: readonly SourceLink[] = [
  {
    label: 'UNESCO World Heritage Centre: Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur',
    labelAr: 'مركز التراث العالمي باليونسكو: ممفيس ومقبرتها، حقول الأهرامات من الجيزة إلى دهشور',
    url: 'https://whc.unesco.org/en/list/86',
  },
];
const HISTORIC_CAIRO: readonly SourceLink[] = [
  {
    label: 'UNESCO World Heritage Centre: Historic Cairo',
    labelAr: 'مركز التراث العالمي باليونسكو: القاهرة التاريخية',
    url: 'https://whc.unesco.org/en/list/89',
  },
];
const CAIRO_MUSEUMS: readonly SourceLink[] = [
  {
    label: 'Cairo Governorate official portal: Museums',
    labelAr: 'بوابة محافظة القاهرة: المتاحف',
    url: 'https://cairo.gov.eg/en/tourism/tourism-destinations/cultural/museums/',
  },
];
const CAIRO_RELIGIOUS_COMPLEX: readonly SourceLink[] = [
  {
    label: 'Cairo Governorate official portal: Religions Complex',
    labelAr: 'بوابة محافظة القاهرة: مجمع الأديان',
    url: 'https://www.cairo.gov.eg/en/tourism/tourism-destinations/cultural/religious-complex/',
  },
];
const HANGING_CHURCH: readonly SourceLink[] = [
  {
    label: 'Ministry of Tourism and Antiquities: The Hanging Church',
    labelAr: 'وزارة السياحة والآثار: الكنيسة المعلقة',
    url: 'https://egymonuments.gov.eg/en/monuments/the-hanging-church',
  },
];
const GEM_OFFICIAL: readonly SourceLink[] = [
  {
    label: 'Grand Egyptian Museum: official ticketing website',
    labelAr: 'المتحف المصري الكبير: الموقع الرسمي للتذاكر',
    url: 'https://tickets.gem.eg/',
  },
];

const IN_MEMPHIS_EN = 'It is part of the UNESCO World Heritage property “Memphis and its Necropolis”.';
const IN_MEMPHIS_AR = 'وهي جزء من موقع التراث العالمي لليونسكو «ممفيس ومقبرتها».';
const IN_HISTORIC_EN = 'It stands in Historic Cairo, a UNESCO World Heritage property since 1979.';
const IN_HISTORIC_AR = 'ويقع في القاهرة التاريخية، المسجلة في قائمة التراث العالمي لليونسكو منذ 1979.';

interface PlaceInput {
  readonly id: string;
  /** Latitude and longitude. To be checked against OpenStreetMap before launch. */
  readonly at: readonly [number, number];
  readonly themes: readonly string[];
  readonly sources: readonly SourceLink[];
  /** Places that stand inside this one: their tours pass through it. */
  readonly holds?: readonly string[];
  readonly en: readonly [slug: string, name: string, summary: string];
  readonly ar: readonly [slug: string, name: string, summary: string];
}

const longText = (page: PlaceText) => ({
  title: page.title,
  body: page.body,
  facts: page.facts.map(([label, value]) => ({ label, value })),
  sections: page.sections,
  faq: page.faq.map(([question, answer]) => ({ question, answer })),
});

/** The page's own sources first, then the place's, each link once. */
const allSources = (first: readonly SourceLink[], rest: readonly SourceLink[]): readonly SourceLink[] =>
  [...first, ...rest].filter((source, index, list) => list.findIndex((item) => item.url === source.url) === index);

/** A site is its point on the map and its short summary here, joined to its long text in `place-pages*.ts`. */
const place = (input: PlaceInput): Attraction => {
  const page = PLACE_PAGES[input.id];
  if (!page) throw new Error(`The place "${input.id}" has no page text in place-pages`);
  const sources = allSources(page.sources, input.sources);
  return {
    id: input.id,
    destinationId: 'cairo',
    latitude: input.at[0],
    longitude: input.at[1],
    themeIds: input.themes,
    sources: { en: sources, ar: sources },
    ...(input.holds ? { holds: input.holds } : {}),
    ...(page.verified ? { verified: page.verified } : {}),
    updatedAt: DRAFT,
    t: {
      en: { slug: input.en[0], name: input.en[1], summary: input.en[2], ...longText(page.en) },
      ar: { slug: input.ar[0], name: input.ar[1], summary: input.ar[2], ...longText(page.ar) },
    },
  };
};

export const attractions: readonly Attraction[] = [
  place({
    id: 'giza-pyramids',
    at: [29.9773, 31.1325],
    themes: ['pharaonic'],
    sources: MEMPHIS,
    en: [
      'giza-pyramids',
      'Giza Pyramids',
      `The three great pyramids on the Giza plateau, west of Cairo. They are part of the UNESCO World Heritage property “Memphis and its Necropolis”.`,
    ],
    ar: ['أهرامات-الجيزة', 'أهرامات الجيزة', `الأهرامات الثلاثة الكبرى على هضبة الجيزة غرب القاهرة. ${IN_MEMPHIS_AR}`],
  }),
  place({
    id: 'sphinx',
    at: [29.9753, 31.1376],
    themes: ['pharaonic'],
    sources: MEMPHIS,
    en: [
      'great-sphinx-of-giza',
      'Great Sphinx of Giza',
      `The Sphinx sits below the pyramids on the Giza plateau. ${IN_MEMPHIS_EN}`,
    ],
    ar: ['أبو-الهول', 'أبو الهول', `يقع أبو الهول أسفل الأهرامات على هضبة الجيزة. ${IN_MEMPHIS_AR}`],
  }),
  place({
    id: 'gem',
    at: [29.9945, 31.1195],
    themes: ['pharaonic', 'museums'],
    sources: GEM_OFFICIAL,
    en: [
      'grand-egyptian-museum',
      'Grand Egyptian Museum',
      'The museum of ancient Egyptian civilisation near the Giza pyramids, home to the Tutankhamun Galleries and Khufu’s Boats Museum.',
    ],
    ar: [
      'المتحف-المصري-الكبير',
      'المتحف المصري الكبير',
      'متحف الحضارة المصرية القديمة قرب أهرامات الجيزة، ويضم قاعات توت عنخ آمون ومتحف مراكب خوفو.',
    ],
  }),
  place({
    id: 'saqqara',
    at: [29.8713, 31.2165],
    themes: ['pharaonic'],
    sources: MEMPHIS,
    en: ['saqqara', 'Saqqara', `The necropolis south of Giza, known for the Step Pyramid. ${IN_MEMPHIS_EN}`],
    ar: ['سقارة', 'سقارة', `الجبانة الواقعة جنوب الجيزة، وتشتهر بالهرم المدرج. ${IN_MEMPHIS_AR}`],
  }),
  place({
    id: 'dahshur',
    at: [29.8086, 31.2061],
    themes: ['pharaonic'],
    sources: MEMPHIS,
    en: [
      'dahshur',
      'Dahshur',
      `The southern end of the pyramid fields, with the Bent Pyramid and the Red Pyramid. ${IN_MEMPHIS_EN}`,
    ],
    ar: ['دهشور', 'دهشور', `الطرف الجنوبي لحقول الأهرامات، وفيها الهرم المنحني والهرم الأحمر. ${IN_MEMPHIS_AR}`],
  }),
  place({
    id: 'memphis',
    at: [29.8494, 31.255],
    themes: ['pharaonic', 'museums'],
    sources: MEMPHIS,
    en: [
      'memphis',
      'Memphis',
      `The site of ancient Egypt’s capital, now an open-air museum at Mit Rahina. ${IN_MEMPHIS_EN}`,
    ],
    ar: ['ممفيس', 'ممفيس', `موقع عاصمة مصر القديمة، وهو اليوم متحف مفتوح في ميت رهينة. ${IN_MEMPHIS_AR}`],
  }),
  place({
    id: 'egyptian-museum',
    at: [30.0478, 31.2336],
    themes: ['museums'],
    sources: CAIRO_MUSEUMS,
    en: [
      'egyptian-museum-cairo',
      'Egyptian Museum in Tahrir',
      'The Egyptian Museum on the northern side of Tahrir Square in downtown Cairo.',
    ],
    ar: [
      'المتحف-المصري-بالتحرير',
      'المتحف المصري بالتحرير',
      'المتحف المصري في الجهة الشمالية من ميدان التحرير بوسط القاهرة.',
    ],
  }),
  place({
    id: 'nmec',
    at: [30.0086, 31.2483],
    themes: ['museums'],
    sources: CAIRO_MUSEUMS,
    en: [
      'national-museum-of-egyptian-civilization',
      'National Museum of Egyptian Civilization',
      'The museum in Fustat, in Old Cairo, dedicated to the whole of Egyptian civilisation.',
    ],
    ar: [
      'المتحف-القومي-للحضارة-المصرية',
      'المتحف القومي للحضارة المصرية',
      'متحف في الفسطاط بمصر القديمة مخصص للحضارة المصرية كلها.',
    ],
  }),
  place({
    id: 'citadel',
    at: [30.0299, 31.2611],
    themes: ['islamic'],
    sources: HISTORIC_CAIRO,
    en: ['cairo-citadel', 'Cairo Citadel', `The hilltop fortress overlooking the old city. ${IN_HISTORIC_EN}`],
    ar: ['قلعة-صلاح-الدين', 'قلعة صلاح الدين', `القلعة المطلة على المدينة القديمة من أعلى التل. ${IN_HISTORIC_AR}`],
  }),
  place({
    id: 'sultan-hassan',
    at: [30.0321, 31.2567],
    themes: ['islamic'],
    sources: HISTORIC_CAIRO,
    en: [
      'sultan-hassan-mosque',
      'Mosque-Madrasa of Sultan Hassan',
      `The mosque and school at the foot of the Citadel. ${IN_HISTORIC_EN}`,
    ],
    ar: ['مسجد-السلطان-حسن', 'مسجد ومدرسة السلطان حسن', `المسجد والمدرسة عند سفح القلعة. ${IN_HISTORIC_AR}`],
  }),
  place({
    id: 'ibn-tulun',
    at: [30.0287, 31.2494],
    themes: ['islamic'],
    sources: HISTORIC_CAIRO,
    en: [
      'ibn-tulun-mosque',
      'Mosque of Ibn Tulun',
      `One of the oldest mosques in Cairo, built around a wide courtyard. ${IN_HISTORIC_EN}`,
    ],
    ar: ['جامع-ابن-طولون', 'جامع ابن طولون', `من أقدم مساجد القاهرة، مبني حول صحن واسع. ${IN_HISTORIC_AR}`],
  }),
  place({
    id: 'al-azhar',
    at: [30.0457, 31.2627],
    themes: ['islamic'],
    sources: HISTORIC_CAIRO,
    en: [
      'al-azhar-mosque',
      'Al-Azhar Mosque',
      `The mosque at the heart of the old city, beside Khan el-Khalili. ${IN_HISTORIC_EN}`,
    ],
    ar: ['الجامع-الأزهر', 'الجامع الأزهر', `الجامع القائم في قلب المدينة القديمة بجوار خان الخليلي. ${IN_HISTORIC_AR}`],
  }),
  place({
    id: 'khan-el-khalili',
    at: [30.0477, 31.2622],
    themes: ['islamic'],
    sources: HISTORIC_CAIRO,
    en: [
      'khan-el-khalili',
      'Khan el-Khalili',
      `The old bazaar of Cairo, with its lanes of workshops, shops and cafes. ${IN_HISTORIC_EN}`,
    ],
    ar: ['خان-الخليلي', 'خان الخليلي', `سوق القاهرة القديم بأزقته وورشه ومحاله ومقاهيه. ${IN_HISTORIC_AR}`],
  }),
  place({
    id: 'babylon-fortress',
    at: [30.0061, 31.2301],
    themes: ['old-cairo'],
    sources: CAIRO_RELIGIOUS_COMPLEX,
    holds: ['hanging-church', 'coptic-museum'],
    en: [
      'babylon-fortress',
      'Babylon Fortress',
      'The Roman fortress that Coptic Cairo grew inside and around, on the east bank of the Nile.',
    ],
    ar: [
      'حصن-بابليون',
      'حصن بابليون',
      'الحصن الروماني الذي نشأت القاهرة القبطية داخله وحوله، على الضفة الشرقية للنيل.',
    ],
  }),
  place({
    id: 'hanging-church',
    at: [30.0053, 31.2302],
    themes: ['old-cairo'],
    sources: HANGING_CHURCH,
    en: [
      'hanging-church',
      'Hanging Church',
      'The Coptic church in Old Cairo, built over the ruins of the Roman fort and close to the Coptic Museum.',
    ],
    ar: [
      'الكنيسة-المعلقة',
      'الكنيسة المعلقة',
      'الكنيسة القبطية في مصر القديمة، المبنية فوق أطلال الحصن الروماني وبالقرب من المتحف القبطي.',
    ],
  }),
  place({
    id: 'coptic-museum',
    at: [30.006, 31.2305],
    themes: ['old-cairo', 'museums'],
    sources: CAIRO_RELIGIOUS_COMPLEX,
    en: [
      'coptic-museum',
      'Coptic Museum',
      'The museum of Coptic antiquities inside the walls of the Babylon Fortress in Old Cairo, established in 1910.',
    ],
    ar: [
      'المتحف-القبطي',
      'المتحف القبطي',
      'متحف الآثار القبطية داخل أسوار حصن بابليون في مصر القديمة، وقد أُنشئ عام 1910.',
    ],
  }),
  place({
    id: 'ben-ezra',
    at: [30.0059, 31.2312],
    themes: ['old-cairo'],
    sources: CAIRO_RELIGIOUS_COMPLEX,
    en: [
      'ben-ezra-synagogue',
      'Ben Ezra Synagogue',
      'The synagogue in Old Cairo, at the end of the area of the Coptic churches.',
    ],
    ar: ['معبد-بن-عزرا', 'معبد بن عزرا', 'المعبد اليهودي في مصر القديمة، في نهاية منطقة الكنائس القبطية.'],
  }),
  place({
    id: 'al-hussein-mosque',
    at: [30.0478, 31.2631],
    themes: ['islamic'],
    sources: HISTORIC_CAIRO,
    en: [
      'al-hussein-mosque',
      'Al-Hussein Mosque',
      `The mosque and shrine beside Khan el-Khalili, named after the grandson of the Prophet ﷺ. ${IN_HISTORIC_EN}`,
    ],
    ar: ['مسجد-الحسين', 'مسجد الحسين', `المسجد والمشهد الحسيني بجوار خان الخليلي. ${IN_HISTORIC_AR}`],
  }),
  place({
    id: 'al-azhar-park',
    at: [30.0405, 31.2646],
    themes: ['islamic'],
    sources: [],
    en: [
      'al-azhar-park',
      'Al-Azhar Park',
      'The green hill above the old city, with fountains, a stretch of Saladin’s wall and the widest view of the Citadel.',
    ],
    ar: [
      'حديقة-الأزهر',
      'حديقة الأزهر',
      'التل الأخضر فوق القاهرة القديمة، بنوافيره وجزء من سور صلاح الدين وأوسع مشهد للقلعة.',
    ],
  }),
  place({
    id: 'cairo-tower',
    at: [30.0458, 31.2244],
    themes: [],
    sources: [],
    en: [
      'cairo-tower',
      'Cairo Tower',
      'The 187-metre tower on Gezira island, shaped like a lotus stem, with the whole city around it.',
    ],
    ar: [
      'برج-القاهرة',
      'برج القاهرة',
      'برج ارتفاعه 187 مترًا في الجزيرة وسط النيل على شكل ساق اللوتس، والمدينة كلها حوله.',
    ],
  }),
];
