import { LIVE_SCIENCE, LS_AGE, LS_STEP, NATGEO_EDU, WHE_DJOSER } from './history/sources';
import { BY_MINISTRY, MINISTRY_SAQQARA, MINISTRY_SERAPEUM, UNESCO_MEMPHIS, src } from './place-kit';
import type { PlacePage } from './place-kit';

const MINISTRY_SOUTHERN_TOMB = src(
  'Ministry of Tourism and Antiquities: The Southern Tomb (Djoser’s complex as the oldest stone building; found in 1928)',
  'وزارة السياحة والآثار: المقبرة الجنوبية (مجموعة زوسر أقدم بناء حجري، واكتشافها عام 1928)',
  'https://egymonuments.gov.eg/en/monuments/the-southern-tomb',
);
const MINISTRY_IMHOTEP_MUSEUM = src(
  'Ministry of Tourism and Antiquities: Imhotep Museum (six halls of finds from Saqqara)',
  'وزارة السياحة والآثار: متحف إيمحتب (ست قاعات لمكتشفات سقارة)',
  'https://egymonuments.gov.eg/en/museums/imhotep-museum',
);
const LP_MEMPHIS = src(
  'Lonely Planet: Mit Rahina (the open-air museum, its colossus, the alabaster sphinx, the Apis embalming beds)',
  'لونلي بلانت: ميت رهينة (المتحف المفتوح وتمثاله الضخم وأبو الهول المرمري وأسرّة تحنيط عجول أبيس)',
  'https://www.lonelyplanet.com/points-of-interest/memphis/1427164',
);
const NATGEO_COLOSSUS = src(
  'National Geographic: the colossus of Ramses moves to the Grand Egyptian Museum (from Aswan to the temple of Ptah)',
  'ناشيونال جيوغرافيك: تمثال رمسيس ينتقل إلى المتحف المصري الكبير (من أسوان إلى معبد بتاح)',
  'https://www.nationalgeographic.com/history/article/colossus-ramses-statue-move-cairo-egypt-museum',
);

/** The pyramid fields south of Giza: Saqqara, Dahshur and the city they served, Memphis. */
export const FIELDS_PAGES: Readonly<Record<string, PlacePage>> = {
  saqqara: {
    sources: [
      MINISTRY_SAQQARA,
      MINISTRY_SERAPEUM,
      MINISTRY_SOUTHERN_TOMB,
      MINISTRY_IMHOTEP_MUSEUM,
      UNESCO_MEMPHIS,
      LS_STEP,
      LS_AGE,
      WHE_DJOSER,
    ],
    verified: BY_MINISTRY,
    en: {
      title: 'Saqqara: the Step Pyramid, tombs and how to visit',
      body: [
        'Saqqara is one of the main cemeteries of ancient Memphis, about 40 km south-west of Cairo. Kings and nobles were buried here from Egypt’s first dynasties onward, and it holds the country’s first pyramid: the Step Pyramid of Djoser, built about 4,700 years ago.',
        'Its name probably comes from Sokar, the god of this necropolis.',
      ],
      facts: [
        ['Where', 'About 40 km south-west of Cairo'],
        ['Known for', 'The Step Pyramid of Djoser, Egypt’s first pyramid'],
        ['Also here', 'The Serapeum, nobles’ tombs, the Imhotep Museum'],
        ['Open', '8:00 AM to 4:00 PM'],
        ['World Heritage', 'Part of “Memphis and its Necropolis”'],
      ],
      sections: [
        {
          heading: 'What do you see at Saqqara?',
          paragraphs: [
            'First, [[attraction:step-pyramid|the Step Pyramid of Djoser]] and the walled complex around it, which the Ministry of Tourism and Antiquities describes as the oldest stone building of the ancient world. At its south-west corner is the Southern Tomb, found in 1928.',
            'The pyramid of Unas, a later king, holds the oldest texts carved in a burial chamber: the Pyramid Texts, meant to protect the king in the afterlife. Around the pyramids are the decorated tombs of Old Kingdom nobles, such as Mereruka’s, and tombs of later ages. One was made for Horemheb, who was never buried in it: he later built another in the Valley of the Kings.',
            'The Serapeum is unlike anything else on the site: underground galleries where the sacred Apis bulls were buried, from the Eighteenth Dynasty to the Ptolemaic period. The Imhotep Museum, named after the man who directed the building of the Step Pyramid, shows finds from Saqqara in six halls.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Saqqara in six stops',
              items: [
                { title: 'Step Pyramid complex', text: 'Egypt’s first pyramid, inside its walled enclosure.' },
                { title: 'Southern Tomb', text: 'At the south-west corner of the complex. Found in 1928.' },
                { title: 'Pyramid of Unas', text: 'The oldest texts carved in a burial chamber.' },
                { title: 'Nobles’ tombs', text: 'Decorated Old Kingdom tombs, such as Mereruka’s.' },
                { title: 'Serapeum', text: 'Underground galleries for the sacred Apis bulls.' },
                { title: 'Imhotep Museum', text: 'Six halls of finds from the site.' },
              ],
            },
          ],
        },
        {
          heading: 'What does the Saqqara ticket cover?',
          paragraphs: [
            'The site ticket covers the area. The Ministry lists separate tickets for the inside of the Pyramid of Djoser, the Southern Tomb, the Serapeum, the tomb of Mereruka, and the nobles’ and New Kingdom tombs.',
            'It also sells an inclusive ticket that covers the site, the Imhotep Museum, the nobles’ tombs, the New Kingdom tombs and the tombs of Mereruka and Mehu. The inside of the Step Pyramid, the Southern Tomb and the Serapeum are not on its list.',
            'Prices differ by nationality and change, so we link to them and do not copy them: the Ministry’s Saqqara page is the first source below. It gives the site’s hours as 8:00 AM to 4:00 PM, read on 23 December 2026.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Three kinds of ticket at Saqqara',
              columns: ['Ticket', 'What it covers'],
              rows: [
                ['Site ticket', 'The Saqqara area'],
                [
                  'Inclusive ticket',
                  'The site, the Imhotep Museum, the nobles’ tombs, the New Kingdom tombs, the tombs of Mereruka and Mehu',
                ],
                ['Separate tickets', 'Inside the Pyramid of Djoser; the Southern Tomb; the Serapeum'],
              ],
            },
          ],
        },
        {
          heading: 'How do you visit Saqqara?',
          paragraphs: [
            'With [[attraction:dahshur|Dahshur]] and [[attraction:memphis|Memphis]], in one day south of Giza. Seeing the pyramids in the order they were built makes the Great Pyramid easier to understand when you reach it: [[article:from-saqqara-to-giza|how the pyramid got its shape]].',
          ],
        },
      ],
      faq: [
        [
          'What is Saqqara known for?',
          'The Step Pyramid of Djoser, the first pyramid built in Egypt, about 4,700 years ago; the decorated tombs of nobles; and the Serapeum, where the sacred Apis bulls were buried.',
        ],
        [
          'Can you go inside the Step Pyramid?',
          'The Ministry of Tourism and Antiquities sells a separate ticket for the Pyramid of Djoser, in addition to the site ticket.',
        ],
        [
          'How far is Saqqara from Cairo?',
          'About 40 km to the south-west, according to the Ministry of Tourism and Antiquities.',
        ],
      ],
    },
    ar: {
      title: 'سقارة: الهرم المدرج والمقابر وكيف تزورها',
      body: [
        'سقارة من أهم جبانات ممفيس القديمة، وتقع على بعد نحو 40 كم جنوب غرب القاهرة. دُفن فيها ملوك ونبلاء منذ الأسرات الأولى، وفيها أول هرم في مصر: هرم زوسر المدرج الذي بُني قبل نحو 4700 سنة.',
        'ويُرجَّح أن اسمها مشتق من «سوكر»، إله هذه الجبانة.',
      ],
      facts: [
        ['الموقع', 'نحو 40 كم جنوب غرب القاهرة'],
        ['تشتهر بـ', 'هرم زوسر المدرج، أول هرم في مصر'],
        ['وفيها أيضًا', 'السرابيوم ومقابر النبلاء ومتحف إيمحتب'],
        ['المواعيد', 'من 8 صباحًا إلى 4 عصرًا'],
        ['التراث العالمي', 'جزء من موقع «ممفيس ومقبرتها»'],
      ],
      sections: [
        {
          heading: 'ماذا ترى في سقارة؟',
          paragraphs: [
            'أولًا [[attraction:step-pyramid|هرم زوسر المدرج]] والمجموعة المسوّرة من حوله، وتصفها وزارة السياحة والآثار بأنها أقدم بناء حجري في العالم القديم. وفي ركنها الجنوبي الغربي المقبرة الجنوبية التي اكتُشفت عام 1928.',
            'وفي هرم أوناس، وهو ملك لاحق، أقدم نصوص نُقشت في حجرة دفن: «نصوص الأهرام» التي كانت تحمي الملك في العالم الآخر. وحول الأهرامات مقابر نبلاء الدولة القديمة المزينة بالنقوش، مثل مقبرة مريروكا، ومقابر من عصور لاحقة. إحداها أُعدّت لحور محب لكنه لم يُدفن فيها، فقد بنى لاحقًا مقبرة أخرى في وادي الملوك.',
            'أما السرابيوم فلا يشبه شيئًا آخر في الموقع: سراديب تحت الأرض دُفنت فيها عجول أبيس المقدسة، من الأسرة الثامنة عشرة حتى العصر البطلمي. ويعرض متحف إيمحتب، المسمى باسم من أشرف على بناء الهرم المدرج، مكتشفات سقارة في ست قاعات.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'سقارة في ست محطات',
              items: [
                { title: 'مجموعة الهرم المدرج', text: 'أول هرم في مصر داخل سوره.' },
                { title: 'المقبرة الجنوبية', text: 'في الركن الجنوبي الغربي من المجموعة. اكتُشفت عام 1928.' },
                { title: 'هرم أوناس', text: 'أقدم نصوص منقوشة في حجرة دفن.' },
                { title: 'مقابر النبلاء', text: 'مقابر مزينة من الدولة القديمة، مثل مقبرة مريروكا.' },
                { title: 'السرابيوم', text: 'سراديب تحت الأرض لعجول أبيس المقدسة.' },
                { title: 'متحف إيمحتب', text: 'ست قاعات لمكتشفات الموقع.' },
              ],
            },
          ],
        },
        {
          heading: 'ماذا تشمل تذكرة سقارة؟',
          paragraphs: [
            'تذكرة الموقع تشمل المنطقة. وتذكر الوزارة تذاكر مستقلة لدخول هرم زوسر من الداخل، وللمقبرة الجنوبية، وللسرابيوم، ولمقبرة مريروكا، ولمقابر النبلاء ومقابر الدولة الحديثة.',
            'وهناك تذكرة شاملة تغطي الموقع ومتحف إيمحتب ومقابر النبلاء ومقابر الدولة الحديثة ومقبرتي مريروكا ومحو. أما داخل الهرم المدرج والمقبرة الجنوبية والسرابيوم فليست ضمنها.',
            'الأسعار تختلف حسب الجنسية وتتغير، ولذلك نحيل إليها ولا ننقلها: صفحة سقارة في موقع الوزارة هي أول مصدر أسفل الصفحة. وتذكر أن مواعيد الموقع من 8 صباحًا إلى 4 عصرًا، وقد راجعناها في 23 ديسمبر 2026.',
          ],
          figures: [
            {
              type: 'table',
              title: 'ثلاثة أنواع من التذاكر في سقارة',
              columns: ['التذكرة', 'ما تشمله'],
              rows: [
                ['تذكرة الموقع', 'منطقة سقارة'],
                [
                  'التذكرة الشاملة',
                  'الموقع، ومتحف إيمحتب، ومقابر النبلاء، ومقابر الدولة الحديثة، ومقبرتا مريروكا ومحو',
                ],
                ['تذاكر مستقلة', 'داخل هرم زوسر، والمقبرة الجنوبية، والسرابيوم'],
              ],
            },
          ],
        },
        {
          heading: 'كيف تزور سقارة؟',
          paragraphs: [
            'مع [[attraction:dahshur|دهشور]] و[[attraction:memphis|ممفيس]] في يوم واحد جنوب الجيزة. رؤية الأهرامات بترتيب بنائها تجعل الهرم الأكبر أوضح حين تصل إليه: [[article:from-saqqara-to-giza|كيف وصل الهرم إلى شكله]].',
          ],
        },
      ],
      faq: [
        [
          'بماذا تشتهر سقارة؟',
          'بهرم زوسر المدرج، أول هرم بُني في مصر قبل نحو 4700 سنة، وبمقابر النبلاء المزينة، وبالسرابيوم الذي دُفنت فيه عجول أبيس المقدسة.',
        ],
        [
          'هل يمكن دخول الهرم المدرج من الداخل؟',
          'تبيع وزارة السياحة والآثار تذكرة مستقلة لهرم زوسر، تُضاف إلى تذكرة الموقع.',
        ],
        ['كم تبعد سقارة عن القاهرة؟', 'نحو 40 كم إلى الجنوب الغربي، بحسب وزارة السياحة والآثار.'],
      ],
    },
  },

  dahshur: {
    sources: [UNESCO_MEMPHIS, LS_AGE, NATGEO_EDU, LIVE_SCIENCE, LS_STEP],
    en: {
      title: 'Dahshur: the Bent Pyramid and the Red Pyramid',
      body: [
        'Dahshur is where the pyramid became a pyramid. King Sneferu, who reigned from about 2575 to 2551 BC, built the first smooth-sided pyramids here, at the southern end of the pyramid fields.',
        'There are two to see. [[attraction:bent-pyramid|The Bent Pyramid]] is named for the way its slope changes partway up. [[attraction:red-pyramid|The Red Pyramid]], named for the colour of its stone, is believed to be the first that was designed as a true pyramid from the start.',
      ],
      facts: [
        ['Built by', 'King Sneferu'],
        ['His reign', 'About 2575–2551 BC'],
        ['Pyramids', 'The Bent Pyramid and the Red Pyramid'],
        ['Where', 'The southern end of the pyramid fields'],
        ['World Heritage', 'Part of “Memphis and its Necropolis”'],
      ],
      sections: [
        {
          heading: 'Why does Dahshur matter?',
          paragraphs: [
            'Because it stands between the two pyramids everyone knows. Before it came the Step Pyramid at Saqqara, built in six layers. After it came the Great Pyramid at Giza, built for Khufu, whose reign began in the year Sneferu’s ended.',
            'So the Bent Pyramid, the Red Pyramid and the Great Pyramid belong to two reigns that follow one another. At Dahshur you watch the builders work the shape out.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Five stages from a flat tomb to the Great Pyramid',
              items: [
                { title: 'Mastaba', text: 'A flat, rectangular tomb.' },
                { title: 'Step Pyramid, Saqqara', text: 'Six layers, built for Djoser. The first pyramid.' },
                { title: 'Bent Pyramid, Dahshur', text: 'Smooth sides, with a slope that changes partway up.' },
                { title: 'Red Pyramid, Dahshur', text: 'Planned as a true pyramid from the start.' },
                { title: 'Great Pyramid, Giza', text: 'Built for Khufu, Sneferu’s successor.' },
              ],
            },
          ],
        },
        {
          heading: 'How do you visit Dahshur?',
          paragraphs: [
            'Together with [[attraction:saqqara|Saqqara]], which lies along the same edge of the desert, and [[attraction:memphis|Memphis]]. Our pyramid-fields day takes them in one go, so by the time you stand at Giza you have seen how the shape was reached.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Two reigns took the pyramid from Dahshur to Giza',
              items: [
                { label: 'Sneferu', period: 'c. 2575–2551 BC', note: 'Bent and Red pyramids, Dahshur' },
                { label: 'Khufu', period: 'c. 2551–2528 BC', note: 'Great Pyramid, Giza' },
              ],
            },
          ],
        },
      ],
      faq: [
        ['What is at Dahshur?', 'Two pyramids of King Sneferu: the Bent Pyramid and the Red Pyramid.'],
        [
          'Is Dahshur older than Giza?',
          'Yes. Sneferu built at Dahshur, and his successor Khufu built the Great Pyramid at Giza.',
        ],
        [
          'Can you see Dahshur and Saqqara on the same day?',
          'Yes. They lie south of Giza along the same edge of the desert and are visited together.',
        ],
      ],
    },
    ar: {
      title: 'دهشور: الهرم المنحني والهرم الأحمر',
      body: [
        'في دهشور صار الهرم هرمًا. هنا، في الطرف الجنوبي لحقول الأهرامات، بنى الملك سنفرو الذي حكم من نحو 2575 إلى 2551 قبل الميلاد أول الأهرامات ذات الأوجه الملساء.',
        'وفيها هرمان. [[attraction:bent-pyramid|الهرم المنحني]] سُمّي كذلك لأن ميل أوجهه يتغير في منتصف ارتفاعه. و[[attraction:red-pyramid|الهرم الأحمر]]، المسمى بلون حجره، يُعتقد أنه أول هرم صُمّم هرمًا كاملًا من البداية.',
      ],
      facts: [
        ['بناها', 'الملك سنفرو'],
        ['فترة حكمه', 'نحو 2575–2551 ق.م'],
        ['الأهرامات', 'الهرم المنحني والهرم الأحمر'],
        ['الموقع', 'الطرف الجنوبي لحقول الأهرامات'],
        ['التراث العالمي', 'جزء من موقع «ممفيس ومقبرتها»'],
      ],
      sections: [
        {
          heading: 'لماذا تهم دهشور؟',
          paragraphs: [
            'لأنها تقع بين الهرمين اللذين يعرفهما الجميع. قبلها جاء الهرم المدرج في سقارة بطبقاته الست، وبعدها جاء الهرم الأكبر في الجيزة الذي بُني لخوفو، وقد بدأ حكمه في السنة التي انتهى فيها حكم سنفرو.',
            'فالهرم المنحني والهرم الأحمر والهرم الأكبر تنتمي إلى عهدين متتاليين. وفي دهشور ترى البنّائين وهم يصلون إلى الشكل.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'خمس مراحل من المقبرة المسطحة إلى الهرم الأكبر',
              items: [
                { title: 'المصطبة', text: 'مقبرة مسطحة مستطيلة.' },
                { title: 'الهرم المدرج، سقارة', text: 'ست طبقات، بُني لزوسر. أول هرم.' },
                { title: 'الهرم المنحني، دهشور', text: 'أوجه ملساء يتغير ميلها في منتصف الارتفاع.' },
                { title: 'الهرم الأحمر، دهشور', text: 'صُمّم هرمًا كاملًا من البداية.' },
                { title: 'الهرم الأكبر، الجيزة', text: 'بُني لخوفو خليفة سنفرو.' },
              ],
            },
          ],
        },
        {
          heading: 'كيف تزور دهشور؟',
          paragraphs: [
            'مع [[attraction:saqqara|سقارة]] الواقعة على حافة الصحراء نفسها، ومع [[attraction:memphis|ممفيس]]. يوم حقول الأهرامات عندنا يجمعها معًا، فحين تقف في الجيزة تكون قد رأيت كيف وصل البنّاؤون إلى الشكل.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'عهدان نقلا الهرم من دهشور إلى الجيزة',
              items: [
                { label: 'سنفرو', period: 'نحو 2575–2551 ق.م', note: 'الهرمان المنحني والأحمر، دهشور' },
                { label: 'خوفو', period: 'نحو 2551–2528 ق.م', note: 'الهرم الأكبر، الجيزة' },
              ],
            },
          ],
        },
      ],
      faq: [
        ['ماذا يوجد في دهشور؟', 'هرمان للملك سنفرو: الهرم المنحني والهرم الأحمر.'],
        ['هل دهشور أقدم من الجيزة؟', 'نعم. بنى سنفرو في دهشور، وبنى خليفته خوفو الهرم الأكبر في الجيزة.'],
        ['هل يمكن زيارة دهشور وسقارة في يوم واحد؟', 'نعم. تقعان جنوب الجيزة على حافة الصحراء نفسها، وتُزاران معًا.'],
      ],
    },
  },

  memphis: {
    sources: [UNESCO_MEMPHIS, LP_MEMPHIS, NATGEO_COLOSSUS, MINISTRY_SERAPEUM, MINISTRY_SAQQARA],
    en: {
      title: 'Memphis, Egypt: the open-air museum at Mit Rahina',
      body: [
        'Memphis was a capital of ancient Egypt, and Saqqara was one of its main cemeteries. Little of the city is left above ground: what you visit today is an open-air museum in the village of Mit Rahina.',
        'The museum is built around one object, a fallen colossal statue of Ramesses II carved in limestone.',
      ],
      facts: [
        ['What it was', 'A capital of ancient Egypt'],
        ['Today', 'An open-air museum at Mit Rahina'],
        ['Centrepiece', 'A fallen limestone colossus of Ramesses II'],
        ['Also here', 'An alabaster sphinx of the New Kingdom'],
        ['God of the city', 'Ptah'],
        ['World Heritage', 'Listed by UNESCO in 1979'],
      ],
      sections: [
        {
          heading: 'What do you see at Memphis?',
          paragraphs: [
            'The fallen colossus first. Then, in the garden around it, an alabaster sphinx of the New Kingdom, other statues of Ramesses II, and the huge stone beds on which the sacred Apis bulls were mummified before they were placed in the Serapeum at Saqqara.',
            'Memphis was the cult centre of the god Ptah, and the Apis bulls were associated with him. That is why a stop here makes sense of the Serapeum.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Three things to see at Mit Rahina',
              items: [
                { title: 'The fallen colossus', text: 'Ramesses II in limestone. The museum is built around it.' },
                { title: 'The alabaster sphinx', text: 'From the New Kingdom, in the garden.' },
                { title: 'The embalming beds', text: 'Stone beds on which the Apis bulls were mummified.' },
              ],
            },
          ],
        },
        {
          heading: 'What links Memphis to the Grand Egyptian Museum?',
          paragraphs: [
            'A statue. The standing colossus of Ramesses II in the Grand Hall of [[attraction:gem|the Grand Egyptian Museum]] began its story here: it was brought from the quarries of Aswan to the temple of Ptah at Memphis in the thirteenth century BC.',
            'In modern times it stood in Ramses Square in Cairo, until it was moved to the museum’s site at Giza in 2006.',
          ],
        },
        {
          heading: 'How do you visit Memphis?',
          paragraphs: [
            'As a stop on the day that covers [[attraction:saqqara|Saqqara]] and [[attraction:dahshur|Dahshur]]. It is the only one of the three that shows the city, not its tombs.',
          ],
        },
      ],
      faq: [
        [
          'What is there to see at Memphis in Egypt?',
          'An open-air museum built around a fallen colossal statue of Ramesses II, with an alabaster sphinx and the stone beds on which the Apis bulls were mummified.',
        ],
        [
          'Is Memphis the same as Mit Rahina?',
          'Mit Rahina is the modern village on the site of ancient Memphis. The open-air museum is there.',
        ],
        [
          'Where did the Ramesses statue in the Grand Egyptian Museum come from?',
          'From Memphis. It was brought from the quarries of Aswan to the temple of Ptah there in the thirteenth century BC.',
        ],
      ],
    },
    ar: {
      title: 'ممفيس: المتحف المفتوح في ميت رهينة',
      body: [
        'كانت ممفيس عاصمة لمصر القديمة، وكانت سقارة من أهم جباناتها. لم يبقَ من المدينة فوق الأرض إلا القليل: ما تزوره اليوم متحف مفتوح في قرية ميت رهينة.',
        'والمتحف مبني حول قطعة واحدة: تمثال ضخم لرمسيس الثاني من الحجر الجيري، راقد على الأرض.',
      ],
      facts: [
        ['ما كانت', 'عاصمة لمصر القديمة'],
        ['اليوم', 'متحف مفتوح في ميت رهينة'],
        ['أهم ما فيه', 'تمثال رمسيس الثاني الراقد من الحجر الجيري'],
        ['وفيه أيضًا', 'تمثال أبو الهول من المرمر، من الدولة الحديثة'],
        ['إله المدينة', 'بتاح'],
        ['التراث العالمي', 'مسجلة في اليونسكو منذ 1979'],
      ],
      sections: [
        {
          heading: 'ماذا ترى في ممفيس؟',
          paragraphs: [
            'التمثال الراقد أولًا. ثم في الحديقة من حوله تمثال أبو الهول من المرمر من عصر الدولة الحديثة، وتماثيل أخرى لرمسيس الثاني، والأسرّة الحجرية الضخمة التي كانت تُحنَّط عليها عجول أبيس المقدسة قبل وضعها في السرابيوم بسقارة.',
            'كانت ممفيس مركز عبادة الإله بتاح، وكانت عجول أبيس مرتبطة به. ولهذا تساعدك هذه المحطة على فهم السرابيوم.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'ثلاثة أشياء تراها في ميت رهينة',
              items: [
                { title: 'التمثال الراقد', text: 'رمسيس الثاني من الحجر الجيري. المتحف مبني حوله.' },
                { title: 'أبو الهول المرمري', text: 'من الدولة الحديثة، في الحديقة.' },
                { title: 'أسرّة التحنيط', text: 'أسرّة حجرية كانت تُحنَّط عليها عجول أبيس.' },
              ],
            },
          ],
        },
        {
          heading: 'ما علاقة ممفيس بالمتحف المصري الكبير؟',
          paragraphs: [
            'تمثال. تمثال رمسيس الثاني الواقف في البهو العظيم بـ[[attraction:gem|المتحف المصري الكبير]] بدأت حكايته هنا: نُقل من محاجر أسوان إلى معبد بتاح في ممفيس في القرن الثالث عشر قبل الميلاد.',
            'وفي العصر الحديث وقف في ميدان رمسيس بالقاهرة، إلى أن نُقل إلى موقع المتحف في الجيزة عام 2006.',
          ],
        },
        {
          heading: 'كيف تزور ممفيس؟',
          paragraphs: [
            'محطة في اليوم الذي يشمل [[attraction:saqqara|سقارة]] و[[attraction:dahshur|دهشور]]. وهي الوحيدة بين الثلاث التي تريك المدينة لا مقابرها.',
          ],
        },
      ],
      faq: [
        [
          'ماذا يوجد في ممفيس؟',
          'متحف مفتوح مبني حول تمثال ضخم راقد لرمسيس الثاني، وفيه تمثال أبو الهول من المرمر والأسرّة الحجرية التي كانت تُحنَّط عليها عجول أبيس.',
        ],
        ['هل ممفيس هي ميت رهينة؟', 'ميت رهينة هي القرية الحالية القائمة على موقع ممفيس القديمة، وفيها المتحف المفتوح.'],
        [
          'من أين جاء تمثال رمسيس الموجود في المتحف المصري الكبير؟',
          'من ممفيس. نُقل من محاجر أسوان إلى معبد بتاح هناك في القرن الثالث عشر قبل الميلاد.',
        ],
      ],
    },
  },
};
