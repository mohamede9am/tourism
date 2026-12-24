import {
  CALVERT,
  DISCOVER,
  EBSCO_SPHINX,
  LIVE_SCIENCE,
  LP_GEM,
  MEMPHIS_EDU,
  NATGEO_GIZA,
  NATGEO_SPHINX,
  PAST_GEM,
} from './history/sources';
import { BY_MINISTRY, CHECKED, MINISTRY_GIZA, MINISTRY_GREAT_PYRAMID, UNESCO_MEMPHIS, src } from './place-kit';
import type { PlacePage } from './place-kit';

const GEM_TICKETS = src(
  'Grand Egyptian Museum: official ticketing website (opening hours, what a ticket covers, today’s prices)',
  'المتحف المصري الكبير: الموقع الرسمي للتذاكر (المواعيد، وما تشمله التذكرة، والأسعار الحالية)',
  'https://tickets.gem.eg/',
);
const GEM_VISIT = src(
  'Grand Egyptian Museum: official website (what a visit includes)',
  'المتحف المصري الكبير: الموقع الرسمي (ما تشمله الزيارة)',
  'https://visit-gem.com/en/home',
);
const PAST_GEM_GALLERIES = src(
  'Ancient Egypt magazine (The Past): Visiting the Main Galleries (Grand Hall, staircase, time needed)',
  'مجلة مصر القديمة (The Past): زيارة القاعات الرئيسية (البهو العظيم، الدرج، والوقت اللازم)',
  'https://the-past.com/review/travel/the-grand-egyptian-museum-visiting-the-main-galleries/',
);

/** Giza: the plateau, the Sphinx below it and the museum beside it. */
export const GIZA_PAGES: Readonly<Record<string, PlacePage>> = {
  'giza-pyramids': {
    sources: [MINISTRY_GIZA, MINISTRY_GREAT_PYRAMID, UNESCO_MEMPHIS, DISCOVER, NATGEO_GIZA, CALVERT, LIVE_SCIENCE],
    verified: BY_MINISTRY,
    en: {
      title: 'Pyramids of Giza: tickets, hours and what to see',
      body: [
        'Three kings of one family built here: Khufu, his son Khafre and his grandson Menkaure. Khufu’s pyramid is the oldest and the largest, originally 481 feet (146.5 metres) high. Khafre’s is ten feet shorter but stands on higher ground, and Menkaure’s is less than half the height of either.',
        'The pyramids are what everyone photographs, but each was the centre of a larger complex. The Ministry of Tourism and Antiquities lists what went with a king’s pyramid: smaller pyramids for queens, a satellite pyramid that served as a second, symbolic tomb, mastaba tombs for family and nobles, pits for boats, and two temples joined by a causeway.',
      ],
      facts: [
        ['Built for', 'Khufu, Khafre and Menkaure'],
        ['Tallest', 'Khufu’s pyramid, originally 481 ft (146.5 m)'],
        ['Open', 'Every day'],
        ['Ticket', 'Area ticket; going inside a pyramid is separate'],
        ['World Heritage', 'Listed by UNESCO in 1979'],
      ],
      sections: [
        {
          heading: 'What do you see on the Giza plateau?',
          paragraphs: [
            'Start with the tops. Khafre’s pyramid still carries a cap of its smooth outer casing near the summit; the largest pyramid without that cap is Khufu’s, and the small one is Menkaure’s. Each has its own page: [[attraction:great-pyramid|the Great Pyramid of Khufu]], [[attraction:khafre-pyramid|the pyramid of Khafre]] and [[attraction:menkaure-pyramid|the pyramid of Menkaure]].',
            'Below them sits [[attraction:sphinx|the Great Sphinx]], carved from the rock of the plateau, and beside the plateau stands [[attraction:gem|the Grand Egyptian Museum]].',
          ],
          figures: [
            {
              type: 'silhouettes',
              title: 'Khufu and Khafre are ten feet apart; Menkaure is less than half their height',
              unit: 'ft',
              items: [
                { label: 'Khufu', value: 481 },
                { label: 'Khafre', value: 471 },
                { label: 'Menkaure', value: 218 },
              ],
            },
          ],
        },
        {
          heading: 'What does the Giza pyramids ticket cover?',
          paragraphs: [
            'The area ticket lets you onto the plateau. Going inside is separate: the Ministry lists the Great Pyramid, the pyramid of Khafre, the pyramid of Menkaure, the tomb of Meresankh III and the Workers’ Cemetery as places the area ticket does not cover. Each has a ticket of its own, bought in addition to the area ticket.',
            'Prices are set by nationality, with a student rate, and they change. We do not copy them here: the Ministry’s page, the first link in the sources below, shows today’s figures. Vehicles pay a separate parking ticket.',
          ],
          figures: [
            {
              type: 'table',
              title: 'One ticket for the plateau, one more for each place you go inside',
              columns: ['Place', 'Ticket you need'],
              rows: [
                ['The plateau and the pyramids from outside', 'Area ticket'],
                ['Inside the Great Pyramid', 'Its own ticket, with the area ticket'],
                ['Inside the pyramid of Khafre', 'Its own ticket, with the area ticket'],
                ['Inside the pyramid of Menkaure', 'Its own ticket, with the area ticket'],
                ['Tomb of Meresankh III', 'Its own ticket, with the area ticket'],
                ['Workers’ Cemetery', 'Its own ticket, with the area ticket'],
              ],
            },
          ],
        },
        {
          heading: 'When are the pyramids of Giza open?',
          paragraphs: [
            'Every day. The Ministry’s pages, read on 23 December 2026, give the hours in two versions: 7:00 AM to 5:00 PM, and 8:00 AM to 4:00 PM. Plan to be on the plateau between 8:00 AM and 4:00 PM and you are inside both.',
            'On our Giza day the plateau comes first, in the morning, and the museum after lunch. The order and the reasons for it are in [[article:giza-plateau-visit-order|Giza in one day]].',
          ],
        },
      ],
      faq: [
        [
          'Can you go inside the pyramids of Giza?',
          'Yes, with a separate ticket for each pyramid, bought in addition to the area ticket. The area ticket alone covers the plateau, not the inside of the pyramids.',
        ],
        [
          'Are the pyramids of Giza open every day?',
          'Yes. The Ministry of Tourism and Antiquities lists the Giza plateau as open seven days a week.',
        ],
        [
          'How many pyramids are there at Giza?',
          'Three large ones, built for Khufu, Khafre and Menkaure, with smaller queens’ pyramids beside them.',
        ],
      ],
    },
    ar: {
      title: 'أهرامات الجيزة: التذاكر والمواعيد وما تراه',
      body: [
        'بنى هنا ثلاثة ملوك من أسرة واحدة: خوفو وابنه خفرع وحفيده منكاورع. هرم خوفو أقدمها وأكبرها، وكان ارتفاعه الأصلي 481 قدمًا (146.5 مترًا). هرم خفرع أقصر منه بعشر أقدام لكنه مبني على أرض أعلى، وهرم منكاورع أقل من نصف ارتفاع أي منهما.',
        'الأهرامات هي ما يصوّره الجميع، لكن كل هرم كان مركز مجموعة أكبر. تذكر وزارة السياحة والآثار ما كان يحيط بهرم الملك: أهرامات صغيرة للملكات، وهرم جانبي كان مقبرة رمزية ثانية للملك، ومصاطب للأسرة وكبار رجال الدولة، وحفر للمراكب، ومعبدان يصل بينهما طريق صاعد.',
      ],
      facts: [
        ['بُنيت لـ', 'خوفو وخفرع ومنكاورع'],
        ['الأعلى', 'هرم خوفو، وكان ارتفاعه 481 قدمًا (146.5 م)'],
        ['الزيارة', 'كل أيام الأسبوع'],
        ['التذكرة', 'تذكرة للمنطقة، ودخول الهرم من الداخل بتذكرة مستقلة'],
        ['التراث العالمي', 'مسجلة في اليونسكو منذ 1979'],
      ],
      sections: [
        {
          heading: 'ماذا ترى على هضبة الجيزة؟',
          paragraphs: [
            'ابدأ بالقمم. هرم خفرع ما زال يحتفظ بجزء من كسوته الملساء قرب قمته؛ والهرم الأكبر الذي بلا هذه الكسوة هو هرم خوفو، والصغير هو هرم منكاورع. ولكل هرم صفحته: [[attraction:great-pyramid|هرم خوفو الأكبر]] و[[attraction:khafre-pyramid|هرم خفرع]] و[[attraction:menkaure-pyramid|هرم منكاورع]].',
            'وأسفلها يجلس [[attraction:sphinx|أبو الهول]] المنحوت من صخر الهضبة نفسها، وبجوار الهضبة يقع [[attraction:gem|المتحف المصري الكبير]].',
          ],
          figures: [
            {
              type: 'silhouettes',
              title: 'بين خوفو وخفرع عشر أقدام فقط، ومنكاورع أقل من نصف ارتفاعهما',
              unit: 'قدم',
              items: [
                { label: 'خوفو', value: 481 },
                { label: 'خفرع', value: 471 },
                { label: 'منكاورع', value: 218 },
              ],
            },
          ],
        },
        {
          heading: 'ماذا تشمل تذكرة أهرامات الجيزة؟',
          paragraphs: [
            'تذكرة المنطقة تدخلك الهضبة. أما الدخول إلى الداخل فمستقل: تذكر الوزارة أن تذكرة المنطقة لا تشمل الهرم الأكبر ولا هرم خفرع ولا هرم منكاورع ولا مقبرة مرس عنخ الثالثة ولا جبانة العمال. لكل منها تذكرة خاصة تُشترى مع تذكرة المنطقة.',
            'الأسعار تختلف حسب الجنسية، وللطلاب سعر مخفّض، وهي تتغير. لذلك لا ننقلها هنا: صفحة الوزارة، وهي أول رابط في المصادر أسفل الصفحة، تعرض الأسعار الحالية. وللسيارات تذكرة انتظار مستقلة.',
          ],
          figures: [
            {
              type: 'table',
              title: 'تذكرة واحدة للهضبة، وتذكرة إضافية لكل مكان تدخله',
              columns: ['المكان', 'التذكرة المطلوبة'],
              rows: [
                ['الهضبة والأهرامات من الخارج', 'تذكرة المنطقة'],
                ['داخل الهرم الأكبر', 'تذكرة خاصة مع تذكرة المنطقة'],
                ['داخل هرم خفرع', 'تذكرة خاصة مع تذكرة المنطقة'],
                ['داخل هرم منكاورع', 'تذكرة خاصة مع تذكرة المنطقة'],
                ['مقبرة مرس عنخ الثالثة', 'تذكرة خاصة مع تذكرة المنطقة'],
                ['جبانة العمال', 'تذكرة خاصة مع تذكرة المنطقة'],
              ],
            },
          ],
        },
        {
          heading: 'ما مواعيد زيارة أهرامات الجيزة؟',
          paragraphs: [
            'كل يوم. صفحات الوزارة، وقد راجعناها في 23 ديسمبر 2026، تذكر المواعيد بصيغتين: من 7 صباحًا إلى 5 مساءً، ومن 8 صباحًا إلى 4 عصرًا. اجعل زيارتك بين 8 صباحًا و4 عصرًا فتكون داخل الموعدين معًا.',
            'في يوم الجيزة عندنا تأتي الهضبة أولًا في الصباح، ثم المتحف بعد الغداء. الترتيب وأسبابه في [[article:giza-plateau-visit-order|الجيزة في يوم واحد]].',
          ],
        },
      ],
      faq: [
        [
          'هل يمكن دخول أهرامات الجيزة من الداخل؟',
          'نعم، بتذكرة مستقلة لكل هرم تُشترى مع تذكرة المنطقة. تذكرة المنطقة وحدها تشمل الهضبة لا داخل الأهرامات.',
        ],
        ['هل الأهرامات مفتوحة كل يوم؟', 'نعم. تذكر وزارة السياحة والآثار أن هضبة الجيزة مفتوحة طوال أيام الأسبوع.'],
        ['كم عدد أهرامات الجيزة؟', 'ثلاثة أهرامات كبيرة لخوفو وخفرع ومنكاورع، وبجوارها أهرامات صغيرة للملكات.'],
      ],
    },
  },

  sphinx: {
    sources: [MEMPHIS_EDU, NATGEO_SPHINX, EBSCO_SPHINX, LIVE_SCIENCE, MINISTRY_GIZA, UNESCO_MEMPHIS],
    en: {
      title: 'Great Sphinx of Giza: size, age and how to see it',
      body: [
        'The Great Sphinx is a lion with a king’s head, 73.5 metres long and 20 metres high. It was not built: much of it was cut straight out of the limestone bedrock of the Giza plateau and then finished with limestone blocks.',
        'Most archaeologists believe it was made for King Khafre, because it belongs to the same burial complex as his pyramid, which stands behind it. The Metropolitan Museum of Art dates his reign to about 2520–2494 BC, which makes the Sphinx about 4,500 years old.',
      ],
      facts: [
        ['Length', '73.5 metres'],
        ['Height', '20 metres'],
        ['Made for', 'King Khafre, most archaeologists believe'],
        ['Age', 'About 4,500 years'],
        ['Made of', 'The limestone bedrock of the plateau'],
      ],
      sections: [
        {
          heading: 'How big is the Great Sphinx?',
          paragraphs: [
            'From its base to the top of its head the Sphinx stands 20 metres high, and it is more than three times as long. Archaeologists think the rock it was cut from was exposed while workers were quarrying stone for the temples nearby.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'The Sphinx is more than three times as long as it is high',
              items: [
                { value: '73.5 m', label: 'Length' },
                { value: '20 m', label: 'Height' },
              ],
            },
          ],
        },
        {
          heading: 'What is the slab between the paws of the Sphinx?',
          paragraphs: [
            'It is the Dream Stela, a granite slab set up by King Thutmose IV, who reigned from about 1400 to 1390 BC. By then the Sphinx was more than a thousand years old and largely buried in sand. The stela tells of a dream in which the Sphinx promised the young prince the throne if he cleared the sand away.',
            'Later Egyptians gave it a name of their own: Hor-em-akhet, “Horus of the Horizon”. The whole story is in [[article:great-sphinx-story|the Great Sphinx: how old it is and what it is]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'More than a thousand years separate the Sphinx from the stela between its paws',
              items: [
                { label: 'Reign of Khafre', period: 'c. 2520–2494 BC', note: 'The Sphinx is carved' },
                { label: 'Reign of Thutmose IV', period: 'c. 1400–1390 BC', note: 'The Dream Stela is set up' },
              ],
            },
          ],
        },
        {
          heading: 'Do you need a separate ticket for the Sphinx?',
          paragraphs: [
            'No. The Sphinx sits on the Giza plateau, below the pyramids, and it is not among the places the Ministry of Tourism and Antiquities lists as needing a ticket of their own. The area ticket for the plateau is the one you need; what it covers is on [[attraction:giza-pyramids|the pyramids of Giza]] page.',
          ],
        },
        {
          heading: 'When do you see it on a tour?',
          paragraphs: [
            'After the three pyramids. You come down from the plateau to the Sphinx, which sits in front of Khafre’s pyramid, and then break for lunch before the Grand Egyptian Museum.',
          ],
        },
      ],
      faq: [
        ['How big is the Great Sphinx?', 'It is 73.5 metres long and 20 metres high.'],
        [
          'How old is the Sphinx?',
          'About 4,500 years, if it was made for King Khafre, as most archaeologists believe.',
        ],
        [
          'What is between the paws of the Sphinx?',
          'The Dream Stela, a granite slab set up by King Thutmose IV more than a thousand years after the Sphinx was carved.',
        ],
      ],
    },
    ar: {
      title: 'أبو الهول: حجمه وعمره وكيف تزوره',
      body: [
        'أبو الهول أسد برأس ملك، طوله 73.5 مترًا وارتفاعه 20 مترًا. وهو لم يُبنَ بناءً: نُحت معظمه مباشرة في صخر هضبة الجيزة الجيري، ثم استُكمل بكتل من الحجر الجيري.',
        'يرى أغلب علماء الآثار أنه صُنع للملك خفرع، لأنه جزء من المجموعة الجنائزية نفسها التي يتبعها هرمه القائم خلفه. ويؤرخ متحف المتروبوليتان حكم خفرع بنحو 2520–2494 قبل الميلاد، أي أن عمر أبو الهول نحو 4500 سنة.',
      ],
      facts: [
        ['الطول', '73.5 مترًا'],
        ['الارتفاع', '20 مترًا'],
        ['صُنع لـ', 'الملك خفرع، في رأي أغلب علماء الآثار'],
        ['العمر', 'نحو 4500 سنة'],
        ['المادة', 'صخر الهضبة الجيري'],
      ],
      sections: [
        {
          heading: 'كم يبلغ حجم أبو الهول؟',
          paragraphs: [
            'يرتفع أبو الهول 20 مترًا من قاعدته إلى أعلى رأسه، وطوله أكثر من ثلاثة أمثال ارتفاعه. ويرجّح علماء الآثار أن الصخرة التي نُحت منها انكشفت أثناء قطع الأحجار للمعابد المجاورة.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'طول أبو الهول أكثر من ثلاثة أمثال ارتفاعه',
              items: [
                { value: '73.5 م', label: 'الطول' },
                { value: '20 م', label: 'الارتفاع' },
              ],
            },
          ],
        },
        {
          heading: 'ما اللوحة التي بين قدمي أبو الهول؟',
          paragraphs: [
            'إنها «لوحة الحلم»، لوحة من الجرانيت أقامها الملك تحتمس الرابع الذي حكم من نحو 1400 إلى 1390 قبل الميلاد. وكان عمر أبو الهول وقتها أكثر من ألف سنة، وكان الرمل يغطي معظمه. تحكي اللوحة حلمًا وعد فيه أبو الهول الأمير الشاب بالعرش إن أزاح عنه الرمال.',
            'وسمّاه المصريون في العصور اللاحقة «حور إم آخت»، أي «حورس في الأفق». الحكاية كاملة في [[article:great-sphinx-story|أبو الهول: كم عمره وما حكايته]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'أكثر من ألف سنة بين نحت أبو الهول واللوحة التي بين قدميه',
              items: [
                { label: 'حكم خفرع', period: 'نحو 2520–2494 ق.م', note: 'نحت أبو الهول' },
                { label: 'حكم تحتمس الرابع', period: 'نحو 1400–1390 ق.م', note: 'إقامة لوحة الحلم' },
              ],
            },
          ],
        },
        {
          heading: 'هل لأبو الهول تذكرة مستقلة؟',
          paragraphs: [
            'لا. أبو الهول يقع على هضبة الجيزة أسفل الأهرامات، وليس ضمن الأماكن التي تذكر وزارة السياحة والآثار أن لها تذكرة خاصة. تكفيك تذكرة منطقة الهضبة، وما تشمله مشروح في صفحة [[attraction:giza-pyramids|أهرامات الجيزة]].',
          ],
        },
        {
          heading: 'متى تراه في الجولة؟',
          paragraphs: [
            'بعد الأهرامات الثلاثة. تنزل من الهضبة إلى أبو الهول الجالس أمام هرم خفرع، ثم استراحة الغداء قبل المتحف المصري الكبير.',
          ],
        },
      ],
      faq: [
        ['كم يبلغ حجم أبو الهول؟', 'طوله 73.5 مترًا وارتفاعه 20 مترًا.'],
        ['كم عمر أبو الهول؟', 'نحو 4500 سنة، إن كان قد صُنع للملك خفرع كما يرى أغلب علماء الآثار.'],
        [
          'ما اللوحة التي بين قدمي أبو الهول؟',
          '«لوحة الحلم»، لوحة من الجرانيت أقامها الملك تحتمس الرابع بعد أكثر من ألف سنة من نحت أبو الهول.',
        ],
      ],
    },
  },

  gem: {
    sources: [GEM_TICKETS, GEM_VISIT, PAST_GEM, PAST_GEM_GALLERIES, LP_GEM],
    verified: {
      at: CHECKED,
      source: 'Grand Egyptian Museum, official ticketing website',
      sourceAr: 'الموقع الرسمي لتذاكر المتحف المصري الكبير',
      sourceDe: 'Großes Ägyptisches Museum, offizielle Ticketseite',
    },
    en: {
      title: 'Grand Egyptian Museum: what to see, tickets and hours',
      body: [
        'The Grand Egyptian Museum stands beside the pyramids of Giza and has been fully open since November 2025. It calls itself the world’s largest museum dedicated to a single civilisation.',
        'One admission ticket covers the Tutankhamun Galleries, the twelve Main Galleries, the Grand Hall, the Grand Staircase, Khufu’s Boats Museum and the gardens outside.',
      ],
      facts: [
        ['Where', 'Beside the Giza pyramids'],
        ['Fully open since', 'November 2025'],
        ['Galleries open', '9:00 AM, every day'],
        ['Late evenings', 'Wednesday and Saturday, until 9:00 PM'],
        ['Last entry', 'One hour before the galleries close'],
        ['Tutankhamun Galleries', 'More than 5,000 objects'],
      ],
      sections: [
        {
          heading: 'What is inside the Grand Egyptian Museum?',
          paragraphs: [
            'You meet it in this order: the Hanging Obelisk outside, the Grand Hall with the standing colossus of Ramesses II, the Grand Staircase lined with large statues, the Main Galleries at its top, and the Tutankhamun Galleries, which show the objects from his tomb together. Khufu’s Boats Museum is a separate building at the back.',
            'Room by room: [[article:gem-what-to-see|what to see in the Grand Egyptian Museum]]. The story behind the best-known galleries: [[article:tutankhamun-tomb-and-treasure|Tutankhamun’s tomb and treasure]].',
          ],
          figures: [
            {
              type: 'steps',
              title: 'The museum in the order you meet it',
              items: [
                { title: 'Hanging Obelisk', text: 'Outside, before the entrance.' },
                { title: 'Grand Hall', text: 'The atrium, with the standing colossus of Ramesses II.' },
                { title: 'Grand Staircase', text: 'Lined with large statues, with a view to the pyramids.' },
                { title: 'Main Galleries', text: 'Twelve galleries, reached from the top of the staircase.' },
                { title: 'Tutankhamun Galleries', text: 'The objects from his tomb, shown together.' },
                { title: 'Khufu’s Boats Museum', text: 'A separate building at the back.' },
              ],
            },
          ],
        },
        {
          heading: 'What are the Grand Egyptian Museum opening hours?',
          paragraphs: [
            'The galleries open at 9:00 AM every day and close at 6:00 PM, or at 9:00 PM on Wednesdays and Saturdays. Last entry is one hour before the galleries close. We read this on the museum’s official ticketing website on 23 December 2026.',
          ],
          figures: [
            {
              type: 'week',
              title: 'Gallery hours through the week',
              caption: 'Wednesday and Saturday are the late days.',
              items: [
                { day: 'Sunday', hours: '9:00 – 18:00' },
                { day: 'Monday', hours: '9:00 – 18:00' },
                { day: 'Tuesday', hours: '9:00 – 18:00' },
                { day: 'Wednesday', hours: '9:00 – 21:00', late: true, note: 'Late evening' },
                { day: 'Thursday', hours: '9:00 – 18:00' },
                { day: 'Friday', hours: '9:00 – 18:00' },
                { day: 'Saturday', hours: '9:00 – 21:00', late: true, note: 'Late evening' },
              ],
            },
          ],
        },
        {
          heading: 'How do Grand Egyptian Museum tickets work?',
          paragraphs: [
            'You book a date and an entry time on the museum’s official ticketing website, which the museum says is the only official place to buy them. A ticket is for one entry, and it is not refunded or exchanged once bought.',
            'The price depends on nationality and age, and the website shows it for your category, so we do not copy it here. The rules that catch visitors out are in [[article:gem-tickets-hours|Grand Egyptian Museum tickets and opening hours]].',
          ],
        },
      ],
      faq: [
        ['Is the Grand Egyptian Museum open now?', 'Yes. It has been fully open since November 2025.'],
        [
          'How long do you need at the Grand Egyptian Museum?',
          'More than most visitors plan for. Writers who know the collection report spending two or three full days without finishing; with half a day, choose what matters to you before you go in.',
        ],
        [
          'Is the Grand Egyptian Museum next to the pyramids?',
          'Yes. It stands beside the Giza plateau, and our Giza tour visits both on the same day.',
        ],
      ],
    },
    ar: {
      title: 'المتحف المصري الكبير: ماذا ترى والتذاكر والمواعيد',
      body: [
        'يقع المتحف المصري الكبير بجوار أهرامات الجيزة، وهو مفتوح بالكامل منذ نوفمبر 2025. ويصف نفسه بأنه أكبر متحف في العالم مخصص لحضارة واحدة.',
        'تذكرة الدخول الواحدة تشمل قاعات توت عنخ آمون، والقاعات الرئيسية الاثنتي عشرة، والبهو العظيم، والدرج العظيم، ومتحف مراكب خوفو، والحدائق الخارجية.',
      ],
      facts: [
        ['الموقع', 'بجوار أهرامات الجيزة'],
        ['مفتوح بالكامل منذ', 'نوفمبر 2025'],
        ['فتح القاعات', '9 صباحًا كل يوم'],
        ['أيام السهر', 'الأربعاء والسبت حتى 9 مساءً'],
        ['آخر دخول', 'قبل إغلاق القاعات بساعة'],
        ['قاعات توت عنخ آمون', 'أكثر من 5000 قطعة'],
      ],
      sections: [
        {
          heading: 'ماذا يوجد داخل المتحف المصري الكبير؟',
          paragraphs: [
            'تقابله بهذا الترتيب: المسلة المعلقة في الخارج، ثم البهو العظيم وفيه تمثال رمسيس الثاني الواقف، ثم الدرج العظيم المصطفّة عليه التماثيل الكبيرة، ثم القاعات الرئيسية في أعلاه، ثم قاعات توت عنخ آمون التي تعرض مقتنيات مقبرته مجتمعة. أما متحف مراكب خوفو فمبنى مستقل في الخلف.',
            'قاعة قاعة: [[article:gem-what-to-see|ماذا ترى في المتحف المصري الكبير]]. وحكاية أشهر قاعاته: [[article:tutankhamun-tomb-and-treasure|مقبرة توت عنخ آمون وكنزه]].',
          ],
          figures: [
            {
              type: 'steps',
              title: 'المتحف بالترتيب الذي تقابله',
              items: [
                { title: 'المسلة المعلقة', text: 'في الخارج قبل المدخل.' },
                { title: 'البهو العظيم', text: 'وفيه تمثال رمسيس الثاني الواقف.' },
                { title: 'الدرج العظيم', text: 'تصطف عليه التماثيل الكبيرة، ويطل على الأهرامات.' },
                { title: 'القاعات الرئيسية', text: 'اثنتا عشرة قاعة تصل إليها من أعلى الدرج.' },
                { title: 'قاعات توت عنخ آمون', text: 'مقتنيات مقبرته معروضة معًا.' },
                { title: 'متحف مراكب خوفو', text: 'مبنى مستقل في الخلف.' },
              ],
            },
          ],
        },
        {
          heading: 'ما مواعيد المتحف المصري الكبير؟',
          paragraphs: [
            'تفتح القاعات 9 صباحًا كل يوم وتغلق 6 مساءً، أو 9 مساءً يومي الأربعاء والسبت. وآخر دخول قبل إغلاق القاعات بساعة. راجعنا ذلك في الموقع الرسمي لتذاكر المتحف في 23 ديسمبر 2026.',
          ],
          figures: [
            {
              type: 'week',
              title: 'مواعيد القاعات خلال الأسبوع',
              caption: 'الأربعاء والسبت يوما السهر.',
              items: [
                { day: 'الأحد', hours: '9:00 – 18:00' },
                { day: 'الاثنين', hours: '9:00 – 18:00' },
                { day: 'الثلاثاء', hours: '9:00 – 18:00' },
                { day: 'الأربعاء', hours: '9:00 – 21:00', late: true, note: 'سهرة' },
                { day: 'الخميس', hours: '9:00 – 18:00' },
                { day: 'الجمعة', hours: '9:00 – 18:00' },
                { day: 'السبت', hours: '9:00 – 21:00', late: true, note: 'سهرة' },
              ],
            },
          ],
        },
        {
          heading: 'كيف تُحجز تذاكر المتحف المصري الكبير؟',
          paragraphs: [
            'تحجز يومًا وموعد دخول من الموقع الرسمي لتذاكر المتحف، وهو بحسب المتحف المنفذ الرسمي الوحيد لشرائها. التذكرة لدخول واحد، ولا تُسترد ولا تُستبدل بعد الشراء.',
            'السعر يختلف حسب الجنسية والسن، والموقع يعرضه لفئتك، ولذلك لا ننقله هنا. القواعد التي تفاجئ الزوار مشروحة في [[article:gem-tickets-hours|تذاكر المتحف المصري الكبير ومواعيده]].',
          ],
        },
      ],
      faq: [
        ['هل المتحف المصري الكبير مفتوح الآن؟', 'نعم. وهو مفتوح بالكامل منذ نوفمبر 2025.'],
        [
          'كم من الوقت تحتاج في المتحف المصري الكبير؟',
          'أكثر مما يتوقعه أغلب الزوار. من يعرفون المجموعة يذكرون أنهم قضوا يومين أو ثلاثة كاملة ولم ينتهوا؛ فإن كان معك نصف يوم فاختر ما يهمك قبل الدخول.',
        ],
        [
          'هل المتحف المصري الكبير بجوار الأهرامات؟',
          'نعم. يقع بجوار هضبة الجيزة، وجولة الجيزة عندنا تزور الاثنين في اليوم نفسه.',
        ],
      ],
    },
  },
};
