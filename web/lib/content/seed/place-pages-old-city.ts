import {
  ARCHNET_AZHAR,
  ARCHNET_CITADEL,
  ARCHNET_HASAN,
  CAIRO_GOV_CITADEL,
  CAIRO_GOV_CITADEL_VISIT,
  EGYMON_MUIZZ,
  EGYPT_TODAY_MUIZZ,
  MIT_AZHAR,
  MIT_KHAN,
  SMARTHISTORY_HASAN,
  UNESCO_CAIRO,
  WIKIPEDIA_KHAN,
} from './history/sources';
import { BY_MINISTRY, src } from './place-kit';
import type { PlacePage } from './place-kit';

const MINISTRY_CITADEL = src(
  'Ministry of Tourism and Antiquities: Cairo Citadel (its history, what is inside, opening hours, today’s prices)',
  'وزارة السياحة والآثار: قلعة القاهرة (تاريخها، وما بداخلها، والمواعيد، والأسعار الحالية)',
  'https://egymonuments.gov.eg/archaeological-sites/cairo-citadel/',
);
const MINISTRY_MILITARY_MUSEUM = src(
  'Ministry of Tourism and Antiquities: National Military Museum (in the Citadel since 1949; last ticket)',
  'وزارة السياحة والآثار: المتحف الحربي القومي (في القلعة منذ 1949؛ موعد آخر تذكرة)',
  'https://egymonuments.gov.eg/en/museums/national-military-museum/',
);
const MINISTRY_RIFAI = src(
  'Ministry of Tourism and Antiquities: Al-Rifa‘i Mosque (built in the nineteenth century beside Sultan Hasan’s)',
  'وزارة السياحة والآثار: مسجد الرفاعي (بُني في القرن التاسع عشر بجوار مسجد السلطان حسن)',
  'https://egymonuments.gov.eg/en/monuments/al-rifa-i-mosque',
);

/** Historic Cairo: the Citadel, three mosques and the bazaar. */
export const OLD_CITY_PAGES: Readonly<Record<string, PlacePage>> = {
  citadel: {
    sources: [
      MINISTRY_CITADEL,
      MINISTRY_MILITARY_MUSEUM,
      CAIRO_GOV_CITADEL,
      CAIRO_GOV_CITADEL_VISIT,
      ARCHNET_CITADEL,
      UNESCO_CAIRO,
    ],
    verified: BY_MINISTRY,
    en: {
      title: 'Cairo Citadel: history, what to see and opening hours',
      body: [
        'The Citadel of Salah al-Din stands on the Mokattam hills above the old city. Salah al-Din ordered it in 1176; it was finished under Sultan al-Kamil, who moved in and made it the residence of Egypt’s rulers.',
        'It stayed the seat of power until Khedive Ismail moved the residence to Abdeen Palace, in downtown Cairo, in the mid-nineteenth century. What is left is a walled hilltop with three mosques, three museums and an open view over Cairo.',
      ],
      facts: [
        ['Ordered by', 'Salah al-Din, in 1176'],
        ['Completed under', 'Sultan al-Kamil'],
        ['Where', 'On the Mokattam hills'],
        ['Inside', 'Three mosques and three museums'],
        ['Open', '8:00 AM to 5:00 PM'],
      ],
      sections: [
        {
          heading: 'What is inside the Cairo Citadel?',
          paragraphs: [
            '[[attraction:muhammad-ali-mosque|The Mosque of Muhammad Ali]], begun in 1830, is the building everyone sees first. Two older mosques are easy to walk past: the mosque of the Mamluk sultan al-Nasir Muhammad, and the Ottoman-period mosque of Suleyman Pasha.',
            'The museums are the Military Museum, in a palace built by Muhammad Ali and used as a museum since 1949; the Police Museum; and the Al-Jawhara Palace Museum. The northern enclosure still has towers from the time of Salah al-Din and al-Kamil.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Each age of rule left a building inside the walls',
              items: [
                { label: 'Salah al-Din orders the Citadel', period: '1176' },
                { label: 'Completed under al-Kamil', period: '1207' },
                { label: 'Mosque of Muhammad Ali', period: '1830–1849' },
                { label: 'Military Museum moves in', period: '1949' },
              ],
            },
          ],
        },
        {
          heading: 'What are the Cairo Citadel opening hours and tickets?',
          paragraphs: [
            'The Ministry of Tourism and Antiquities lists the Citadel as open from 8:00 AM to 5:00 PM, and the ticket window of the Military Museum closes at 4:00 PM. Read on 23 December 2026.',
            'There is one area ticket for the Citadel, priced by nationality with a student rate. Today’s prices are on the Ministry’s page, the first source below.',
          ],
        },
        {
          heading: 'How do you visit the Citadel?',
          paragraphs: [
            'On our old-city day it comes after Coptic Cairo and before [[attraction:sultan-hassan|the mosque of Sultan Hassan]], which stands at the foot of the hill. The full story is in [[article:cairo-citadel-history|the Citadel of Salah al-Din]].',
          ],
        },
      ],
      faq: [
        ['Who built the Cairo Citadel?', 'Salah al-Din ordered it in 1176. It was completed under Sultan al-Kamil.'],
        [
          'What is the big mosque in the Cairo Citadel?',
          'The Mosque of Muhammad Ali, also called the Alabaster Mosque. It was begun in 1830.',
        ],
        [
          'Is the Citadel the same as the Mosque of Muhammad Ali?',
          'No. The mosque is one building inside the Citadel, begun more than six centuries after it.',
        ],
      ],
    },
    ar: {
      title: 'قلعة صلاح الدين: تاريخها وما بداخلها ومواعيدها',
      body: [
        'تقوم قلعة صلاح الدين على جبل المقطم فوق المدينة القديمة. أمر صلاح الدين ببنائها عام 1176، واكتملت في عهد السلطان الكامل الذي أقام فيها وجعلها مقر حكام مصر.',
        'وظلت مقر الحكم إلى أن نقله الخديوي إسماعيل إلى قصر عابدين في وسط القاهرة في منتصف القرن التاسع عشر. وما بقي اليوم قمة مسوّرة فيها ثلاثة مساجد وثلاثة متاحف وإطلالة مفتوحة على القاهرة.',
      ],
      facts: [
        ['أمر ببنائها', 'صلاح الدين عام 1176'],
        ['اكتملت في عهد', 'السلطان الكامل'],
        ['الموقع', 'على جبل المقطم'],
        ['بداخلها', 'ثلاثة مساجد وثلاثة متاحف'],
        ['المواعيد', 'من 8 صباحًا إلى 5 مساءً'],
      ],
      sections: [
        {
          heading: 'ماذا يوجد داخل قلعة صلاح الدين؟',
          paragraphs: [
            '[[attraction:muhammad-ali-mosque|مسجد محمد علي]]، الذي بدأ بناؤه عام 1830، هو أول ما يراه الجميع. وهناك مسجدان أقدم يمرّ بهما الزائر دون أن ينتبه: مسجد السلطان المملوكي الناصر محمد، ومسجد سليمان باشا من العصر العثماني.',
            'أما المتاحف فهي المتحف الحربي، في قصر بناه محمد علي وصار متحفًا منذ 1949، ومتحف الشرطة، ومتحف قصر الجوهرة. وما زال في السور الشمالي أبراج من عهد صلاح الدين والكامل.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'كل عصر من عصور الحكم ترك بناءً داخل الأسوار',
              items: [
                { label: 'صلاح الدين يأمر ببناء القلعة', period: '1176' },
                { label: 'اكتمالها في عهد الكامل', period: '1207' },
                { label: 'مسجد محمد علي', period: '1830–1849' },
                { label: 'انتقال المتحف الحربي إليها', period: '1949' },
              ],
            },
          ],
        },
        {
          heading: 'ما مواعيد قلعة صلاح الدين وتذاكرها؟',
          paragraphs: [
            'تذكر وزارة السياحة والآثار أن القلعة مفتوحة من 8 صباحًا إلى 5 مساءً، وأن شباك تذاكر المتحف الحربي يغلق 4 عصرًا. راجعنا ذلك في 23 ديسمبر 2026.',
            'للقلعة تذكرة واحدة للمنطقة، يختلف سعرها حسب الجنسية وللطلاب سعر مخفّض. والأسعار الحالية في صفحة الوزارة، وهي أول مصدر أسفل الصفحة.',
          ],
        },
        {
          heading: 'كيف تزور القلعة؟',
          paragraphs: [
            'في يوم المدينة القديمة عندنا تأتي بعد القاهرة القبطية وقبل [[attraction:sultan-hassan|مسجد السلطان حسن]] القائم عند سفح الجبل. والحكاية كاملة في [[article:cairo-citadel-history|قلعة صلاح الدين]].',
          ],
        },
      ],
      faq: [
        ['من بنى قلعة صلاح الدين؟', 'أمر صلاح الدين ببنائها عام 1176، واكتملت في عهد السلطان الكامل.'],
        ['ما المسجد الكبير داخل القلعة؟', 'مسجد محمد علي، ويُعرف أيضًا بمسجد المرمر. بدأ بناؤه عام 1830.'],
        ['هل القلعة هي مسجد محمد علي؟', 'لا. المسجد مبنى واحد داخل القلعة، وقد بدأ بناؤه بعدها بأكثر من ستة قرون.'],
      ],
    },
  },

  'sultan-hassan': {
    sources: [ARCHNET_HASAN, SMARTHISTORY_HASAN, MINISTRY_RIFAI, UNESCO_CAIRO],
    en: {
      title: 'Sultan Hassan Mosque: history and what to look for',
      body: [
        'The Mosque-Madrasa of Sultan Hassan is the great building of Mamluk Cairo. It was built between 1356 and 1363 across from the Citadel, and it held a madrasa, a congregational mosque and a mausoleum in one.',
      ],
      facts: [
        ['Built', '1356–1363'],
        ['Built for', 'The Mamluk sultan Hasan'],
        ['Held', 'A madrasa, a mosque and a mausoleum'],
        ['Where', 'Across from the Citadel'],
        ['Next door', 'Al-Rifa‘i Mosque, nineteenth century'],
      ],
      sections: [
        {
          heading: 'What should you look for inside Sultan Hassan Mosque?',
          paragraphs: [
            'The courtyard. Four great vaulted halls open onto it, one on each side, and the madrasa housed four separate schools of Sunni law, each in its own corner of the building.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'One building, four halls, four schools of law',
              items: [
                { value: '1356–1363', label: 'Years of building' },
                { value: '4', label: 'vaulted halls around the courtyard' },
                { value: '4', label: 'schools of Sunni law taught here' },
              ],
            },
          ],
        },
        {
          heading: 'What is the mosque next to Sultan Hassan?',
          paragraphs: [
            'Al-Rifa‘i Mosque. It looks like a twin but is five centuries younger: it was built in the nineteenth century to match its fourteenth-century neighbour. The Ministry of Tourism and Antiquities lists it as open from 9:00 AM to 5:00 PM.',
          ],
        },
        {
          heading: 'How do you visit it?',
          paragraphs: [
            'It stands at the foot of [[attraction:citadel|the Citadel]], so the two are seen one after the other on our old-city day. It is the last of [[article:three-mosques-three-ages|three mosques that mark three ages of Cairo]].',
          ],
        },
      ],
      faq: [
        [
          'Who built the Mosque of Sultan Hassan?',
          'The Mamluk sultan Hasan. The complex was built between 1356 and 1363.',
        ],
        [
          'What is the difference between Sultan Hassan and al-Rifa‘i mosques?',
          'Sultan Hassan’s complex is from the fourteenth century. Al-Rifa‘i, beside it, was built in the nineteenth century to match it.',
        ],
        [
          'Is Sultan Hassan Mosque near the Citadel?',
          'Yes. It stands across from the Citadel, at the foot of the hill.',
        ],
      ],
    },
    ar: {
      title: 'مسجد السلطان حسن والرفاعي: التاريخ وما تراه',
      body: [
        'مسجد ومدرسة السلطان حسن أعظم مباني القاهرة المملوكية. بُني بين عامي 1356 و1363 في مواجهة القلعة، وجمع في مبنى واحد مدرسة ومسجدًا جامعًا وضريحًا.',
      ],
      facts: [
        ['البناء', '1356–1363'],
        ['بُني لـ', 'السلطان المملوكي حسن'],
        ['يضم', 'مدرسة ومسجدًا جامعًا وضريحًا'],
        ['الموقع', 'في مواجهة القلعة'],
        ['بجواره', 'مسجد الرفاعي، من القرن التاسع عشر'],
      ],
      sections: [
        {
          heading: 'ما الذي تبحث عنه داخل مسجد السلطان حسن؟',
          paragraphs: [
            'الصحن. تطل عليه أربعة إيوانات كبيرة معقودة، واحد في كل جهة، وكانت المدرسة تضم المذاهب السنية الأربعة، كل مذهب في ركن من المبنى.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'مبنى واحد، أربعة إيوانات، أربعة مذاهب',
              items: [
                { value: '1356–1363', label: 'سنوات البناء' },
                { value: '4', label: 'إيوانات حول الصحن' },
                { value: '4', label: 'مذاهب سنية كانت تُدرَّس فيه' },
              ],
            },
          ],
        },
        {
          heading: 'ما المسجد المجاور لمسجد السلطان حسن؟',
          paragraphs: [
            'مسجد الرفاعي. يبدو توأمًا له لكنه أحدث منه بخمسة قرون: بُني في القرن التاسع عشر ليضاهي جاره من القرن الرابع عشر. وتذكر وزارة السياحة والآثار أنه مفتوح من 9 صباحًا إلى 5 مساءً.',
          ],
        },
        {
          heading: 'كيف تزوره؟',
          paragraphs: [
            'يقع عند سفح [[attraction:citadel|القلعة]]، فتزورهما تباعًا في يوم المدينة القديمة عندنا. وهو آخر [[article:three-mosques-three-ages|ثلاثة مساجد تمثل ثلاثة عصور من القاهرة]].',
          ],
        },
      ],
      faq: [
        ['من بنى مسجد السلطان حسن؟', 'السلطان المملوكي حسن. وقد بُني بين عامي 1356 و1363.'],
        [
          'ما الفرق بين مسجد السلطان حسن ومسجد الرفاعي؟',
          'مسجد السلطان حسن من القرن الرابع عشر. ومسجد الرفاعي المجاور له بُني في القرن التاسع عشر ليضاهيه.',
        ],
        ['هل مسجد السلطان حسن قريب من القلعة؟', 'نعم. يقع في مواجهة القلعة عند سفح الجبل.'],
      ],
    },
  },

  'ibn-tulun': {
    sources: [UNESCO_CAIRO],
    en: {
      title: 'Mosque of Ibn Tulun: history and what to look for',
      body: [
        'The Mosque of Ibn Tulun was built between 876 and 879, which makes it older than Cairo itself: the city was founded in 969, ninety years after the mosque was finished.',
        'Two things make it easy to recognise: the spiral minaret, and the arcades set evenly around a large square court.',
      ],
      facts: [
        ['Built', '876–879'],
        ['Older than Cairo', 'The city was founded in 969'],
        ['Known for', 'Its spiral minaret and arcaded court'],
        ['World Heritage', 'In Historic Cairo, listed by UNESCO in 1979'],
      ],
      sections: [
        {
          heading: 'What should you look for at the Mosque of Ibn Tulun?',
          paragraphs: [
            'The court first: a large square open to the sky, with arcades set evenly around it and a domed fountain standing in it. Then the minaret, with a stair that winds around the outside.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'The mosque was already standing when Cairo was founded',
              items: [
                { label: 'Fustat founded', period: '642' },
                { label: 'Mosque of Ibn Tulun built', period: '876–879' },
                { label: 'Cairo founded by the Fatimids', period: '969' },
                { label: 'Al-Azhar founded', period: '970' },
                { label: 'Complex of Sultan Hasan', period: '1356–1363' },
              ],
            },
          ],
        },
        {
          heading: 'How do you visit it?',
          paragraphs: [
            'It is close to [[attraction:citadel|the Citadel]] and [[attraction:sultan-hassan|the mosque of Sultan Hassan]]. It is not a fixed stop on our old-city day, but the tour is private and we can add it: say so when you ask about the day.',
            'It is the first of [[article:three-mosques-three-ages|three mosques that mark three ages of Cairo]].',
          ],
        },
      ],
      faq: [
        ['How old is the Mosque of Ibn Tulun?', 'It was built between 876 and 879, more than eleven centuries ago.'],
        [
          'Is Ibn Tulun the oldest mosque in Cairo?',
          'It is one of the oldest, and it is older than the city: Cairo was founded in 969.',
        ],
        [
          'Where is the Mosque of Ibn Tulun?',
          'In Historic Cairo, close to the Citadel and the mosque of Sultan Hassan.',
        ],
      ],
    },
    ar: {
      title: 'جامع ابن طولون: أين يقع وتاريخه وما تراه',
      body: [
        'بُني جامع ابن طولون بين عامي 876 و879، فهو أقدم من القاهرة نفسها: تأسست المدينة عام 969، أي بعد اكتمال الجامع بتسعين سنة.',
        'ويُعرف من أمرين: مئذنته الملوية، وأروقته المتساوية حول صحن مربع واسع.',
      ],
      facts: [
        ['البناء', '876–879'],
        ['أقدم من القاهرة', 'تأسست المدينة عام 969'],
        ['يشتهر بـ', 'المئذنة الملوية والصحن المحاط بالأروقة'],
        ['التراث العالمي', 'ضمن القاهرة التاريخية المسجلة في اليونسكو منذ 1979'],
      ],
      sections: [
        {
          heading: 'ما الذي تبحث عنه في جامع ابن طولون؟',
          paragraphs: [
            'الصحن أولًا: مربع واسع مكشوف تحيط به الأروقة بانتظام، وفيه ميضأة تعلوها قبة. ثم المئذنة التي يلتف سلّمها حولها من الخارج.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'كان الجامع قائمًا حين تأسست القاهرة',
              items: [
                { label: 'تأسيس الفسطاط', period: '642' },
                { label: 'بناء جامع ابن طولون', period: '876–879' },
                { label: 'تأسيس القاهرة على يد الفاطميين', period: '969' },
                { label: 'تأسيس الأزهر', period: '970' },
                { label: 'مجموعة السلطان حسن', period: '1356–1363' },
              ],
            },
          ],
        },
        {
          heading: 'أين يقع جامع ابن طولون وكيف تزوره؟',
          paragraphs: [
            'يقع قرب [[attraction:citadel|القلعة]] و[[attraction:sultan-hassan|مسجد السلطان حسن]]. ليس محطة ثابتة في يوم المدينة القديمة عندنا، لكن الجولة خاصة ويمكننا إضافته: اذكر ذلك حين تسأل عن اليوم.',
            'وهو أول [[article:three-mosques-three-ages|ثلاثة مساجد تمثل ثلاثة عصور من القاهرة]].',
          ],
        },
      ],
      faq: [
        ['كم عمر جامع ابن طولون؟', 'بُني بين عامي 876 و879، أي قبل أكثر من أحد عشر قرنًا.'],
        ['هل جامع ابن طولون أقدم مساجد القاهرة؟', 'هو من أقدمها، وهو أقدم من المدينة نفسها: تأسست القاهرة عام 969.'],
        ['أين يقع جامع ابن طولون؟', 'في القاهرة التاريخية، قرب القلعة ومسجد السلطان حسن.'],
      ],
    },
  },

  'al-azhar': {
    sources: [ARCHNET_AZHAR, MIT_AZHAR, UNESCO_CAIRO],
    en: {
      title: 'Al-Azhar Mosque in Cairo: history and how to visit',
      body: [
        'Al-Azhar was built for the new city. Jawhar al-Siqilli, the Fatimid general who conquered Egypt, founded it in 970 as the congregational mosque of al-Qahira, the city we call Cairo, a year after the city itself. The first Friday prayer was held there in 972.',
        'Teaching began soon after. The first organised teaching dates from 988, when 35 scholars were housed nearby and paid to teach, and al-Azhar went on to become a leading centre of Islamic learning.',
      ],
      facts: [
        ['Founded', '970'],
        ['Founded by', 'Jawhar al-Siqilli'],
        ['First Friday prayer', '972'],
        ['First organised teaching', '988'],
        ['Where', 'Beside Khan el-Khalili'],
      ],
      sections: [
        {
          heading: 'Why does al-Azhar matter?',
          paragraphs: [
            'Because the mosque and the city start together. Stand in its courtyard and you are in the building the Fatimids put up for their new capital, more than a thousand years ago.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Nineteen years from the founding of Cairo to the first teaching',
              items: [
                { label: 'Cairo founded', period: '969' },
                { label: 'Al-Azhar founded', period: '970' },
                { label: 'First Friday prayer', period: '972' },
                { label: 'First organised teaching', period: '988', note: '35 scholars' },
              ],
            },
          ],
        },
        {
          heading: 'How do you visit al-Azhar Mosque?',
          paragraphs: [
            'It stands in the heart of the old walled city, beside [[attraction:khan-el-khalili|Khan el-Khalili]], so the two are seen on the same walk at the end of our old-city day. It is a place of prayer: dress modestly, and your guide will tell you what to expect at the door.',
            'It is the second of [[article:three-mosques-three-ages|three mosques that mark three ages of Cairo]].',
          ],
        },
      ],
      faq: [
        ['When was al-Azhar Mosque built?', 'It was founded in 970, a year after Cairo.'],
        [
          'Is al-Azhar the oldest mosque in Cairo?',
          'No. The Mosque of Ibn Tulun, built in 876–879, is about a century older.',
        ],
        [
          'Is al-Azhar a mosque or a university?',
          'It began as the mosque of the new city. Organised teaching started there in 988, and it grew into a leading centre of Islamic learning.',
        ],
      ],
    },
    ar: {
      title: 'الجامع الأزهر في القاهرة: تاريخه وكيف تزوره',
      body: [
        'بُني الأزهر للمدينة الجديدة. أسسه جوهر الصقلي، القائد الفاطمي الذي فتح مصر، عام 970 ليكون المسجد الجامع للقاهرة، بعد سنة من تأسيس المدينة نفسها. وأقيمت فيه أول صلاة جمعة عام 972.',
        'وبدأ التدريس بعد ذلك بقليل. يعود أول تدريس منتظم إلى عام 988، حين أُسكن 35 عالمًا بجواره وصُرفت لهم رواتب ليدرّسوا، ثم صار الأزهر من أهم مراكز العلم الإسلامي.',
      ],
      facts: [
        ['التأسيس', '970'],
        ['المؤسس', 'جوهر الصقلي'],
        ['أول صلاة جمعة', '972'],
        ['أول تدريس منتظم', '988'],
        ['الموقع', 'بجوار خان الخليلي'],
      ],
      sections: [
        {
          heading: 'لماذا يهم الجامع الأزهر؟',
          paragraphs: [
            'لأن الجامع والمدينة بدآ معًا. حين تقف في صحنه فأنت في المبنى الذي أقامه الفاطميون لعاصمتهم الجديدة قبل أكثر من ألف سنة.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'تسع عشرة سنة من تأسيس القاهرة إلى أول تدريس',
              items: [
                { label: 'تأسيس القاهرة', period: '969' },
                { label: 'تأسيس الأزهر', period: '970' },
                { label: 'أول صلاة جمعة', period: '972' },
                { label: 'أول تدريس منتظم', period: '988', note: '35 عالمًا' },
              ],
            },
          ],
        },
        {
          heading: 'كيف تزور الجامع الأزهر؟',
          paragraphs: [
            'يقع في قلب المدينة القديمة المسوّرة بجوار [[attraction:khan-el-khalili|خان الخليلي]]، فتراهما في مشوار واحد في نهاية يوم المدينة القديمة عندنا. وهو مكان صلاة: التزم باللباس المحتشم، ومرشدك يخبرك بما يلزم عند الباب.',
            'وهو ثاني [[article:three-mosques-three-ages|ثلاثة مساجد تمثل ثلاثة عصور من القاهرة]].',
          ],
        },
      ],
      faq: [
        ['متى بُني الجامع الأزهر؟', 'تأسس عام 970، بعد سنة من تأسيس القاهرة.'],
        ['هل الأزهر أقدم مساجد القاهرة؟', 'لا. جامع ابن طولون، الذي بُني بين 876 و879، أقدم منه بنحو قرن.'],
        [
          'هل الأزهر جامع أم جامعة؟',
          'بدأ جامعًا للمدينة الجديدة. ثم بدأ فيه التدريس المنتظم عام 988، وصار من أهم مراكز العلم الإسلامي.',
        ],
      ],
    },
  },

  'khan-el-khalili': {
    sources: [WIKIPEDIA_KHAN, MIT_KHAN, EGYMON_MUIZZ, EGYPT_TODAY_MUIZZ, UNESCO_CAIRO],
    en: {
      title: 'Khan el-Khalili bazaar: history and how to visit',
      body: [
        'Khan el-Khalili is the old bazaar of Cairo: lanes of workshops, shops and cafes in the heart of the old walled city. Its name comes from one building, a merchants’ inn put up between 1382 and 1389 by the Mamluk emir Jaharkas al-Khalili.',
        'The name outlived the building. In 1511 Sultan al-Ghuri put a new trading building on the site, and “Khan el-Khalili” came to mean the whole district.',
      ],
      facts: [
        ['Named after', 'Jaharkas al-Khalili'],
        ['First khan built', '1382–1389'],
        ['Rebuilt on the site', '1511, by Sultan al-Ghuri'],
        ['Where', 'Beside al-Azhar, off al-Muizz Street'],
      ],
      sections: [
        {
          heading: 'What do you see in Khan el-Khalili?',
          paragraphs: [
            'The lanes themselves: arched stone passages lined with shops, many of them hung with brass lanterns. The bazaar opens off [[attraction:al-muizz-street|al-Muizz Street]], the main street of the old city, which runs for about one kilometre between the gates of Bab al-Futuh and Bab Zuwayla. [[attraction:al-azhar|Al-Azhar Mosque]] is beside it.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'From a caliph’s street to today’s bazaar',
              items: [
                { label: 'Reign of al-Muizz, who laid out the street', period: '953–975' },
                { label: 'Jaharkas al-Khalili builds his khan', period: '1382–1389' },
                { label: 'Sultan al-Ghuri rebuilds on the site', period: '1511' },
                { label: 'Restoration of al-Muizz Street begins', period: '1997' },
              ],
            },
          ],
        },
        {
          heading: 'How do you visit Khan el-Khalili?',
          paragraphs: [
            'On foot, at the end of the day. Our old-city tour finishes here on purpose: after the churches, the Citadel and the mosques, it is the place to slow down. The story is in [[article:khan-el-khalili-and-al-muizz|Khan el-Khalili and al-Muizz Street]].',
          ],
        },
      ],
      faq: [
        [
          'How old is Khan el-Khalili?',
          'The khan that gave it its name was built between 1382 and 1389, more than six centuries ago.',
        ],
        [
          'What does Khan el-Khalili mean?',
          'The khan, or merchants’ inn, of al-Khalili: Jaharkas al-Khalili, the Mamluk emir who built it.',
        ],
        [
          'Is Khan el-Khalili near al-Azhar Mosque?',
          'Yes. The bazaar is beside al-Azhar and opens off al-Muizz Street.',
        ],
      ],
    },
    ar: {
      title: 'خان الخليلي: تاريخ السوق وكيف تزوره',
      body: [
        'خان الخليلي سوق القاهرة القديم: أزقة من الورش والمحال والمقاهي في قلب المدينة القديمة المسوّرة. واسمه مأخوذ من مبنى واحد، خان للتجار أقامه الأمير المملوكي جهاركس الخليلي بين عامي 1382 و1389.',
        'وبقي الاسم بعد زوال المبنى. ففي عام 1511 أقام السلطان الغوري مبنى تجاريًا جديدًا في موضعه، وصار «خان الخليلي» اسمًا للحي كله.',
      ],
      facts: [
        ['سُمّي باسم', 'جهاركس الخليلي'],
        ['بناء الخان الأول', '1382–1389'],
        ['إعادة البناء في موضعه', '1511 على يد السلطان الغوري'],
        ['الموقع', 'بجوار الأزهر، متفرعًا من شارع المعز'],
      ],
      sections: [
        {
          heading: 'ماذا ترى في خان الخليلي؟',
          paragraphs: [
            'الأزقة نفسها: ممرات حجرية معقودة تصطف على جانبيها المحال، وكثير منها تتدلى منه الفوانيس النحاسية. والسوق يتفرع من [[attraction:al-muizz-street|شارع المعز]]، الشارع الرئيسي للمدينة القديمة، الذي يمتد نحو كيلومتر بين باب الفتوح وباب زويلة. و[[attraction:al-azhar|الجامع الأزهر]] بجواره.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'من شارع خليفة إلى سوق اليوم',
              items: [
                { label: 'عهد المعز الذي خطّ الشارع', period: '953–975' },
                { label: 'جهاركس الخليلي يبني خانه', period: '1382–1389' },
                { label: 'السلطان الغوري يعيد البناء في الموضع', period: '1511' },
                { label: 'بدء ترميم شارع المعز', period: '1997' },
              ],
            },
          ],
        },
        {
          heading: 'كيف تزور خان الخليلي؟',
          paragraphs: [
            'سيرًا على الأقدام، في آخر اليوم. جولة المدينة القديمة عندنا تنتهي هنا عن قصد: بعد الكنائس والقلعة والمساجد، هذا هو المكان الذي تهدأ فيه. والحكاية في [[article:khan-el-khalili-and-al-muizz|خان الخليلي وشارع المعز]].',
          ],
        },
      ],
      faq: [
        ['كم عمر خان الخليلي؟', 'الخان الذي أعطاه اسمه بُني بين عامي 1382 و1389، أي قبل أكثر من ستة قرون.'],
        ['ما معنى خان الخليلي؟', 'خان، أي نُزُل للتجار، منسوب إلى الخليلي: الأمير المملوكي جهاركس الخليلي الذي بناه.'],
        ['هل خان الخليلي قريب من الجامع الأزهر؟', 'نعم. السوق بجوار الأزهر ويتفرع من شارع المعز.'],
      ],
    },
  },
};
