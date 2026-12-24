import type { Article, SourceLink } from '../types';
import { SECOND_BATCH } from './shared';

const LP_KIDS: SourceLink = {
  label: 'Lonely Planet: Cairo with kids (carriers not pushchairs, the park, the museum’s advice for under-sixes)',
  labelAr: 'لونلي بلانت: القاهرة مع الأطفال (حامل الطفل بدل العربة، الحديقة، ونصيحة المتحف لمن دون السادسة)',
  url: 'https://www.lonelyplanet.com/articles/cairo-with-kids',
};
const AAA_PARK: SourceLink = {
  label: 'AAA: Al-Azhar Park (the playground on the eastern side)',
  labelAr: 'AAA: حديقة الأزهر (ساحة الألعاب في الجهة الشرقية)',
  url: 'https://ww2.aaa.com/tripcanvas/attraction/al-azhar-park-VA100901',
};
const GEM_OFFICIAL: SourceLink = {
  label: 'Grand Egyptian Museum: official ticketing website (what a visit includes)',
  labelAr: 'المتحف المصري الكبير: الموقع الرسمي للتذاكر (ما تشمله الزيارة)',
  url: 'https://visit-gem.com/en/home',
};
const HOTELS_FAMILY: SourceLink = {
  label: 'Hotels.com: Family-friendly Giza and Cairo (felucca, the Children’s Museum, Dream Park)',
  labelAr: 'هوتيلز دوت كوم: الجيزة والقاهرة للعائلات (الفلوكة، ومتحف الطفل، ودريم بارك)',
  url: 'https://fr.hotels.com/go/egypt/family-friendly-giza',
};
const SOURCES = [LP_KIDS, AAA_PARK, GEM_OFFICIAL, HOTELS_FAMILY];

/** Cairo with children: what works at which age, and what to leave for another trip. */
export const kidsGuide: Article = {
  id: 'cairo-with-kids',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['giza-pyramids', 'gem', 'al-azhar-park'],
  primaryTourId: 'pyramids-gem',
  publishedAt: SECOND_BATCH,
  updatedAt: SECOND_BATCH,
  t: {
    en: {
      slug: 'cairo-with-kids',
      title: 'Cairo with kids: what works, by age and by hour',
      description:
        'Cairo with children: the pyramids early, one museum at a time, a park to run in and a boat at sunset. What suits each age, what to pack and what to skip.',
      answer:
        'Cairo works well with children if you do one big thing a day and start early. The pyramids come first, in the cool of the morning. Then a museum for an hour, not three, a park to run in, and a sail on the Nile before sunset. Bring a baby carrier instead of a pushchair, and expect everyone to be kind to your children.',
      sections: [
        {
          heading: 'What should you do in Cairo with children?',
          paragraphs: [
            'Start with [[attraction:giza-pyramids|the pyramids]]. No child needs them explained: they are enormous, there is sand, and there are camels. Go when the gates open and leave before the heat. Agree on any camel ride through your guide: vendors sometimes hand a child a “free” gift and then ask to be paid.',
            'Then choose one thing for the afternoon, and stop there.',
          ],
          figures: [
            {
              type: 'table',
              title: 'What suits which age',
              columns: ['Age', 'Goes well', 'Leave for later'],
              rows: [
                ['Under 6', 'Al-Azhar Park, a short pyramids visit, a boat', 'Long museum halls'],
                ['6 to 11', 'The pyramids, the boats of Khufu, Tutankhamun’s gold', 'Two museums in a day'],
                ['12 and over', 'Inside a pyramid, Saqqara, the bazaar at night', 'Nothing: ask them'],
              ],
            },
          ],
        },
        {
          heading: 'Is the Grand Egyptian Museum good for children?',
          paragraphs: [
            'Yes, in small doses. The museum itself advises against the visit for children under six. For older ones, pick three things before you go in: the giant Ramesses in the hall, Tutankhamun’s mask, and Khufu’s boat. When those are done, you are done. The rest of the building is in [[article:gem-what-to-see|what to see at the Grand Egyptian Museum]].',
          ],
        },
        {
          heading: 'Where can children run?',
          paragraphs: [
            'In [[attraction:al-azhar-park|Al-Azhar Park]], the green hill above the old city. There is a playground on its eastern side, shade, and a view for the adults. It is also the natural break in an old-city day, between the mosques and the bazaar.',
            'Later, take a felucca. An hour on the Nile before sunset has no traffic in it, and no queue.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'A day that ends without tears',
              items: [
                { title: 'Early', text: 'The pyramids and the Sphinx, before the heat.' },
                { title: 'Midday', text: 'Lunch and the hotel pool. This is not wasted time.' },
                { title: 'Late afternoon', text: 'One museum hall, or the park.' },
                { title: 'Sunset', text: 'A felucca on the Nile, then an early dinner.' },
              ],
            },
          ],
        },
        {
          heading: 'What should you bring?',
          paragraphs: [
            'A carrier, not a pushchair: kerbs are high, pavements are broken and the plateau is sand. A hat for each child, closed shoes, sun cream, wipes and bottled water, because tap water is not for drinking. Pharmacies are everywhere, stay open late and are used to small emergencies.',
            'Ask us for a child seat when you book, with the child’s age, so the right one is in the car.',
          ],
        },
        {
          heading: 'How many days does a family need?',
          paragraphs: [
            'Three are comfortable: one for Giza, one for a museum and the river, one for the old city and the park. The longer answer is in [[article:how-many-days-in-cairo|how many days you need in Cairo]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Is Cairo good for young children?',
          answer:
            'Yes, with a slow plan: one big sight in the morning, rest at midday, and a park or a boat later. It is easier still with children over six.',
        },
        {
          question: 'Can you take a pushchair to the pyramids?',
          answer:
            'You can, but it will sink in the sand. A baby carrier is far easier, there and on the city’s pavements.',
        },
        {
          question: 'Can children go inside the pyramids?',
          answer:
            'Older ones who are not bothered by tight spaces, yes. The passage is low, steep and warm, and there is no way to stop halfway.',
        },
        {
          question: 'What do children like most in Cairo?',
          answer: 'The pyramids and the camels, Tutankhamun’s gold, and sailing on a felucca at sunset.',
        },
      ],
    },
    ar: {
      slug: 'القاهرة-للعائلات-والأطفال',
      title: 'السياحة في القاهرة للعائلات: ما يناسب كل عمر',
      description:
        'السياحة في القاهرة للعوائل والأطفال: الأهرامات مبكرًا، ومتحف واحد في اليوم، وحديقة للجري ومركب وقت الغروب، وما يناسب كل عمر وما تأخذه معك من البيت.',
      answer:
        'القاهرة تناسب العائلات إذا جعلت لكل يوم زيارة كبيرة واحدة وبدأت مبكرًا. الأهرامات أولًا في برودة الصباح، ثم متحف لساعة لا لثلاث، ثم حديقة يجري فيها الأطفال ومركب في النيل قبل المغرب. خذ حامل الطفل بدل العربة، وستجد الناس في كل مكان يرحبون بأطفالك.',
      sections: [
        {
          heading: 'أين تذهب مع الأطفال في القاهرة؟',
          paragraphs: [
            'ابدأ بـ[[attraction:giza-pyramids|الأهرامات]]. لا يحتاج الطفل إلى شرح: بناء هائل ورمل وجمال. كن هناك عند فتح الأبواب وانصرف قبل الحر. واتفق على ركوب الجمل من خلال مرشدك، فبعض الباعة يعطي الطفل هدية «مجانية» ثم يطلب ثمنها.',
            'ثم اختر شيئًا واحدًا لبعد الظهر واكتفِ به.',
          ],
          figures: [
            {
              type: 'table',
              title: 'ما يناسب كل عمر',
              columns: ['العمر', 'يناسبه', 'يؤجَّل'],
              rows: [
                ['أقل من 6 سنوات', 'حديقة الأزهر وزيارة قصيرة للأهرامات ومركب', 'قاعات المتاحف الطويلة'],
                ['من 6 إلى 11', 'الأهرامات ومركب خوفو وذهب توت عنخ آمون', 'متحفان في يوم واحد'],
                ['12 فأكثر', 'داخل الهرم وسقارة والسوق ليلًا', 'لا شيء، اسألهم'],
              ],
            },
          ],
        },
        {
          heading: 'هل يناسب المتحف المصري الكبير الأطفال؟',
          paragraphs: [
            'نعم بجرعات صغيرة. ينصح المتحف نفسه بعدم اصطحاب من هم دون السادسة. ولمن هم أكبر اختاروا قبل الدخول ثلاثة أشياء: تمثال رمسيس الضخم في البهو، وقناع توت عنخ آمون، ومركب خوفو. فإذا رأيتموها انتهت المهمة. وبقية المبنى في [[article:gem-what-to-see|ماذا ترى في المتحف المصري الكبير]].',
          ],
        },
        {
          heading: 'أين يجري الأطفال ويلعبون؟',
          paragraphs: [
            'في [[attraction:al-azhar-park|حديقة الأزهر]]، التل الأخضر فوق القاهرة القديمة. فيها ساحة ألعاب في الجهة الشرقية وظل ومشهد للكبار، وهي استراحة طبيعية بين المساجد والسوق.',
            'ثم الفلوكة. ساعة في النيل قبل المغرب بلا زحام ولا طوابير. ومن أراد الملاهي فدريم بارك في مدينة السادس من أكتوبر غرب القاهرة، وله نصف يوم وحده.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'يوم عائلي هادئ من أوله إلى آخره',
              items: [
                { title: 'الصباح الباكر', text: 'الأهرامات وأبو الهول قبل الحر.' },
                { title: 'الظهيرة', text: 'غداء ومسبح الفندق، وهذا ليس وقتًا ضائعًا.' },
                { title: 'العصر', text: 'قاعة واحدة في متحف، أو الحديقة.' },
                { title: 'قبل المغرب', text: 'فلوكة في النيل ثم عشاء مبكر.' },
              ],
            },
          ],
        },
        {
          heading: 'ماذا تأخذ معك للأطفال؟',
          paragraphs: [
            'حامل الطفل لا العربة: الأرصفة عالية ومكسّرة والهضبة رمل. وقبعة وحذاء مغلق لكل طفل، وواقٍ من الشمس ومناديل، وماء معبأ لأن ماء الصنبور ليس للشرب. والصيدليات في كل مكان وتسهر إلى وقت متأخر.',
            'واطلب مقعد الطفل عند الحجز مع ذكر عمره، ليكون المناسب في السيارة. وإن كنتم عائلة كبيرة فأخبرنا بالعدد لنختار سيارة تتسع لكم مع الحقائب.',
          ],
        },
        {
          heading: 'كم يومًا تحتاج العائلة؟',
          paragraphs: [
            'ثلاثة أيام مريحة: يوم للجيزة، ويوم لمتحف والنيل، ويوم للمدينة القديمة والحديقة. والجواب المفصل في [[article:how-many-days-in-cairo|كم يومًا تحتاج في القاهرة]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'هل القاهرة مناسبة للأطفال الصغار؟',
          answer:
            'نعم ببرنامج هادئ: زيارة كبيرة صباحًا وراحة ظهرًا وحديقة أو مركب بعدها. وتصبح أسهل مع من تجاوزوا السادسة.',
        },
        {
          question: 'هل تنفع عربة الأطفال عند الأهرامات؟',
          answer: 'تغوص في الرمل. حامل الطفل أسهل كثيرًا هناك وعلى أرصفة المدينة.',
        },
        {
          question: 'هل يدخل الأطفال الهرم من الداخل؟',
          answer: 'الكبار منهم ممن لا تضايقهم الأماكن الضيقة. الممر منخفض ومنحدر ودافئ، ولا مكان للتوقف في منتصفه.',
        },
        {
          question: 'ما أكثر ما يحبه الأطفال في القاهرة؟',
          answer: 'الأهرامات والجمال، وذهب توت عنخ آمون، وركوب الفلوكة وقت الغروب.',
        },
      ],
    },
  },
};
