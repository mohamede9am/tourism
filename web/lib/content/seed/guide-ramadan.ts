import type { Article, SourceLink } from '../types';
import { SECOND_BATCH } from './shared';

const NATIONAL_DATES: SourceLink = {
  label: 'The National, 9 September 2026: Ramadan 2027 dates (expected from 8 February; 29 or 30 days; Eid dates)',
  labelAr: 'ذا ناشيونال، 9 سبتمبر 2026: مواعيد رمضان 2027 (المتوقع من 8 فبراير؛ 29 أو 30 يومًا؛ وموعد العيد)',
  url: 'https://www.thenationalnews.com/news/uae/2026/09/09/ramadan-2027-dates-eid-al-fitr-holiday/',
};
const AHRAM_SIGHTING: SourceLink = {
  label: 'Ahram Online: Egypt announces Ramadan (Dar Al-Ifta decides by sighting the moon, the evening before)',
  labelAr: 'الأهرام أونلاين: مصر تعلن بداية رمضان (دار الإفتاء تحسم الموعد برؤية الهلال في الليلة السابقة)',
  url: 'https://english.ahram.org.eg/News/562560.aspx',
};
const EI_HOURS: SourceLink = {
  label:
    'Egypt Independent, 10 March 2024: Ramadan hours for museums and sites, from the Ministry of Tourism and Antiquities',
  labelAr: 'إيجيبت إندبندنت، 10 مارس 2024: مواعيد المتاحف والمواقع في رمضان، عن وزارة السياحة والآثار',
  url: 'https://www.egyptindependent.com/here-are-the-working-hours-for-egypts-museums-archaeological-sites-in-ramadan/',
};
const MINISTRY_EGYPTIAN_MUSEUM: SourceLink = {
  label: 'Ministry of Tourism and Antiquities: The Egyptian Museum (closes an hour earlier in Ramadan)',
  labelAr: 'وزارة السياحة والآثار: المتحف المصري (يغلق قبل موعده بساعة في رمضان)',
  url: 'https://egymonuments.gov.eg/museums/egyptian-museum',
};
const MINISTRY_NMEC: SourceLink = {
  label: 'Ministry of Tourism and Antiquities: National Museum of Egyptian Civilization (hours in Ramadan)',
  labelAr: 'وزارة السياحة والآثار: المتحف القومي للحضارة المصرية (المواعيد في رمضان)',
  url: 'https://egymonuments.gov.eg/museums/national-museum-of-egyptian-civilization-nmec/',
};
const UK_SAFETY: SourceLink = {
  label:
    'GOV.UK, Foreign travel advice for Egypt: safety and security, updated 4 December 2026 (conduct in Ramadan, dusk)',
  labelAr:
    'الحكومة البريطانية، نصائح السفر إلى مصر: السلامة والأمن، تحديث 4 ديسمبر 2026 (السلوك في رمضان، ووقت الغروب)',
  url: 'https://www.gov.uk/foreign-travel-advice/egypt/safety-and-security',
};
const SOURCES = [NATIONAL_DATES, AHRAM_SIGHTING, EI_HOURS, MINISTRY_EGYPTIAN_MUSEUM, MINISTRY_NMEC, UK_SAFETY];

/**
 * Visiting Cairo in Ramadan 2027. The date is a forecast and is called one everywhere; the site hours are those of an
 * earlier Ramadan, named as such, because the hours for 2027 had not been published on 24 December 2026.
 */
export const ramadanGuide: Article = {
  id: 'ramadan-in-egypt',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['khan-el-khalili', 'al-azhar'],
  primaryTourId: 'old-city',
  publishedAt: SECOND_BATCH,
  updatedAt: SECOND_BATCH,
  t: {
    en: {
      slug: 'ramadan-in-egypt',
      title: 'Ramadan in Egypt 2027: dates, hours, what to expect',
      description:
        'Visiting Cairo in Ramadan 2027: the expected dates, how the pyramids and museums change their hours, eating by day and the nights in the old city.',
      answer:
        'Ramadan 2027 is expected to begin in Egypt on or about Monday 8 February and to end on or about 9 March, once the new moon is seen. Visitors are welcome all month: the pyramids and museums stay open but close earlier, days are quiet, and Cairo comes alive after sunset. Start early, rest in the afternoon, go out at night.',
      sections: [
        {
          heading: 'When is Ramadan 2027 in Egypt?',
          paragraphs: [
            'Astronomers expect it to begin on Monday 8 February 2027 and to last 29 or 30 days. Eid al-Fitr, the feast that ends it, would then fall between 9 and 11 March.',
            'These are forecasts. In Egypt the day is set by Dar al-Ifta, the state’s authority on religious rulings, which announces it the evening before, when the crescent has been looked for. Leave a day’s room on each side if your plans depend on it.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'The month as astronomers expect it',
              items: [
                { title: 'Sunday 7 February 2027', text: 'The crescent is looked for after sunset.' },
                { title: 'Monday 8 February', text: 'The first day of fasting, if it is seen.' },
                { title: 'Between 9 and 11 March', text: 'Eid al-Fitr, the feast.' },
              ],
            },
          ],
        },
        {
          heading: 'Are the pyramids and museums open in Ramadan?',
          paragraphs: [
            'Yes, with shorter days. The Ministry of Tourism and Antiquities publishes the hours shortly before the month. Those for 2027 were not out when we wrote this, so the table shows a recent Ramadan as a guide.',
            'The Ministry’s pages give two museums a Ramadan closing time of their own: the Egyptian Museum closes an hour earlier than usual, and the National Museum of Egyptian Civilization opens from 9:00 AM to 4:00 PM. We confirm the hours of every stop with you before the day, and start early: the light is soft, and everyone who is fasting still has their energy.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Ramadan hours the Ministry announced in 2024',
              columns: ['Place', 'Hours in Ramadan 2024'],
              rows: [
                ['Giza pyramids, Saqqara, the Citadel', '9:00 AM to 4:30 PM'],
                ['Other archaeological sites', '9:00 AM to 4:00 PM'],
                ['The Egyptian Museum', '9:00 AM to 4:00 PM'],
                ['Most other museums', '9:00 AM to 3:00 PM'],
              ],
            },
          ],
        },
        {
          heading: 'Can you eat and drink during the day?',
          paragraphs: [
            'You are not expected to fast. The courtesy is to eat out of sight: the British government’s advice calls eating, drinking or smoking in public in daylight culturally insensitive. Hotels serve as usual, though some seat guests who are not fasting apart, and some restaurants open only after sunset.',
            'Dress a little more modestly than in other months, and keep music low in public. More in [[article:what-to-wear-in-egypt|what to wear in Egypt]].',
          ],
        },
        {
          heading: 'What changes at sunset?',
          paragraphs: [
            'Everything. The streets empty as families sit down to iftar, the meal that breaks the fast. The hour before it is the worst time to be in a car: the British advice warns that driving can be erratic around dusk, when everyone is hurrying home.',
            'An hour or two later the city is out again. The old streets around [[attraction:khan-el-khalili|Khan el-Khalili]] and [[attraction:al-azhar|Al-Azhar]] hang with lanterns, cafés fill, and shops stay open late. If you see Cairo on one evening of the month, make it this one.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'A day that works in Ramadan',
              items: [
                { title: 'Early', text: 'Be at the site when it opens. The morning is calm.' },
                { title: 'Early afternoon', text: 'Finish the visits before the sites close.' },
                { title: 'Before sunset', text: 'Be back at your hotel, off the road.' },
                { title: 'After iftar', text: 'Walk the old city while it is awake.' },
              ],
            },
          ],
        },
        {
          heading: 'Is Ramadan a good time to visit Cairo?',
          paragraphs: [
            'If you want the city at its most itself, yes. February is also a mild month: see [[article:best-time-to-visit-cairo|the best time to visit Cairo]]. If you would rather have long museum days and lunch wherever you stop, come in March after Eid, or in November.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'When does Ramadan start in 2027?',
          answer:
            'It is expected on Monday 8 February 2027. In Egypt, Dar al-Ifta confirms the day the evening before, after the crescent has been looked for.',
        },
        {
          question: 'Do tourists have to fast in Egypt during Ramadan?',
          answer:
            'No. It is considerate not to eat, drink or smoke in the street in daylight. Hotels serve meals as usual.',
        },
        {
          question: 'Do the pyramids close during Ramadan?',
          answer:
            'No. They stay open and close earlier. In Ramadan 2024 the Ministry set 9:00 AM to 4:30 PM for Giza; hours for 2027 are announced shortly before the month.',
        },
        {
          question: 'What is iftar?',
          answer:
            'The meal at sunset that ends the day’s fast. Families eat together, and the streets are empty for about an hour.',
        },
      ],
    },
    ar: {
      slug: 'رمضان-في-مصر',
      title: 'رمضان في مصر 2027: الموعد ومواعيد المعالم والسهر',
      description:
        'زيارة القاهرة في رمضان 2027: الموعد المتوقع، ومواعيد الأهرامات والمتاحف خلال الشهر، وكيف ترتب يومك بين الزيارة والإفطار وليالي الحسين وخان الخليلي.',
      answer:
        'من المتوقع أن يبدأ رمضان في مصر يوم الاثنين 8 فبراير 2027 تقريبًا وأن ينتهي نحو 9 مارس، والكلمة الأخيرة لرؤية الهلال. تبقى الأهرامات والمتاحف مفتوحة لكنها تغلق مبكرًا، والنهار هادئ، والقاهرة تسهر بعد الإفطار حول الحسين وخان الخليلي. ابدأ زيارتك مبكرًا، واسترح قبل المغرب، واجعل الليل للمدينة القديمة.',
      sections: [
        {
          heading: 'متى رمضان 2027 في مصر؟',
          paragraphs: [
            'تشير الحسابات الفلكية إلى أنه يبدأ يوم الاثنين 8 فبراير 2027، ويستمر 29 أو 30 يومًا. وعلى هذا يكون عيد الفطر بين 9 و11 مارس.',
            'هذه توقعات. ففي مصر تحسم دار الإفتاء الموعد بعد استطلاع الهلال وتعلنه في الليلة السابقة. فإن كانت خطتك مرتبطة بالموعد فاترك يومًا قبله ويومًا بعده.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'الشهر كما تتوقعه الحسابات الفلكية',
              items: [
                { title: 'الأحد 7 فبراير 2027', text: 'استطلاع الهلال بعد الغروب.' },
                { title: 'الاثنين 8 فبراير', text: 'أول أيام الصيام إن ثبتت الرؤية.' },
                { title: 'بين 9 و11 مارس', text: 'عيد الفطر.' },
              ],
            },
          ],
        },
        {
          heading: 'هل الأهرامات والمتاحف مفتوحة في رمضان؟',
          paragraphs: [
            'نعم، بمواعيد أقصر. تعلن وزارة السياحة والآثار المواعيد قبل الشهر بقليل، ولم تكن مواعيد 2027 قد صدرت حين كتبنا هذه الصفحة، فالجدول يعرض مواعيد رمضان قريب للاسترشاد.',
            'وتذكر صفحات الوزارة موعدًا لمتحفين في رمضان: المتحف المصري يغلق قبل موعده بساعة، والمتحف القومي للحضارة يفتح من 9 صباحًا إلى 4 عصرًا. نحن نؤكد لك مواعيد كل محطة قبل يومك، ونبدأ مبكرًا: الضوء هادئ، والصائم في أول نشاطه.',
          ],
          figures: [
            {
              type: 'table',
              title: 'المواعيد التي أعلنتها الوزارة لرمضان 2024',
              columns: ['المكان', 'المواعيد في رمضان 2024'],
              rows: [
                ['أهرامات الجيزة وسقارة والقلعة', 'من 9 صباحًا إلى 4:30 عصرًا'],
                ['بقية المواقع الأثرية', 'من 9 صباحًا إلى 4 عصرًا'],
                ['المتحف المصري بالتحرير', 'من 9 صباحًا إلى 4 عصرًا'],
                ['أغلب المتاحف الأخرى', 'من 9 صباحًا إلى 3 عصرًا'],
              ],
            },
          ],
        },
        {
          heading: 'كيف ترتب يومك وأنت صائم؟',
          paragraphs: [
            'اجعل الأهرامات أو سقارة في الصباح الباكر، والمتحف في الظهيرة لأنه مكيف، وعد إلى الفندق قبل المغرب بوقت كافٍ. فالساعة التي تسبق الإفطار أصعب وقت في الطريق، وتنبّه النصائح البريطانية إلى اضطراب القيادة وقت الغروب والناس عائدون إلى بيوتهم.',
            'ومن كان معه أطفال أو غير صائمين فالفنادق تقدم الطعام كالمعتاد، وبعض المطاعم لا يفتح إلا بعد المغرب.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'يوم رمضاني يناسب الزيارة',
              items: [
                { title: 'الصباح الباكر', text: 'كن عند الموقع ساعة فتحه، فهو أهدأ وقت.' },
                { title: 'الظهيرة', text: 'أنهِ الزيارات قبل أن تغلق المواقع.' },
                { title: 'قبل المغرب', text: 'كن في فندقك بعيدًا عن الطريق.' },
                { title: 'بعد الإفطار', text: 'انزل إلى المدينة القديمة وهي في أوج سهرها.' },
              ],
            },
          ],
        },
        {
          heading: 'أين تسهر في ليالي رمضان؟',
          paragraphs: [
            'في القاهرة القديمة. حول [[attraction:khan-el-khalili|خان الخليلي]] و[[attraction:al-azhar|الجامع الأزهر]] تتدلى الفوانيس في الحارات وتمتلئ المقاهي وتبقى المحلات مفتوحة إلى وقت متأخر. وصلاة التراويح في الجامع الأزهر تجربة وحدها.',
            'والمكان مزدحم بعد التراويح، فاتفق مع من معك على نقطة لقاء، واحفظ هاتفك ومحفظتك.',
          ],
        },
        {
          heading: 'هل رمضان وقت مناسب لزيارة القاهرة؟',
          paragraphs: [
            'إن أردت روح المدينة فنعم، ولا يشبهه شهر آخر. وفبراير معتدل الجو كذلك: راجع [[article:best-time-to-visit-cairo|أفضل وقت لزيارة القاهرة]]. أما إن كنت تريد أيامًا طويلة في المتاحف وغداء حيث تقف فاختر ما بعد العيد أو شهر نوفمبر.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'متى يبدأ رمضان 2027 في مصر؟',
          answer:
            'المتوقع فلكيًا يوم الاثنين 8 فبراير 2027، وتؤكده دار الإفتاء المصرية في الليلة السابقة بعد استطلاع الهلال.',
        },
        {
          question: 'هل تغلق الأهرامات في رمضان؟',
          answer:
            'لا. تبقى مفتوحة وتغلق مبكرًا. في رمضان 2024 حددت الوزارة مواعيد الجيزة من 9 صباحًا إلى 4:30 عصرًا، وتُعلن مواعيد 2027 قبل الشهر بقليل.',
        },
        {
          question: 'هل تفتح المطاعم في نهار رمضان في القاهرة؟',
          answer: 'مطاعم الفنادق تعمل كالمعتاد، وبعض المطاعم الأخرى لا يفتح إلا بعد المغرب. اسأل قبل أن تذهب.',
        },
        {
          question: 'ما أفضل مكان للسهر في رمضان بالقاهرة؟',
          answer: 'حي الحسين وخان الخليلي وشارع المعز في القاهرة القديمة، بعد الإفطار وصلاة التراويح.',
        },
      ],
    },
  },
};
