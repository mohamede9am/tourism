import { UNESCO_CAIRO } from './history/sources';
import { MINISTRY_GREAT_PYRAMID, src } from './place-kit';
import type { PlacePage } from './place-kit';

const AKTC_CAIRO = src(
  'Aga Khan Development Network: Historic Cities Programme, Egypt (the park, 1,500 m of Ayyubid wall, Darb al-Ahmar)',
  'شبكة الآغا خان للتنمية: برنامج المدن التاريخية في مصر (الحديقة، و1500 متر من السور الأيوبي، والدرب الأحمر)',
  'https://the.akdn/en/where-we-work/middle-east/egypt/historic-cities-programme-egypt',
);
const AKDN_OPENING = src(
  'Aga Khan Development Network: Al-Azhar Park is inaugurated, 25 March 2005 (30 hectares)',
  'شبكة الآغا خان للتنمية: افتتاح حديقة الأزهر، 25 مارس 2005 (30 هكتارًا)',
  'https://the.akdn/en/resources-media/whats-new/news-release/aga-khan-and-madame-mubarak-inaugurate-cairos-al-azhar-park',
);
const ARAMCO_PARK = src(
  'AramcoWorld, July 2008: Blooming in Cairo (the palm avenue, the fountains, the view of the Citadel)',
  'أرامكو وورلد، يوليو 2008: الحديقة المزهرة في القاهرة (ممشى النخيل، النوافير، ومشهد القلعة)',
  'https://archive.aramcoworld.com/issue/200804/blooming.in.cairo.htm',
);
const ART_NEWSPAPER_PARK = src(
  'The Art Newspaper: Cairo’s five centuries of rubbish, now a park (the view down to the city wall)',
  'ذا آرت نيوزبيبر: ركام خمسة قرون صار حديقة (والمشهد من فوق سور المدينة)',
  'https://www.theartnewspaper.com/2004/05/01/cairos-five-centuries-of-rubbish-now-a-park-thanks-to-the-aga-khan',
);
const LP_KIDS = src(
  'Lonely Planet: Cairo with kids (Al-Azhar Park for running and picnics, Khan el-Khalili next door)',
  'لونلي بلانت: القاهرة مع الأطفال (حديقة الأزهر للجري والنزهات، وخان الخليلي بجوارها)',
  'https://www.lonelyplanet.com/articles/cairo-with-kids',
);
const CAIRO_GOV_TOWER = src(
  'Cairo Governorate official portal: Cairo Tower (187 metres, 1956 to 1961, the revolving restaurant)',
  'البوابة الرسمية لمحافظة القاهرة: برج القاهرة (187 مترًا، من 1956 إلى 1961، والمطعم الدوار)',
  'https://cairo.gov.eg/en/culture/cairo-history/modern-landmarks/cairo-tower/',
);
const MIT_TOWER = src(
  'MIT Libraries, Dome: Cairo Tower (architect Naoum Shebib, concrete, 187 m, restored in 2009)',
  'مكتبات معهد ماساتشوستس، دوم: برج القاهرة (المعماري نعوم شبيب، الخرسانة، 187 مترًا، والترميم عام 2009)',
  'https://dome.mit.edu/handle/1721.3/66748',
);
const CAIRO_GOV_MOSQUES = src(
  'Cairo Governorate official portal: Cairo’s famous mosques (al-Husayn: the shrine, its rebuildings, the relics hall)',
  'البوابة الرسمية لمحافظة القاهرة: مساجد القاهرة الشهيرة (مسجد الحسين: المشهد وتجديداته وقاعة الآثار النبوية)',
  'https://cairo.gov.eg/en/culture/cairo-history/mosques-and-churches/cairo-mosques/',
);
const AHRAM_HUSSEIN = src(
  'Ahram Online: Hussein, when the tourists were local (the old minaret, the mosque of Khedive Ismail, 1873)',
  'الأهرام أونلاين: الحسين (المئذنة القديمة، ومسجد الخديوي إسماعيل عام 1873)',
  'https://english.ahram.org.eg/News/49575.aspx',
);
const MEE_MOSQUES = src(
  'Middle East Eye (in French): Cairo’s mosques, witnesses of Egypt’s history (al-Husayn, a Fatimid foundation of 1154)',
  'ميدل إيست آي (بالفرنسية): مساجد القاهرة شاهدة على تاريخ مصر (مسجد الحسين، تأسيس فاطمي عام 1154)',
  'https://www.middleeasteye.net/fr/actu-et-enquetes/egypte-mosquees-le-caire-temoins-histoire-architecture-patrimoine',
);
const ARCHNET_HUSSEIN = src(
  'Archnet: Mashhad al-Husayn (the Ayyubid minaret, 1237)',
  'آرك نت: المشهد الحسيني (المئذنة الأيوبية، 1237)',
  'https://archnet.org/sites/1543',
);
const ARCHNET_UMBRELLAS = src(
  'Archnet: Al-Husayn Mosque Canopies (three folding umbrellas, 750 square metres, 2000)',
  'آرك نت: مظلات مسجد الحسين (ثلاث مظلات قابلة للطي، 750 مترًا مربعًا، عام 2000)',
  'https://www.archnet.org/sites/5155',
);

/** Places people look for by name that stand on the way of the old-city day: a park, a tower, a mosque. */
export const CITY_PAGES: Readonly<Record<string, PlacePage>> = {
  'al-azhar-park': {
    sources: [AKTC_CAIRO, AKDN_OPENING, ARAMCO_PARK, ART_NEWSPAPER_PARK, LP_KIDS],
    en: {
      title: 'Al-Azhar Park, Cairo: the view, the story, the visit',
      body: [
        'Al-Azhar Park is 30 hectares of green on a hill above the old city, with fountains, palm avenues and the best open view of the Citadel. It opened on 25 March 2005, a gift to Cairo from the Aga Khan.',
        'The hill was made by people: for centuries this was where the city threw its rubble. When the ground was dug for the park, a long piece of Cairo’s medieval wall came out of it.',
      ],
      facts: [
        ['Size', '30 hectares'],
        ['Opened', '25 March 2005'],
        ['Known for', 'The view of the Citadel and the old city'],
        ['Where', 'On Salah Salem Street, between the Citadel and Khan el-Khalili'],
      ],
      sections: [
        {
          heading: 'What is there to see in Al-Azhar Park?',
          paragraphs: [
            'The view first. A palm-lined avenue runs south from the fountains and ends in the Citadel and the domes of [[attraction:muhammad-ali-mosque|the mosque of Muhammad Ali]]. From the high points on the west side you look straight down on the minarets of the old city.',
            'Then the wall. About 1,500 metres of the city’s Ayyubid wall, begun under Saladin in 1176, stood hidden under the rubble until the park was built. It now runs along the park’s western edge, restored.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'From a rubble hill to a garden',
              items: [
                { label: 'Saladin’s city wall is begun', period: '1176' },
                { label: 'The park is promised to Cairo', period: '1984' },
                { label: 'The park opens', period: '2005', note: '25 March' },
              ],
            },
          ],
        },
        {
          heading: 'When should you go?',
          paragraphs: [
            'An hour before sunset. The light falls on the Citadel, the city cools down, and you hear the call to prayer rise from the old streets below. Weekends and holidays are when Cairo’s families come, so a weekday is quieter.',
            'There is a small entrance fee at the gate, and hours change with the season and in Ramadan. We check both for you before the day.',
          ],
        },
        {
          heading: 'What goes well with it?',
          paragraphs: [
            'The old city, because it is all around. See [[attraction:citadel|the Citadel]] and the mosques in the morning, rest here in the late afternoon, and walk down to [[attraction:khan-el-khalili|Khan el-Khalili]] when the lamps are lit. It is also the easiest place in Cairo to let children run: [[article:cairo-with-kids|Cairo with kids]].',
          ],
        },
      ],
      faq: [
        [
          'Who built Al-Azhar Park?',
          'The Aga Khan Trust for Culture, as a gift from the Aga Khan to the people of Cairo. The project was decided in 1984 and the park opened in 2005.',
        ],
        [
          'Is Al-Azhar Park the same place as Al-Azhar Mosque?',
          'No. They share a name and a neighbourhood. The mosque is down in the old city; the park is on the hill above it.',
        ],
        [
          'Can you see the Citadel from Al-Azhar Park?',
          'Yes, and it is the reason most people come: the main avenue points straight at it.',
        ],
      ],
    },
    ar: {
      title: 'حديقة الأزهر في القاهرة: المشهد والقصة والزيارة',
      body: [
        'حديقة الأزهر 30 هكتارًا من الخضرة على تل يطل على القاهرة القديمة، فيها نوافير وممشى نخيل وأوسع مشهد مفتوح للقلعة. افتُتحت في 25 مارس 2005 هدية من الآغا خان إلى القاهرة.',
        'والتل نفسه من صنع الناس: كانت المدينة ترمي ركامها هنا قرونًا. وحين حُفرت الأرض للحديقة ظهر من تحتها جزء طويل من سور القاهرة القديم.',
      ],
      facts: [
        ['المساحة', '30 هكتارًا'],
        ['الافتتاح', '25 مارس 2005'],
        ['تشتهر بـ', 'مشهد القلعة والقاهرة القديمة'],
        ['الموقع', 'شارع صلاح سالم، بين القلعة وخان الخليلي'],
      ],
      sections: [
        {
          heading: 'ماذا ترى في حديقة الأزهر؟',
          paragraphs: [
            'المشهد أولًا. يمتد ممشى تحفّه أشجار النخيل من النوافير جنوبًا وينتهي نظرك عند القلعة وقباب [[attraction:muhammad-ali-mosque|مسجد محمد علي]]. ومن النقاط العالية في الغرب ترى مآذن المدينة القديمة تحتك مباشرة.',
            'ثم السور. نحو 1500 متر من سور القاهرة الأيوبي، الذي بدأ في عهد صلاح الدين عام 1176، ظلت مختفية تحت الركام حتى أُنشئت الحديقة. وهو اليوم مرمم على حافتها الغربية.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'من تل ركام إلى حديقة',
              items: [
                { label: 'بدء سور صلاح الدين', period: '1176' },
                { label: 'قرار إهداء الحديقة للقاهرة', period: '1984' },
                { label: 'افتتاح الحديقة', period: '2005', note: '25 مارس' },
              ],
            },
          ],
        },
        {
          heading: 'ما أفضل وقت لزيارتها؟',
          paragraphs: [
            'قبل المغرب بساعة. ينزل الضوء على القلعة ويبرد الجو وتسمع الأذان يرتفع من الحارات تحتك. وفي العطلات تمتلئ بعائلات القاهرة، فأيام الأسبوع أهدأ.',
            'الدخول برسم بسيط عند البوابة، والمواعيد تتغير بحسب الموسم وفي رمضان. نتأكد لك من الاثنين قبل يومك.',
          ],
        },
        {
          heading: 'ماذا تزور معها؟',
          paragraphs: [
            'المدينة القديمة لأنها حولها من كل جهة. ابدأ بـ[[attraction:citadel|القلعة]] والمساجد صباحًا، واسترح هنا قرب العصر، ثم انزل إلى [[attraction:khan-el-khalili|خان الخليلي]] حين تضاء الفوانيس. وهي أسهل مكان في القاهرة يجري فيه الأطفال: [[article:cairo-with-kids|القاهرة للعائلات والأطفال]].',
          ],
        },
      ],
      faq: [
        [
          'من أنشأ حديقة الأزهر؟',
          'مؤسسة الآغا خان للثقافة، هدية من الآغا خان إلى أهل القاهرة. تقرر المشروع عام 1984 وافتُتحت الحديقة عام 2005.',
        ],
        [
          'هل حديقة الأزهر هي الجامع الأزهر؟',
          'لا. يجمعهما الاسم والحي. الجامع في قلب المدينة القديمة، والحديقة على التل الذي يعلوها.',
        ],
        [
          'كم سعر دخول حديقة الأزهر؟',
          'رسم بسيط يُدفع عند البوابة ويتغير، فلا ننقل رقمًا قد يكون قديمًا. نؤكده لك قبل الزيارة.',
        ],
      ],
    },
  },
  'cairo-tower': {
    sources: [CAIRO_GOV_TOWER, MIT_TOWER, MINISTRY_GREAT_PYRAMID],
    en: {
      title: 'Cairo Tower: height, history and the view from the top',
      body: [
        'The Cairo Tower is a 187-metre concrete tower on the island of Gezira, in the middle of the Nile. It was built between 1956 and 1961 by the Egyptian architect Naoum Shebib, and its lattice shell is shaped like a lotus stem.',
        'You go up for one thing: the whole city at once, from the pyramids on one side to the Citadel on the other.',
      ],
      facts: [
        ['Height', '187 metres'],
        ['Built', '1956 to 1961'],
        ['Architect', 'Naoum Shebib'],
        ['Where', 'Gezira island, in the Nile'],
      ],
      sections: [
        {
          heading: 'How tall is the Cairo Tower?',
          paragraphs: [
            'It stands 187 metres, about 40 metres more than the Great Pyramid did when it was new. It is the tower you see behind the sails in almost every photo of the Nile in Cairo.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'The tower is taller than the Great Pyramid ever was',
              unit: 'm',
              items: [
                { label: 'Cairo Tower', value: 187 },
                { label: 'Great Pyramid, when built', value: 146.5 },
              ],
            },
          ],
        },
        {
          heading: 'What do you see from the top?',
          paragraphs: [
            'The Nile splitting around the island, the bridges, the old city to the east and the desert to the west. On a clear day the [[attraction:giza-pyramids|pyramids of Giza]] stand on the horizon. Clear days are most likely in the cooler months; dust and haze hide them on others.',
            'There is a restaurant near the top that turns slowly around the tower.',
          ],
        },
        {
          heading: 'When should you go up?',
          paragraphs: [
            'Shortly before sunset, so you see the city by day, then its lights. It is also the busiest hour, so allow time for the lift. Ticket prices and hours change; we check them for you if you add the tower to your day.',
            'It fits well after a museums day: [[attraction:egyptian-museum|the Egyptian Museum]] is just across the river.',
          ],
        },
      ],
      faq: [
        ['How tall is the Cairo Tower?', '187 metres, according to the Cairo Governorate.'],
        [
          'When was the Cairo Tower built?',
          'Between 1956 and 1961, to a design by the Egyptian architect Naoum Shebib.',
        ],
        [
          'Can you see the pyramids from the Cairo Tower?',
          'On a clear day, yes, on the western horizon. Haze often hides them.',
        ],
      ],
    },
    ar: {
      title: 'برج القاهرة: ارتفاعه وتاريخه وماذا ترى من فوقه',
      body: [
        'برج القاهرة برج خرساني ارتفاعه 187 مترًا في حي الجزيرة وسط النيل. بُني بين 1956 و1961 بتصميم المعماري المصري نعوم شبيب، وغلافه الشبكي مستوحى من ساق زهرة اللوتس.',
        'تصعد إليه لسبب واحد: أن ترى المدينة كلها مرة واحدة، من الأهرامات في جهة إلى القلعة في الجهة الأخرى.',
      ],
      facts: [
        ['الارتفاع', '187 مترًا'],
        ['البناء', 'من 1956 إلى 1961'],
        ['المعماري', 'نعوم شبيب'],
        ['الموقع', 'حي الجزيرة وسط النيل'],
      ],
      sections: [
        {
          heading: 'كم ارتفاع برج القاهرة؟',
          paragraphs: [
            'ارتفاعه 187 مترًا، أي أعلى بنحو 40 مترًا من الهرم الأكبر حين كان جديدًا. وهو البرج الذي يظهر خلف أشرعة المراكب في أغلب صور النيل في القاهرة.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'البرج أعلى من الهرم الأكبر حتى في يوم اكتماله',
              unit: 'م',
              items: [
                { label: 'برج القاهرة', value: 187 },
                { label: 'الهرم الأكبر عند بنائه', value: 146.5 },
              ],
            },
          ],
        },
        {
          heading: 'ماذا ترى من فوق؟',
          paragraphs: [
            'النيل وهو ينقسم حول الجزيرة، والجسور، والمدينة القديمة شرقًا، والصحراء غربًا. وفي اليوم الصافي تظهر [[attraction:giza-pyramids|أهرامات الجيزة]] على الأفق. والصفاء أقرب في الشهور الباردة، أما الغبار فيخفيها في أيام أخرى.',
            'وقرب القمة مطعم يدور ببطء حول محور البرج.',
          ],
        },
        {
          heading: 'متى تصعد؟',
          paragraphs: [
            'قبل المغرب بقليل لترى المدينة نهارًا ثم وهي تضيء. وهي أيضًا أكثر الساعات ازدحامًا، فاترك وقتًا للمصعد. أسعار التذاكر والمواعيد تتغير، ونؤكدها لك إن أضفت البرج إلى يومك.',
            'ويناسب ختام يوم المتاحف، فـ[[attraction:egyptian-museum|المتحف المصري]] على الضفة المقابلة.',
          ],
        },
      ],
      faq: [
        ['كم ارتفاع برج القاهرة؟', '187 مترًا، بحسب محافظة القاهرة.'],
        ['متى بُني برج القاهرة؟', 'بين 1956 و1961، بتصميم المعماري المصري نعوم شبيب.'],
        ['هل تظهر الأهرامات من برج القاهرة؟', 'في اليوم الصافي نعم، على الأفق الغربي. وكثيرًا ما يحجبها الغبار.'],
      ],
    },
  },
  'al-hussein-mosque': {
    sources: [CAIRO_GOV_MOSQUES, MEE_MOSQUES, AHRAM_HUSSEIN, ARCHNET_HUSSEIN, ARCHNET_UMBRELLAS, UNESCO_CAIRO],
    en: {
      title: 'Al-Hussein Mosque, Cairo: history and how to visit',
      body: [
        'Al-Hussein Mosque stands beside Khan el-Khalili, and few places are closer to Egyptian hearts. It is named after al-Husayn, the grandson of the Prophet Muhammad ﷺ, and by long tradition its shrine holds his head.',
        'What you see is mostly the mosque that Khedive Ismail rebuilt in the 1870s. One piece is far older: a minaret raised in 1237 over a doorway of the first, Fatimid shrine.',
      ],
      facts: [
        ['Named after', 'Al-Husayn, grandson of the Prophet ﷺ'],
        ['Oldest visible part', 'A minaret of 1237'],
        ['Rebuilt', 'Under Khedive Ismail, in the 1870s'],
        ['Where', 'Beside Khan el-Khalili, across from Al-Azhar'],
      ],
      sections: [
        {
          heading: 'What is the story of Al-Hussein Mosque?',
          paragraphs: [
            'It began as a stone shrine built under the Fatimids by the vizier al-Salih Tala’i. Saladin cared for it and added a school beside it. Candles lit by visitors once set it on fire, and it was repaired and enlarged more than once, the last great time under Khedive Ismail.',
            'In 1953 the government enlarged it again, to 3,340 square metres. The newest thing is overhead: three great umbrellas that open over the square when the crowd is too big for the mosque.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'One mosque, five ages',
              items: [
                { label: 'The first shrine', period: '1154', note: 'Fatimid' },
                { label: 'The old minaret', period: '1237' },
                { label: 'Rebuilt by Khedive Ismail', period: '1870s' },
                { label: 'Enlarged', period: '1953' },
                { label: 'The umbrellas of the square', period: '2000' },
              ],
            },
          ],
        },
        {
          heading: 'How do you visit Al-Hussein?',
          paragraphs: [
            'As a guest in a house of prayer. Cover arms, legs and, for women, hair; leave your shoes at the door; keep your phone in your pocket unless you are told otherwise. Prayer times and Fridays are for worshippers, and rules for visitors who are not Muslim can differ by day, so your guide asks first. [[article:what-to-wear-in-egypt|What to wear]] has the details.',
            'The square outside belongs to everyone. Sit at one of its cafés and watch Cairo pass, above all on a Ramadan night.',
          ],
        },
        {
          heading: 'What is around it?',
          paragraphs: [
            '[[attraction:khan-el-khalili|Khan el-Khalili]] opens off the square, [[attraction:al-azhar|Al-Azhar]] is across the road, and [[attraction:al-muizz-street|Al-Mu‘izz Street]] is a few minutes’ walk. That is the end of our old-city day.',
          ],
        },
      ],
      faq: [
        [
          'Who is Al-Hussein Mosque named after?',
          'Al-Husayn ibn Ali, the grandson of the Prophet Muhammad ﷺ. By long tradition the shrine in the mosque holds his head.',
        ],
        [
          'How old is Al-Hussein Mosque?',
          'The shrine goes back to the Fatimids and one minaret to 1237. Most of the building dates from Khedive Ismail’s rebuilding in the 1870s.',
        ],
        ['Is Al-Hussein Mosque near Khan el-Khalili?', 'Right beside it. They share the same square.'],
      ],
    },
    ar: {
      title: 'مسجد الحسين في القاهرة: تاريخه وآداب زيارته',
      body: [
        'مسجد الإمام الحسين بجوار خان الخليلي من أقرب الأماكن إلى قلوب المصريين. سُمّي باسم الحسين بن علي رضي الله عنهما، سبط النبي ﷺ، ويُروى أن المشهد الذي فيه يضم رأسه الشريف.',
        'وأغلب ما تراه اليوم هو المسجد الذي أعاد الخديوي إسماعيل بناءه في سبعينيات القرن التاسع عشر. وفيه جزء أقدم بكثير: مئذنة أُقيمت عام 1237 فوق باب من المشهد الفاطمي الأول.',
      ],
      facts: [
        ['سُمّي باسم', 'الحسين بن علي رضي الله عنهما'],
        ['أقدم ما يظهر منه', 'مئذنة من عام 1237'],
        ['إعادة البناء', 'في عهد الخديوي إسماعيل، سبعينيات القرن التاسع عشر'],
        ['الموقع', 'بجوار خان الخليلي ومقابل الأزهر'],
      ],
      sections: [
        {
          heading: 'ما قصة مسجد الحسين؟',
          paragraphs: [
            'بدأ مشهدًا من الحجر بناه الوزير الصالح طلائع في العصر الفاطمي. ثم اعتنى به صلاح الدين وأنشأ بجواره مدرسة. واحترق مرة بشموع الزوار، وجُدّد ووُسّع أكثر من مرة، وكان آخر تجديد كبير في عهد الخديوي إسماعيل.',
            'وفي عام 1953 وسّعته الدولة إلى 3340 مترًا مربعًا. وأحدث ما فيه فوق رأسك: ثلاث مظلات كبيرة تُفتح فوق الساحة حين يضيق المسجد بالمصلين.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'مسجد واحد وخمسة عصور',
              items: [
                { label: 'المشهد الأول', period: '1154', note: 'العصر الفاطمي' },
                { label: 'المئذنة القديمة', period: '1237' },
                { label: 'بناء الخديوي إسماعيل', period: 'سبعينيات القرن 19' },
                { label: 'التوسعة', period: '1953' },
                { label: 'مظلات الساحة', period: '2000' },
              ],
            },
          ],
        },
        {
          heading: 'ما آداب زيارة مسجد الحسين؟',
          paragraphs: [
            'هو بيت صلاة قبل أن يكون معلمًا. لباس ساتر، والحذاء يُترك عند الباب، والهاتف في الجيب ما لم يُؤذن بالتصوير. ويزدحم المسجد في الصلوات ويوم الجمعة وليالي رمضان، فمن أراد زيارة هادئة فليأتِ بين الصلوات صباحًا.',
            'وفي المسجد قاعة للآثار النبوية أنشأها الخديوي عباس حلمي الثاني، ولا تُفتح للزوار في كل وقت.',
          ],
        },
        {
          heading: 'ماذا حول المسجد؟',
          paragraphs: [
            'يبدأ [[attraction:khan-el-khalili|خان الخليلي]] من ساحته، و[[attraction:al-azhar|الجامع الأزهر]] في الجهة المقابلة، و[[attraction:al-muizz-street|شارع المعز]] على بعد دقائق سيرًا. وهذا ختام يوم المدينة القديمة عندنا. وللسهر حوله في رمضان اقرأ [[article:ramadan-in-egypt|رمضان في مصر]].',
          ],
        },
      ],
      faq: [
        [
          'لماذا سُمّي مسجد الحسين بهذا الاسم؟',
          'نسبة إلى الحسين بن علي رضي الله عنهما، سبط النبي ﷺ. ويُروى أن المشهد الذي في المسجد يضم رأسه الشريف.',
        ],
        [
          'متى بُني مسجد الحسين في القاهرة؟',
          'يعود المشهد إلى العصر الفاطمي، ومئذنته القديمة إلى عام 1237، وأغلب المبنى الحالي إلى عهد الخديوي إسماعيل في سبعينيات القرن التاسع عشر.',
        ],
        ['هل مسجد الحسين قريب من خان الخليلي؟', 'ملاصق له، ويجمعهما ميدان واحد.'],
      ],
    },
  },
};
