import {
  CAIRO_GOV_RELIGIONS,
  CNN_BEN_EZRA,
  EGYMON_COPTIC_MUSEUM,
  EGYMON_COPTIC_OPENING,
  EGYMON_HANGING,
  IDAHO_CAIRO,
  JNS_BEN_EZRA,
  LP_GEM,
  MIT_FUSTAT,
  NATGEO_GENIZA,
  PAST_GEM,
} from './history/sources';
import { BY_MINISTRY, src } from './place-kit';
import type { PlacePage } from './place-kit';

const MINISTRY_EGYPTIAN_MUSEUM = src(
  'Ministry of Tourism and Antiquities: The Egyptian Museum (hours, last ticket, its masterpieces, today’s prices)',
  'وزارة السياحة والآثار: المتحف المصري (المواعيد، آخر تذكرة، أهم القطع، والأسعار الحالية)',
  'https://egymonuments.gov.eg/museums/egyptian-museum',
);
const CAIRO_GOV_EGYPTIAN_MUSEUM = src(
  'Cairo Governorate official portal: The Egyptian Museum (cornerstone in 1897, opened 15 November 1902)',
  'البوابة الرسمية لمحافظة القاهرة: المتحف المصري (حجر الأساس 1897، والافتتاح في 15 نوفمبر 1902)',
  'https://cairo.gov.eg/en/Culture/Pages/Cairo-Museums-details.aspx?ID=3',
);
const CAIRO_GOV_EGYPTIAN_MUSEUM_PLACE = src(
  'Cairo Governorate official portal: The Egyptian Museum (north of Tahrir Square, near Sadat metro station)',
  'البوابة الرسمية لمحافظة القاهرة: المتحف المصري (شمال ميدان التحرير قرب محطة مترو السادات)',
  'https://cairo.gov.eg/en/culture/cultural-destinations/cairo-museums/the-egyptian-museum/',
);
const NPR_PARADE = src(
  'NPR: Royal mummies paraded through Cairo in museum move (3 April 2021; 18 kings and 4 queens)',
  'الإذاعة الوطنية الأمريكية NPR: موكب المومياوات الملكية في القاهرة (3 أبريل 2021؛ 18 ملكًا و4 ملكات)',
  'https://www.npr.org/2021/04/03/984145643/royal-mummies-paraded-through-downtown-cairo-in-museum-move',
);
const XINHUA_MUMMIES_HALL = src(
  'Xinhua: Egypt opens the Royal Mummies Hall to visitors (18 April 2021; beneath the main hall; 20 on display)',
  'شينخوا: مصر تفتح قاعة المومياوات الملكية للزوار (18 أبريل 2021؛ أسفل القاعة الرئيسية؛ 20 مومياء معروضة)',
  'https://en.people.cn/n3/2021/0419/c90000-9840419.html',
);
const MINISTRY_NMEC = src(
  'Ministry of Tourism and Antiquities: National Museum of Egyptian Civilization (hours, visitor rules, prices)',
  'وزارة السياحة والآثار: المتحف القومي للحضارة المصرية (المواعيد، قواعد الزيارة، والأسعار)',
  'https://egymonuments.gov.eg/museums/national-museum-of-egyptian-civilization-nmec/',
);
const MINISTRY_COPTIC_VISIT = src(
  'Ministry of Tourism and Antiquities: The Coptic Museum, Visit (hours, last ticket, halls, today’s prices)',
  'وزارة السياحة والآثار: المتحف القبطي، الزيارة (المواعيد، آخر تذكرة، القاعات، والأسعار الحالية)',
  'https://egymonuments.gov.eg/subportals-group/coptic-museum/coptic-museum-1-visit/',
);
const MINISTRY_COPTIC_ABOUT = src(
  'Ministry of Tourism and Antiquities: The Coptic Museum, About us (about 16,000 pieces; state property in 1931)',
  'وزارة السياحة والآثار: المتحف القبطي، عن المتحف (نحو 16 ألف قطعة؛ ضمه إلى أملاك الدولة عام 1931)',
  'https://egymonuments.gov.eg/subportals-group/coptic-museum/coptic-museum-1-about-us',
);
const MINISTRY_BEN_EZRA = src(
  'Ministry of Tourism and Antiquities: Ben ‘Ezra Synagogue (the oldest in Egypt; its geniza; opening hours)',
  'وزارة السياحة والآثار: معبد بن عزرا (أقدم معبد يهودي في مصر؛ الجنيزة؛ المواعيد)',
  'https://egymonuments.gov.eg/monuments/ben-ezra-synagogue/',
);

/** The museums of the city, and the three sights of Coptic Cairo. */
export const MUSEUM_PAGES: Readonly<Record<string, PlacePage>> = {
  'egyptian-museum': {
    sources: [
      MINISTRY_EGYPTIAN_MUSEUM,
      CAIRO_GOV_EGYPTIAN_MUSEUM,
      CAIRO_GOV_EGYPTIAN_MUSEUM_PLACE,
      NPR_PARADE,
      PAST_GEM,
      LP_GEM,
    ],
    verified: BY_MINISTRY,
    en: {
      title: 'Egyptian Museum in Cairo: hours, tickets, what to see',
      body: [
        'The Egyptian Museum on Tahrir Square is the oldest archaeological museum in the Middle East. Its building was designed by the French architect Marcel Dourgnon, who won an international competition in 1895, and it opened on 15 November 1902.',
        'It holds the largest collection of Pharaonic antiquities in the world, from the Predynastic period to the Greco-Roman era. Two famous groups of objects have moved out: the royal mummies went to the National Museum of Egyptian Civilization in 2021, and the objects from Tutankhamun’s tomb are now shown together at the Grand Egyptian Museum.',
      ],
      facts: [
        ['Opened', '15 November 1902'],
        ['Architect', 'Marcel Dourgnon'],
        ['Where', 'North side of Tahrir Square, near Sadat metro station'],
        ['Open', 'Every day, 9:00 AM to 5:00 PM'],
        ['Ticket window closes', '4:00 PM'],
      ],
      sections: [
        {
          heading: 'What should you see in the Egyptian Museum?',
          paragraphs: [
            'The Ministry of Tourism and Antiquities names these among its masterpieces: the Narmer Palette, the statues of the pyramid builders Khufu, Khafre and Menkaure, the complete burials of Yuya and Thuya and of Psusennes I, and the treasures of Tanis.',
            'If you have been to Giza, start with the three statues: these are the kings whose pyramids you stood in front of. The ages they belong to are set out in [[article:ancient-egypt-in-one-page|ancient Egypt on one page]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'From an architects’ competition to a museum that shares its treasures',
              items: [
                { label: 'Marcel Dourgnon wins the competition', period: '1895' },
                { label: 'Cornerstone laid', period: '1897' },
                { label: 'The museum opens', period: '1902', note: '15 November' },
                { label: 'Royal mummies move to the Civilization Museum', period: '2021' },
                { label: 'Tutankhamun Galleries open in Giza', period: '2025' },
              ],
            },
          ],
        },
        {
          heading: 'What are the Egyptian Museum opening hours and tickets?',
          paragraphs: [
            'It is open every day from 9:00 AM to 5:00 PM, and the ticket window closes at 4:00 PM, according to the Ministry’s page, read on 23 December 2026. In Ramadan it closes an hour earlier.',
            'Tickets are priced by nationality, with a student rate, and an audio tour is sold separately. Taking photos with a phone is free; filming video in the galleries needs a paid ticket. Today’s prices are on the Ministry’s page, the first source below.',
          ],
        },
        {
          heading: 'Egyptian Museum or Grand Egyptian Museum?',
          paragraphs: [
            'They are two museums at opposite ends of the city. The Egyptian Museum is the historic one, downtown. [[attraction:gem|The Grand Egyptian Museum]] is the new one beside the pyramids, where Tutankhamun’s objects are now.',
            'Our museums day pairs the Egyptian Museum with [[attraction:nmec|the National Museum of Egyptian Civilization]], where the royal mummies are.',
          ],
        },
      ],
      faq: [
        [
          'Is the Egyptian Museum in Tahrir still open?',
          'Yes. The Ministry of Tourism and Antiquities lists it as open every day from 9:00 AM to 5:00 PM.',
        ],
        [
          'Is Tutankhamun’s gold mask in the Egyptian Museum?',
          'Not any more. The objects from Tutankhamun’s tomb, the gold mask among them, are shown in the Grand Egyptian Museum in Giza.',
        ],
        [
          'Are the royal mummies in the Egyptian Museum?',
          'No. Twenty-two royal mummies were moved to the National Museum of Egyptian Civilization on 3 April 2021.',
        ],
      ],
    },
    ar: {
      title: 'المتحف المصري بالتحرير: المواعيد والتذاكر وما تراه',
      body: [
        'المتحف المصري في ميدان التحرير أقدم متحف أثري في الشرق الأوسط. صمّم مبناه المعماري الفرنسي مارسيل دورنيون بعد فوزه في مسابقة دولية عام 1895، وافتُتح في 15 نوفمبر 1902.',
        'يضم أكبر مجموعة من الآثار الفرعونية في العالم، من عصر ما قبل الأسرات إلى العصر اليوناني الروماني. وقد خرجت منه مجموعتان شهيرتان: المومياوات الملكية انتقلت إلى المتحف القومي للحضارة المصرية عام 2021، ومقتنيات مقبرة توت عنخ آمون تُعرض الآن مجتمعة في المتحف المصري الكبير.',
      ],
      facts: [
        ['الافتتاح', '15 نوفمبر 1902'],
        ['المعماري', 'مارسيل دورنيون'],
        ['الموقع', 'شمال ميدان التحرير، قرب محطة مترو السادات'],
        ['المواعيد', 'كل يوم من 9 صباحًا إلى 5 مساءً'],
        ['إغلاق شباك التذاكر', '4 عصرًا'],
      ],
      sections: [
        {
          heading: 'ما أهم ما تراه في المتحف المصري؟',
          paragraphs: [
            'تذكر وزارة السياحة والآثار من روائعه: لوحة نارمر، وتماثيل بناة الأهرامات خوفو وخفرع ومنكاورع، والدفنتين الكاملتين ليويا وتويا ولبسوسنس الأول، وكنوز تانيس.',
            'إن كنت قد زرت الجيزة فابدأ بالتماثيل الثلاثة: هؤلاء هم الملوك الذين وقفت أمام أهراماتهم. والعصور التي ينتمون إليها مشروحة في [[article:ancient-egypt-in-one-page|مصر القديمة في صفحة واحدة]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'من مسابقة معمارية إلى متحف يتقاسم كنوزه',
              items: [
                { label: 'مارسيل دورنيون يفوز بالمسابقة', period: '1895' },
                { label: 'وضع حجر الأساس', period: '1897' },
                { label: 'افتتاح المتحف', period: '1902', note: '15 نوفمبر' },
                { label: 'انتقال المومياوات الملكية إلى متحف الحضارة', period: '2021' },
                { label: 'افتتاح قاعات توت عنخ آمون في الجيزة', period: '2025' },
              ],
            },
          ],
        },
        {
          heading: 'ما مواعيد المتحف المصري بالتحرير وتذاكره؟',
          paragraphs: [
            'يفتح كل يوم من 9 صباحًا إلى 5 مساءً، ويغلق شباك التذاكر 4 عصرًا، بحسب صفحة الوزارة التي راجعناها في 23 ديسمبر 2026. وفي رمضان يغلق قبل ذلك بساعة.',
            'أسعار التذاكر تختلف حسب الجنسية، وللطلاب سعر مخفّض، والدليل الصوتي يُباع منفصلًا. التصوير بالهاتف مجاني، أما تصوير الفيديو داخل القاعات فبتذكرة مدفوعة. الأسعار الحالية في صفحة الوزارة، وهي أول مصدر أسفل الصفحة.',
          ],
        },
        {
          heading: 'المتحف المصري أم المتحف المصري الكبير؟',
          paragraphs: [
            'هما متحفان في طرفين متقابلين من المدينة. المتحف المصري هو التاريخي في وسط البلد. و[[attraction:gem|المتحف المصري الكبير]] هو الجديد بجوار الأهرامات، وفيه الآن مقتنيات توت عنخ آمون.',
            'يوم المتاحف عندنا يجمع المتحف المصري مع [[attraction:nmec|المتحف القومي للحضارة المصرية]] حيث المومياوات الملكية.',
          ],
        },
      ],
      faq: [
        [
          'هل المتحف المصري بالتحرير ما زال مفتوحًا؟',
          'نعم. تذكر وزارة السياحة والآثار أنه مفتوح كل يوم من 9 صباحًا إلى 5 مساءً.',
        ],
        [
          'هل قناع توت عنخ آمون الذهبي في المتحف المصري بالتحرير؟',
          'لم يعد هناك. مقتنيات مقبرة توت عنخ آمون، ومنها القناع الذهبي، معروضة في المتحف المصري الكبير بالجيزة.',
        ],
        [
          'هل المومياوات الملكية في المتحف المصري بالتحرير؟',
          'لا. نُقلت 22 مومياء ملكية إلى المتحف القومي للحضارة المصرية في 3 أبريل 2021.',
        ],
      ],
    },
  },

  nmec: {
    sources: [MINISTRY_NMEC, NPR_PARADE, XINHUA_MUMMIES_HALL],
    verified: BY_MINISTRY,
    en: {
      title: 'National Museum of Egyptian Civilization (NMEC) guide',
      body: [
        'The National Museum of Egyptian Civilization, in Fustat in Old Cairo, tells the whole story of Egypt in one building, from prehistoric times to the present. The Ministry of Tourism and Antiquities describes it as the first museum of its kind in Egypt and the Arab world.',
        'Most visitors come for one hall: the royal mummies. Twenty-two of them, eighteen kings and four queens, were carried here from the Egyptian Museum in Tahrir on 3 April 2021, in a procession through Cairo known as the Pharaohs’ Golden Parade.',
      ],
      facts: [
        ['Where', 'Fustat, Old Cairo'],
        ['Inaugurated', '3 April 2021'],
        ['Royal mummies', '22 moved here: 18 kings and 4 queens'],
        ['Open', 'Every day, 9:00 AM to 5:00 PM'],
        ['Ticket window closes', '4:00 PM'],
        ['Nearest metro', 'El-Malek El-Saleh'],
      ],
      sections: [
        {
          heading: 'What do you see in the Civilization Museum?',
          paragraphs: [
            'The main hall covers Egyptian civilisation from prehistoric times to the present. The Royal Mummies Hall lies beneath it, reached by a stairway going down from the entrance of the main hall. It opened to visitors on 18 April 2021 with twenty of the mummies on display, and it explains mummification and the beliefs behind it.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'Twenty-two royal mummies crossed Cairo in one procession',
              items: [
                { value: '22', label: 'royal mummies moved here in 2021' },
                { value: '18', label: 'kings' },
                { value: '4', label: 'queens' },
              ],
            },
          ],
        },
        {
          heading: 'What are the NMEC opening hours?',
          paragraphs: [
            'Every day from 9:00 AM to 5:00 PM, with the ticket window closing at 4:00 PM. The Ministry’s page, read on 23 December 2026, also lists an evening opening from 6:00 PM to 9:00 PM, with the ticket window closing at 8:00 PM; it appears under Friday, so confirm the day before you plan an evening visit. In Ramadan the museum closes at 4:00 PM.',
            'Children under six enter free. Large bags go in the cloakroom, and flash and tripods are not allowed. Prices are set by nationality; today’s figures are on the Ministry’s page, the first source below.',
          ],
        },
        {
          heading: 'How does it fit with the other museums?',
          paragraphs: [
            'It is the overview. [[attraction:egyptian-museum|The Egyptian Museum in Tahrir]] and [[attraction:gem|the Grand Egyptian Museum]] go deep into ancient Egypt; this museum gives the whole line of Egyptian history, and then the mummies. Our museums day pairs it with the Egyptian Museum.',
          ],
        },
      ],
      faq: [
        [
          'Where are the royal mummies in Cairo?',
          'In the Royal Mummies Hall of the National Museum of Egyptian Civilization in Fustat. They were moved there from the Egyptian Museum in April 2021.',
        ],
        [
          'How many royal mummies are in the NMEC?',
          'Twenty-two were moved to the museum in 2021: eighteen kings and four queens. Twenty were on display when the hall opened.',
        ],
        [
          'Is the NMEC the same as the Grand Egyptian Museum?',
          'No. The NMEC is in Fustat, in Old Cairo. The Grand Egyptian Museum is beside the pyramids of Giza.',
        ],
      ],
    },
    ar: {
      title: 'متحف الحضارة بالفسطاط: المومياوات الملكية والمواعيد',
      body: [
        'المتحف القومي للحضارة المصرية، في الفسطاط بمصر القديمة، يحكي قصة مصر كلها في مبنى واحد، من عصور ما قبل التاريخ إلى اليوم. وتصفه وزارة السياحة والآثار بأنه أول متحف من نوعه في مصر والعالم العربي.',
        'أغلب الزوار يقصدون قاعة واحدة: قاعة المومياوات الملكية. نُقلت إليه 22 مومياء، لثمانية عشر ملكًا وأربع ملكات، من المتحف المصري بالتحرير في 3 أبريل 2021، في موكب عبر القاهرة عُرف بموكب المومياوات الملكية.',
      ],
      facts: [
        ['الموقع', 'الفسطاط، مصر القديمة'],
        ['الافتتاح', '3 أبريل 2021'],
        ['المومياوات الملكية', '22 مومياء نُقلت إليه: 18 ملكًا و4 ملكات'],
        ['المواعيد', 'كل يوم من 9 صباحًا إلى 5 مساءً'],
        ['إغلاق شباك التذاكر', '4 عصرًا'],
        ['أقرب محطة مترو', 'الملك الصالح'],
      ],
      sections: [
        {
          heading: 'ماذا ترى في متحف الحضارة؟',
          paragraphs: [
            'القاعة الرئيسية تعرض الحضارة المصرية من عصور ما قبل التاريخ إلى اليوم. وقاعة المومياوات الملكية تقع أسفلها، وتنزل إليها بدرج من مدخل القاعة الرئيسية. فُتحت للزوار في 18 أبريل 2021 وفيها عشرون مومياء معروضة، وتشرح التحنيط والمعتقدات المرتبطة به.',
          ],
          figures: [
            {
              type: 'stats',
              title: '22 مومياء ملكية عبرت القاهرة في موكب واحد',
              items: [
                { value: '22', label: 'مومياء ملكية نُقلت إليه عام 2021' },
                { value: '18', label: 'ملكًا' },
                { value: '4', label: 'ملكات' },
              ],
            },
          ],
        },
        {
          heading: 'ما مواعيد متحف الحضارة؟',
          paragraphs: [
            'كل يوم من 9 صباحًا إلى 5 مساءً، ويغلق شباك التذاكر 4 عصرًا. وتذكر صفحة الوزارة، وقد راجعناها في 23 ديسمبر 2026، فترة مسائية من 6 إلى 9 مساءً يغلق شباك تذاكرها 8 مساءً؛ وهي مذكورة تحت يوم الجمعة، فتأكد من اليوم قبل أن تخطط لزيارة مسائية. وفي رمضان يغلق المتحف 4 عصرًا.',
            'الأطفال دون ست سنوات يدخلون مجانًا. الحقائب الكبيرة تُترك في الأمانات، ولا يُسمح بالفلاش ولا بحوامل الكاميرات. الأسعار تختلف حسب الجنسية، والحالية منها في صفحة الوزارة، وهي أول مصدر أسفل الصفحة.',
          ],
        },
        {
          heading: 'ما موقعه بين متاحف القاهرة؟',
          paragraphs: [
            'هو النظرة الشاملة. [[attraction:egyptian-museum|المتحف المصري بالتحرير]] و[[attraction:gem|المتحف المصري الكبير]] يتعمقان في مصر القديمة؛ أما هذا المتحف فيقدّم خط التاريخ المصري كله، ثم المومياوات. ويوم المتاحف عندنا يجمعه مع المتحف المصري.',
          ],
        },
      ],
      faq: [
        [
          'أين توجد المومياوات الملكية في القاهرة؟',
          'في قاعة المومياوات الملكية بالمتحف القومي للحضارة المصرية في الفسطاط. نُقلت إليه من المتحف المصري بالتحرير في أبريل 2021.',
        ],
        [
          'كم مومياء ملكية في متحف الحضارة؟',
          'نُقلت إليه 22 مومياء عام 2021: ثمانية عشر ملكًا وأربع ملكات. وكانت عشرون منها معروضة عند افتتاح القاعة.',
        ],
        [
          'هل متحف الحضارة هو المتحف المصري الكبير؟',
          'لا. متحف الحضارة في الفسطاط بمصر القديمة، والمتحف المصري الكبير بجوار أهرامات الجيزة.',
        ],
      ],
    },
  },

  'babylon-fortress': {
    sources: [CAIRO_GOV_RELIGIONS, MIT_FUSTAT, IDAHO_CAIRO, EGYMON_HANGING, EGYMON_COPTIC_OPENING, NATGEO_GENIZA],
    en: {
      title: 'Babylon Fortress in Coptic Cairo: what is left to see',
      body: [
        'Babylon is the Roman fortress that Cairo grew from. It stood on the east bank of the Nile and guarded the head of the delta, the point from which both halves of Egypt can be reached.',
        'After the Arab conquest of 640–641 the new capital, Fustat, was founded beside it. Coptic Cairo, the oldest part of today’s city, is what grew inside and around its walls.',
      ],
      facts: [
        ['Built by', 'The Romans'],
        ['Where', 'Old Cairo, on the east bank of the Nile'],
        ['Why here', 'It guarded the head of the delta'],
        ['Founded beside it', 'Fustat, in 641'],
        ['On its gatehouse', 'The Hanging Church'],
        ['Inside its walls', 'The Coptic Museum'],
      ],
      sections: [
        {
          heading: 'What is left of the Babylon Fortress?',
          paragraphs: [
            'Stretches of wall and round towers, built in bands of pale stone and red brick. You meet them as soon as you arrive: the sights of Coptic Cairo stand next to Mar Girgis metro station, and the fortress is what they are built into.',
            '[[attraction:hanging-church|The Hanging Church]] sits on top of the fortress’s gatehouse, which is why its nave hangs over a passageway. [[attraction:coptic-museum|The Coptic Museum]] stands inside the walls, and [[attraction:ben-ezra|the Ben Ezra Synagogue]] is a few steps further on.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Three places where you meet the fortress',
              items: [
                { title: 'The towers', text: 'Round, in bands of stone and brick, beside the churches.' },
                { title: 'Under the Hanging Church', text: 'The church stands on the fort’s gatehouse.' },
                { title: 'Around the Coptic Museum', text: 'The museum is inside the Roman walls.' },
              ],
            },
          ],
        },
        {
          heading: 'Why was the fortress built here?',
          paragraphs: [
            'Because of the river. This is where the narrow valley of the Nile opens into the delta, so whoever holds it sits between Upper Egypt to the south and Lower Egypt to the north. The Romans held it with this fortress, and every capital since has stayed on the same stretch of the bank: [[article:why-cairo-is-here|why Cairo was built here]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'From a Roman fortress to the city of Cairo',
              items: [
                { label: 'The fortress guards the head of the delta', period: 'Before 641' },
                { label: 'Fustat founded beside it', period: '641' },
                { label: 'Cairo founded, a little to the north', period: '969' },
              ],
            },
          ],
        },
        {
          heading: 'How do you visit it?',
          paragraphs: [
            'It is the setting of the first part of our old-city day: the church, the synagogue and the museum are all inside it or against it, and you walk from one to the next. The story of the quarter is in [[article:coptic-cairo-history|Coptic Cairo: the oldest part of the city]].',
          ],
        },
      ],
      faq: [
        [
          'What is the Babylon Fortress in Cairo?',
          'A Roman fortress on the east bank of the Nile. Coptic Cairo, the oldest part of the city, grew inside and around it.',
        ],
        [
          'Is the Babylon Fortress the same as Coptic Cairo?',
          'Coptic Cairo is the quarter that grew inside and around the fortress: its churches, museum and synagogue stand within or against the Roman walls.',
        ],
        [
          'What was Fustat?',
          'The first capital of Egypt after the Arab conquest, founded beside the fortress in 641. Cairo was founded a little to the north in 969.',
        ],
      ],
    },
    ar: {
      title: 'حصن بابليون في مصر القديمة: ماذا بقي منه',
      body: [
        'بابليون هو الحصن الروماني الذي نشأت منه القاهرة. كان قائمًا على الضفة الشرقية للنيل يحرس رأس الدلتا، النقطة التي يمكن منها الوصول إلى شطري مصر.',
        'وبعد الفتح العربي في 640–641 تأسست العاصمة الجديدة، الفسطاط، بجواره. والقاهرة القبطية، أقدم أجزاء المدينة اليوم، هي ما نشأ داخل أسواره وحولها.',
      ],
      facts: [
        ['بناه', 'الرومان'],
        ['الموقع', 'مصر القديمة، على الضفة الشرقية للنيل'],
        ['لماذا هنا', 'كان يحرس رأس الدلتا'],
        ['تأسست بجواره', 'الفسطاط عام 641'],
        ['فوق بوابته', 'الكنيسة المعلقة'],
        ['داخل أسواره', 'المتحف القبطي'],
      ],
      sections: [
        {
          heading: 'ماذا بقي من حصن بابليون؟',
          paragraphs: [
            'أجزاء من السور وأبراج دائرية، مبنية بصفوف متناوبة من الحجر الفاتح والطوب الأحمر. تقابلها فور وصولك: معالم القاهرة القبطية بجوار محطة مترو مار جرجس، والحصن هو ما بُنيت فيه.',
            '[[attraction:hanging-church|الكنيسة المعلقة]] قائمة فوق بوابة الحصن، ولهذا يعلو صحنها ممرًا. و[[attraction:coptic-museum|المتحف القبطي]] داخل الأسوار، و[[attraction:ben-ezra|معبد بن عزرا]] على بعد خطوات.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'ثلاثة مواضع تقابل فيها الحصن',
              items: [
                { title: 'الأبراج', text: 'دائرية بصفوف من الحجر والطوب، بجوار الكنائس.' },
                { title: 'تحت الكنيسة المعلقة', text: 'الكنيسة قائمة فوق بوابة الحصن.' },
                { title: 'حول المتحف القبطي', text: 'المتحف داخل الأسوار الرومانية.' },
              ],
            },
          ],
        },
        {
          heading: 'لماذا بُني الحصن هنا؟',
          paragraphs: [
            'بسبب النهر. هنا ينفتح وادي النيل الضيق على الدلتا، فمن يسيطر على هذه النقطة يقف بين الصعيد جنوبًا والوجه البحري شمالًا. أمسك بها الرومان بهذا الحصن، وكل عاصمة بعده بقيت على الامتداد نفسه من الضفة: [[article:why-cairo-is-here|لماذا بُنيت القاهرة هنا]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'من حصن روماني إلى مدينة القاهرة',
              items: [
                { label: 'الحصن يحرس رأس الدلتا', period: 'قبل 641' },
                { label: 'تأسيس الفسطاط بجواره', period: '641' },
                { label: 'تأسيس القاهرة شماله بقليل', period: '969' },
              ],
            },
          ],
        },
        {
          heading: 'كيف تزوره؟',
          paragraphs: [
            'هو مسرح الجزء الأول من يوم المدينة القديمة عندنا: الكنيسة والمعبد والمتحف كلها داخله أو ملاصقة له، وتنتقل بينها سيرًا. وحكاية الحي في [[article:coptic-cairo-history|القاهرة القبطية: أقدم أجزاء المدينة]].',
          ],
        },
      ],
      faq: [
        [
          'ما هو حصن بابليون في القاهرة؟',
          'حصن روماني على الضفة الشرقية للنيل. والقاهرة القبطية، أقدم أجزاء المدينة، نشأت داخله وحوله.',
        ],
        [
          'هل حصن بابليون هو القاهرة القبطية؟',
          'القاهرة القبطية هي الحي الذي نشأ داخل الحصن وحوله: كنائسه ومتحفه ومعبده قائمة داخل الأسوار الرومانية أو ملاصقة لها.',
        ],
        [
          'ما هي الفسطاط؟',
          'أول عاصمة لمصر بعد الفتح العربي، تأسست بجوار الحصن عام 641. ثم تأسست القاهرة شمالها بقليل عام 969.',
        ],
      ],
    },
  },

  'hanging-church': {
    sources: [EGYMON_HANGING, CAIRO_GOV_RELIGIONS, EGYMON_COPTIC_OPENING],
    en: {
      title: 'Hanging Church in Coptic Cairo: what to see inside',
      body: [
        'The Hanging Church is not suspended from anything. It was built over the ruins of [[attraction:babylon-fortress|the Roman fortress of Babylon]], on top of its gatehouse, so the nave sits above a passageway.',
        'It is one of the churches of Coptic Cairo, the oldest part of the city, which grew inside and around that fortress.',
      ],
      facts: [
        ['Built over', 'The gatehouse of the Roman fortress of Babylon'],
        ['Ceiling', 'Made to look like Noah’s Ark'],
        ['Oldest icon', 'Fifteenth century'],
        ['Where', 'Coptic Cairo, next to Mar Girgis metro station'],
      ],
      sections: [
        {
          heading: 'What should you look for inside the Hanging Church?',
          paragraphs: [
            'Look up first: the ceiling was made to look like Noah’s Ark. Then look at the icons on the walls. The oldest dates to the fifteenth century, and most of the others to the end of the eighteenth.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Three things to look for',
              items: [
                { title: 'Under your feet', text: 'The nave sits above a passageway of the Roman fort.' },
                { title: 'Above you', text: 'A ceiling made to look like Noah’s Ark.' },
                { title: 'On the walls', text: 'Icons, the oldest from the fifteenth century.' },
              ],
            },
          ],
        },
        {
          heading: 'What else is in Coptic Cairo?',
          paragraphs: [
            '[[attraction:coptic-museum|The Coptic Museum]] is beside it, inside the walls of the fortress, and [[attraction:ben-ezra|the Ben Ezra Synagogue]] is a few steps further on. They stand next to Mar Girgis metro station, and you walk from one to the next.',
            'It is the first stop of our old-city day. The story of the quarter is in [[article:coptic-cairo-history|Coptic Cairo: the oldest part of the city]].',
          ],
        },
      ],
      faq: [
        [
          'Why is it called the Hanging Church?',
          'Because it was built on top of the gatehouse of the Roman fort, so its nave sits above a passageway.',
        ],
        [
          'How old are the icons in the Hanging Church?',
          'The oldest dates to the fifteenth century; most of the others date to the end of the eighteenth.',
        ],
        [
          'Is the Hanging Church near the Coptic Museum?',
          'Yes. They stand side by side in Coptic Cairo, next to Mar Girgis metro station.',
        ],
      ],
    },
    ar: {
      title: 'الكنيسة المعلقة في مصر القديمة: ماذا ترى داخلها',
      body: [
        'الكنيسة المعلقة ليست معلقة بشيء. بُنيت فوق أطلال [[attraction:babylon-fortress|حصن بابليون الروماني]]، على بوابته تحديدًا، فصار صحنها قائمًا فوق ممر.',
        'وهي من كنائس القاهرة القبطية، أقدم أجزاء المدينة، التي نشأت داخل ذلك الحصن وحوله.',
      ],
      facts: [
        ['بُنيت فوق', 'بوابة حصن بابليون الروماني'],
        ['السقف', 'صُنع على هيئة سفينة نوح'],
        ['أقدم أيقونة', 'من القرن الخامس عشر'],
        ['الموقع', 'مصر القديمة، بجوار محطة مترو مار جرجس'],
      ],
      sections: [
        {
          heading: 'ما الذي تبحث عنه داخل الكنيسة المعلقة؟',
          paragraphs: [
            'انظر إلى أعلى أولًا: السقف صُنع على هيئة سفينة نوح. ثم انظر إلى الأيقونات على الجدران. أقدمها من القرن الخامس عشر، وأغلب الباقي من نهاية القرن الثامن عشر.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'ثلاثة أشياء تبحث عنها',
              items: [
                { title: 'تحت قدميك', text: 'الصحن قائم فوق ممر من الحصن الروماني.' },
                { title: 'فوقك', text: 'سقف على هيئة سفينة نوح.' },
                { title: 'على الجدران', text: 'أيقونات أقدمها من القرن الخامس عشر.' },
              ],
            },
          ],
        },
        {
          heading: 'ماذا يوجد أيضًا في القاهرة القبطية؟',
          paragraphs: [
            '[[attraction:coptic-museum|المتحف القبطي]] بجوارها داخل أسوار الحصن، و[[attraction:ben-ezra|معبد بن عزرا]] على بعد خطوات. كلها بجوار محطة مترو مار جرجس، وتنتقل بينها سيرًا.',
            'وهي أول محطة في يوم المدينة القديمة عندنا. وحكاية الحي في [[article:coptic-cairo-history|القاهرة القبطية: أقدم أجزاء المدينة]].',
          ],
        },
      ],
      faq: [
        ['لماذا سُميت الكنيسة المعلقة؟', 'لأنها بُنيت فوق بوابة الحصن الروماني، فصار صحنها قائمًا فوق ممر.'],
        ['كم عمر أيقونات الكنيسة المعلقة؟', 'أقدمها من القرن الخامس عشر، وأغلب الباقي من نهاية القرن الثامن عشر.'],
        ['هل الكنيسة المعلقة قريبة من المتحف القبطي؟', 'نعم. هما متجاوران في مصر القديمة، بجوار محطة مترو مار جرجس.'],
      ],
    },
  },

  'coptic-museum': {
    sources: [
      MINISTRY_COPTIC_VISIT,
      MINISTRY_COPTIC_ABOUT,
      EGYMON_COPTIC_MUSEUM,
      EGYMON_COPTIC_OPENING,
      CAIRO_GOV_RELIGIONS,
    ],
    verified: BY_MINISTRY,
    en: {
      title: 'Coptic Museum in Cairo: what to see, hours, tickets',
      body: [
        'The Coptic Museum holds the largest collection of Coptic artifacts in the world, about 16,000 pieces. It stands inside the walls of [[attraction:babylon-fortress|the Roman fortress of Babylon]] in Old Cairo, among the city’s oldest churches.',
        'Marcus Simaika Pasha began building it in 1908, with the approval of Pope Cyril V, and it opened on 14 March 1910. It belonged to the Coptic Patriarchate until 1931, when it became state property.',
      ],
      facts: [
        ['Opened', '14 March 1910'],
        ['Founded by', 'Marcus Simaika Pasha'],
        ['Collection', 'About 16,000 pieces'],
        ['Halls', '26, and one for the churches of Old Cairo'],
        ['Open', 'Every day, 9:00 AM to 4:30 PM'],
        ['Ticket window closes', '4:00 PM'],
      ],
      sections: [
        {
          heading: 'What should you look for in the Coptic Museum?',
          paragraphs: [
            'The building as much as the cases. Simaika built the old wing with pieces taken from older buildings: wooden ceilings, mashrabiya screens, marble columns and mosaics. A new wing, built on the same lines, opened in 1947.',
            'The museum has 26 halls, and another for pieces from the churches of Old Cairo. Among its best-known objects is a stone pulpit of the sixth century from the Monastery of St Jeremiah at [[attraction:saqqara|Saqqara]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'From a private idea to a state museum with two wings',
              items: [
                { label: 'Simaika Pasha begins building', period: '1908' },
                { label: 'The museum opens', period: '1910', note: '14 March' },
                { label: 'It becomes state property', period: '1931' },
                { label: 'The new wing opens', period: '1947' },
              ],
            },
          ],
        },
        {
          heading: 'What are the Coptic Museum opening hours and tickets?',
          paragraphs: [
            'The museum’s visiting page lists it as open every day from 9:00 AM to 4:30 PM, with the ticket window closing at 4:00 PM. Another page of the Ministry gives 5:00 PM as the closing time, so treat 4:00 PM as the latest time to arrive. In Ramadan it closes at 3:00 PM. Read on 23 December 2026.',
            'It is next to Mar Girgis metro station. Tickets are priced by nationality, with a student rate; today’s prices are on the visiting page, the first source below.',
          ],
        },
        {
          heading: 'How do you visit it?',
          paragraphs: [
            'With [[attraction:hanging-church|the Hanging Church]] and [[attraction:ben-ezra|the Ben Ezra Synagogue]], on foot, at the start of our old-city day. Why three faiths share this corner of the city is told in [[article:coptic-cairo-history|Coptic Cairo: the oldest part of the city]].',
          ],
        },
      ],
      faq: [
        ['When did the Coptic Museum open?', 'On 14 March 1910. Marcus Simaika Pasha began building it in 1908.'],
        [
          'What is in the Coptic Museum?',
          'About 16,000 pieces, the largest collection of Coptic artifacts in the world, shown in 26 halls.',
        ],
        ['How do you get to the Coptic Museum?', 'It is in Old Cairo, next to Mar Girgis metro station.'],
      ],
    },
    ar: {
      title: 'المتحف القبطي: ما تراه والمواعيد والتذاكر',
      body: [
        'يضم المتحف القبطي أكبر مجموعة من الآثار القبطية في العالم، نحو 16 ألف قطعة. ويقع داخل أسوار [[attraction:babylon-fortress|حصن بابليون الروماني]] في مصر القديمة، بين أقدم كنائس المدينة.',
        'بدأ مرقس سميكة باشا بناءه عام 1908 بموافقة البابا كيرلس الخامس، وافتُتح في 14 مارس 1910. وظل تابعًا للبطريركية القبطية حتى عام 1931 حين ضُمّ إلى أملاك الدولة.',
      ],
      facts: [
        ['الافتتاح', '14 مارس 1910'],
        ['المؤسس', 'مرقس سميكة باشا'],
        ['المجموعة', 'نحو 16 ألف قطعة'],
        ['القاعات', '26 قاعة، وقاعة لكنائس مصر القديمة'],
        ['المواعيد', 'كل يوم من 9 صباحًا إلى 4:30 عصرًا'],
        ['إغلاق شباك التذاكر', '4 عصرًا'],
      ],
      sections: [
        {
          heading: 'ما الذي تبحث عنه في المتحف القبطي؟',
          paragraphs: [
            'المبنى نفسه قبل خزائن العرض. بنى سميكة باشا الجناح القديم بقطع مأخوذة من مبانٍ أقدم: أسقف خشبية ومشربيات وأعمدة رخامية وفسيفساء. ثم افتُتح عام 1947 جناح جديد على الطراز نفسه.',
            'في المتحف 26 قاعة، وقاعة أخرى لقطع كنائس مصر القديمة. ومن أشهر مقتنياته منبر حجري من القرن السادس من دير الأنبا إرميا في [[attraction:saqqara|سقارة]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'من فكرة فرد إلى متحف للدولة بجناحين',
              items: [
                { label: 'سميكة باشا يبدأ البناء', period: '1908' },
                { label: 'افتتاح المتحف', period: '1910', note: '14 مارس' },
                { label: 'ضمه إلى أملاك الدولة', period: '1931' },
                { label: 'افتتاح الجناح الجديد', period: '1947' },
              ],
            },
          ],
        },
        {
          heading: 'ما مواعيد المتحف القبطي وتذاكره؟',
          paragraphs: [
            'تذكر صفحة الزيارة الخاصة بالمتحف أنه يفتح كل يوم من 9 صباحًا إلى 4:30 عصرًا، ويغلق شباك التذاكر 4 عصرًا. وتذكر صفحة أخرى للوزارة أن الإغلاق 5 مساءً، فاجعل 4 عصرًا آخر موعد لوصولك. وفي رمضان يغلق 3 عصرًا. راجعنا ذلك في 23 ديسمبر 2026.',
            'المتحف بجوار محطة مترو مار جرجس. أسعار التذاكر تختلف حسب الجنسية، وللطلاب سعر مخفّض؛ والأسعار الحالية في صفحة الزيارة، وهي أول مصدر أسفل الصفحة.',
          ],
        },
        {
          heading: 'كيف تزوره؟',
          paragraphs: [
            'مع [[attraction:hanging-church|الكنيسة المعلقة]] و[[attraction:ben-ezra|معبد بن عزرا]] سيرًا، في بداية يوم المدينة القديمة عندنا. ولماذا تتجاور ثلاث ديانات في هذا الركن من المدينة؟ الحكاية في [[article:coptic-cairo-history|القاهرة القبطية: أقدم أجزاء المدينة]].',
          ],
        },
      ],
      faq: [
        ['متى افتُتح المتحف القبطي؟', 'في 14 مارس 1910. وكان مرقس سميكة باشا قد بدأ بناءه عام 1908.'],
        [
          'ماذا يوجد في المتحف القبطي؟',
          'نحو 16 ألف قطعة، هي أكبر مجموعة من الآثار القبطية في العالم، معروضة في 26 قاعة.',
        ],
        ['كيف أصل إلى المتحف القبطي؟', 'يقع في مصر القديمة بجوار محطة مترو مار جرجس.'],
      ],
    },
  },

  'ben-ezra': {
    sources: [MINISTRY_BEN_EZRA, NATGEO_GENIZA, CNN_BEN_EZRA, JNS_BEN_EZRA, CAIRO_GOV_RELIGIONS],
    verified: BY_MINISTRY,
    en: {
      title: 'Ben Ezra Synagogue in Old Cairo: history and visit',
      body: [
        'Ben Ezra is the oldest synagogue in Egypt. It stands in Old Cairo, a few steps from the Hanging Church and the Coptic Museum, and it is named after Abraham ibn Ezra, the Jewish scholar and philosopher. It is no longer used for prayer.',
        'The building you see was rebuilt in 1889, and it reopened in 2023 after about a decade of restoration.',
      ],
      facts: [
        ['What it is', 'The oldest synagogue in Egypt'],
        ['Named after', 'Abraham ibn Ezra'],
        ['Rebuilt', '1889'],
        ['Reopened after restoration', '2023'],
        ['Open', '9:00 AM to 4:00 PM'],
      ],
      sections: [
        {
          heading: 'What is the Cairo Geniza?',
          paragraphs: [
            'A geniza is a store room for worn-out writings that carry the name of God and so cannot simply be thrown away. Ben Ezra’s was unusually large: it had built up over about 850 years.',
            'In 1897 nearly 200,000 documents were taken from it for study, according to National Geographic. They are now held in libraries around the world.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'The synagogue you see is younger than the papers it kept',
              items: [
                { label: 'The synagogue is rebuilt', period: '1889' },
                { label: 'Documents are taken from the store room', period: '1897' },
                { label: 'It reopens after restoration', period: '2023' },
              ],
            },
          ],
        },
        {
          heading: 'What should you look for inside?',
          paragraphs: [
            'The bimah, the platform from which prayers were read, in the centre. And the hekhal, the most sacred part, which marks the direction of prayer: it is decorated in arabesque and inlaid with mother of pearl, and the Ten Commandments are inscribed on it in Hebrew.',
          ],
        },
        {
          heading: 'How do you visit the Ben Ezra Synagogue?',
          paragraphs: [
            'With [[attraction:hanging-church|the Hanging Church]] and [[attraction:coptic-museum|the Coptic Museum]], on foot. The Ministry of Tourism and Antiquities lists the synagogue as open from 9:00 AM to 4:00 PM, read on 23 December 2026.',
          ],
        },
      ],
      faq: [
        [
          'Is the Ben Ezra Synagogue still in use?',
          'No. The Ministry of Tourism and Antiquities describes it as no longer in use; it is visited as a monument.',
        ],
        [
          'What is the Cairo Geniza?',
          'The synagogue’s store room of old documents, built up over about 850 years. The documents are now in libraries around the world.',
        ],
        ['When did the Ben Ezra Synagogue reopen?', 'In 2023, after about a decade of restoration.'],
      ],
    },
    ar: {
      title: 'معبد بن عزرا في مصر القديمة: تاريخه وزيارته',
      body: [
        'معبد بن عزرا أقدم معبد يهودي في مصر. يقع في مصر القديمة على بعد خطوات من الكنيسة المعلقة والمتحف القبطي، وسُمّي باسم إبراهيم بن عزرا، العالِم والفيلسوف اليهودي. ولم تعد تُقام فيه الصلوات.',
        'المبنى الذي تراه أُعيد بناؤه عام 1889، وأُعيد افتتاحه عام 2023 بعد ترميم استمر نحو عشر سنوات.',
      ],
      facts: [
        ['ما هو', 'أقدم معبد يهودي في مصر'],
        ['سُمّي باسم', 'إبراهيم بن عزرا'],
        ['إعادة البناء', '1889'],
        ['إعادة الافتتاح بعد الترميم', '2023'],
        ['المواعيد', 'من 9 صباحًا إلى 4 عصرًا'],
      ],
      sections: [
        {
          heading: 'ما هي جنيزة القاهرة؟',
          paragraphs: [
            'الجنيزة غرفة تُحفظ فيها الأوراق البالية التي تحمل اسم الله فلا يجوز التخلص منها. وكانت جنيزة بن عزرا كبيرة على غير العادة: تراكمت أوراقها على مدى نحو 850 سنة.',
            'وفي عام 1897 أُخرج منها ما يقرب من 200 ألف وثيقة للدراسة، بحسب ناشيونال جيوغرافيك. وهي محفوظة اليوم في مكتبات حول العالم.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'المبنى الذي تراه أحدث من الأوراق التي حفظها',
              items: [
                { label: 'إعادة بناء المعبد', period: '1889' },
                { label: 'إخراج الوثائق من الجنيزة', period: '1897' },
                { label: 'إعادة الافتتاح بعد الترميم', period: '2023' },
              ],
            },
          ],
        },
        {
          heading: 'ما الذي تبحث عنه في الداخل؟',
          paragraphs: [
            'البيما، وهي المنصة التي كانت تُتلى منها الصلوات، في الوسط. والهيكل، أقدس ما في المعبد، وهو يحدد اتجاه الصلاة: مزخرف بالأرابيسك ومطعّم بالصدف، ومنقوشة عليه الوصايا العشر بالعبرية.',
          ],
        },
        {
          heading: 'كيف تزور معبد بن عزرا؟',
          paragraphs: [
            'مع [[attraction:hanging-church|الكنيسة المعلقة]] و[[attraction:coptic-museum|المتحف القبطي]] سيرًا. وتذكر وزارة السياحة والآثار أن المعبد مفتوح من 9 صباحًا إلى 4 عصرًا، وقد راجعنا ذلك في 23 ديسمبر 2026.',
          ],
        },
      ],
      faq: [
        [
          'هل ما زال معبد بن عزرا مستخدمًا؟',
          'لا. تذكر وزارة السياحة والآثار أنه لم يعد مستخدمًا، ويُزار اليوم بوصفه أثرًا.',
        ],
        [
          'ما هي جنيزة القاهرة؟',
          'غرفة حفظ الوثائق القديمة في المعبد، تراكمت أوراقها على مدى نحو 850 سنة. والوثائق اليوم في مكتبات حول العالم.',
        ],
        ['متى أُعيد افتتاح معبد بن عزرا؟', 'عام 2023، بعد ترميم استمر نحو عشر سنوات.'],
      ],
    },
  },
};
