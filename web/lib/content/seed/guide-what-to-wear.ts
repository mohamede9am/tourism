import type { Article, SourceLink } from '../types';
import { SECOND_BATCH } from './shared';

const LP_WOMEN: SourceLink = {
  label: 'Lonely Planet: Top tips for women travelers visiting Egypt (knees, upper arms, mosques, beach resorts)',
  labelAr: 'لونلي بلانت: نصائح للنساء المسافرات إلى مصر (الركبتان، أعلى الذراع، المساجد، المنتجعات الشاطئية)',
  url: 'https://www.lonelyplanet.com/articles/top-tips-for-women-travelers-visiting-egypt',
};
const ROUGH_ETIQUETTE: SourceLink = {
  label: 'Rough Guides: Egypt, culture and etiquette (dress for men and women, shoes off in mosques)',
  labelAr: 'رف جايدز: مصر، العادات وآداب السلوك (ملابس الرجال والنساء، وخلع الحذاء في المساجد)',
  url: 'https://www.roughguides.com/destinations/africa/egypt/culture-etiquette',
};
const INTREPID: SourceLink = {
  label: 'Intrepid Travel: What to wear in Egypt (fabrics, shoes, evenings, dust, hotel pools)',
  labelAr: 'إنتربيد ترافل: ماذا ترتدي في مصر (الأقمشة، الأحذية، الأمسيات، الغبار، ومسابح الفنادق)',
  url: 'https://www.intrepidtravel.com/au/egypt/what-to-wear-in-egypt',
};
const UK_SAFETY: SourceLink = {
  label: 'GOV.UK, Foreign travel advice for Egypt: safety and security, updated 4 December 2026 (modest dress)',
  labelAr: 'الحكومة البريطانية، نصائح السفر إلى مصر: السلامة والأمن، تحديث 4 ديسمبر 2026 (الملابس المحتشمة)',
  url: 'https://www.gov.uk/foreign-travel-advice/egypt/safety-and-security',
};
const SOURCES = [LP_WOMEN, ROUGH_ETIQUETTE, INTREPID, UK_SAFETY];

/** What to pack and what to put on, by place and by season. The Arabic page is written for families from the Gulf. */
export const whatToWear: Article = {
  id: 'what-to-wear-in-egypt',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['sultan-hassan', 'giza-pyramids'],
  primaryTourId: 'old-city',
  publishedAt: SECOND_BATCH,
  updatedAt: SECOND_BATCH,
  t: {
    en: {
      slug: 'what-to-wear-in-egypt',
      title: 'What to wear in Egypt: women, men, mosques, months',
      description:
        'What to wear in Cairo and at the pyramids: modest and light, what women need for a mosque, what men should leave at home, and what to pack for each season.',
      answer:
        'Wear loose, light clothes that cover your shoulders and knees, and closed shoes you can walk in. Women do not need a headscarf in Egypt except inside a mosque, where arms and legs are covered to the wrist and ankle. Men should skip shorts in the city. Bring a warm layer: winter evenings and the desert are cool.',
      sections: [
        {
          heading: 'What should women wear in Egypt?',
          paragraphs: [
            'No law tells a visitor what to wear, and you will see every style in Cairo. Travel writers who know the country say the same thing: cover knees, cleavage and upper arms, and you will draw less attention and feel more at ease. Loose trousers, a long skirt or a midi dress with sleeves all do it, and they are cooler in the sun than bare skin.',
            'A light scarf earns its place in the bag. It covers your hair in a mosque, your shoulders in a market and your face when the wind lifts the sand.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Dress by place',
              columns: ['Where', 'Women', 'Men'],
              rows: [
                ['Streets and markets', 'Shoulders and knees covered', 'Shirt with sleeves, long trousers'],
                ['Pyramids and desert sites', 'The same, with a hat and closed shoes', 'The same'],
                [
                  'Inside a mosque',
                  'Covered to wrists and ankles, hair too',
                  'Covered from shoulder to below the knee',
                ],
                ['Hotel pool', 'Your usual swimsuit', 'Your usual swimsuit'],
              ],
            },
          ],
        },
        {
          heading: 'What do you wear to visit a mosque?',
          paragraphs: [
            'Women cover to the wrists and ankles and put a scarf over the hair. Men cover from the shoulder to below the knee. Everyone takes their shoes off at the door, so wear a pair that slips off easily, and socks if you mind the stone floor.',
            'Some mosques lend a cover-up at the entrance, but not all, so carry your own. You will use it at [[attraction:sultan-hassan|the mosque of Sultan Hasan]] and again at [[attraction:muhammad-ali-mosque|the mosque of Muhammad Ali]], often on the same day.',
          ],
        },
        {
          heading: 'What should men wear?',
          paragraphs: [
            'Shorts belong at the beach. In the city, long trousers and a shirt that covers the shoulders are what Egyptian men wear, and what fits in. Light cotton or linen is enough for most of the year.',
          ],
        },
        {
          heading: 'What do you wear at the pyramids?',
          paragraphs: [
            'Shoes first. The ground is sand and uneven rock, so closed walking shoes beat sandals. Then a hat, sunglasses and sun cream, because there is almost no shade. Leave the white linen suit for dinner: the dust turns it brown.',
            'If you plan to go inside a pyramid, wear trousers. The passages are low and you will be bent over on a ramp. The order that saves the most walking is in [[article:giza-plateau-visit-order|how to visit the Giza plateau]].',
          ],
        },
        {
          heading: 'What should you pack for each season?',
          paragraphs: [
            'Cairo’s winters are cooler than people expect, and its summers are hot. The month-by-month temperatures are in [[article:best-time-to-visit-cairo|the best time to visit Cairo]].',
          ],
          figures: [
            {
              type: 'steps',
              title: 'One small bag for any month',
              items: [
                { title: 'All year', text: 'Closed shoes, a hat, a light scarf, loose cotton or linen.' },
                { title: 'December to February', text: 'Add a jacket. Mornings and evenings are cool.' },
                { title: 'March to May', text: 'One warm layer, and the scarf for windy, dusty days.' },
                {
                  title: 'June to September',
                  text: 'The lightest long clothes you own, and more water than you think.',
                },
                { title: 'October and November', text: 'Summer clothes by day, a light layer at night.' },
              ],
            },
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Do women have to cover their hair in Egypt?',
          answer: 'Only inside a mosque. Elsewhere a headscarf is not expected of visitors.',
        },
        {
          question: 'Can I wear shorts in Cairo?',
          answer:
            'It is better not to. Shorts are normal at beach resorts; in the city both men and women fit in better with their knees covered.',
        },
        {
          question: 'What shoes are best for the pyramids?',
          answer: 'Closed walking shoes. The ground is sand and uneven stone, and there is a lot of it.',
        },
        {
          question: 'Do I need warm clothes in Egypt in winter?',
          answer: 'Yes, a jacket. Days are mild, but evenings and the desert turn cool.',
        },
      ],
    },
    ar: {
      slug: 'ماذا-ترتدي-في-مصر',
      title: 'ماذا ترتدي في مصر؟ ملابس كل فصل وكل مكان',
      description:
        'ماذا تأخذ معك من ملابس لزيارة القاهرة والأهرامات: ما يناسب كل فصل، والحذاء المناسب للصحراء، وآداب دخول المساجد الأثرية، وما يحتاجه الأطفال معك.',
      answer:
        'خذ ملابس خفيفة فضفاضة، وحذاء مغلقًا مريحًا للمشي على الرمل والصخر، وقبعة ونظارة شمس، وطبقة دافئة لأن مساء الشتاء والصحراء باردان. والملابس المحتشمة المعتادة تناسب كل مكان في القاهرة، ومنها المساجد الأثرية التي يُخلع الحذاء عند بابها.',
      sections: [
        {
          heading: 'ماذا ترتدي عند الأهرامات؟',
          paragraphs: [
            'ابدأ بالحذاء. الأرض رمل وصخر غير مستوٍ، فالحذاء المغلق أفضل من النعال. ثم قبعة ونظارة شمس وواقٍ من الشمس لأن الظل يكاد لا يوجد. ومن ترتدي عباءة طويلة فلتختر ما لا يجرّ على الأرض، والألوان الفاتحة جدًا يظهر عليها الغبار سريعًا.',
            'وإن كنت ستدخل الهرم من الداخل فالممرات منخفضة وستمشي منحنيًا على منحدر، فاختر ما تتحرك فيه بسهولة. والترتيب الذي يوفر عليك المشي في [[article:giza-plateau-visit-order|كيف تزور هضبة الجيزة]].',
          ],
          figures: [
            {
              type: 'table',
              title: 'ما يناسب كل مكان',
              columns: ['المكان', 'الأنسب', 'لا تنسَ'],
              rows: [
                ['الأهرامات وسقارة', 'ملابس خفيفة وحذاء مغلق', 'قبعة ونظارة وماء'],
                ['المتاحف', 'ملابس معتادة', 'طبقة خفيفة للتكييف'],
                ['المساجد الأثرية', 'ملابس ساترة', 'حذاء سهل الخلع وجوارب'],
                ['الأسواق القديمة', 'ملابس مريحة', 'حقيبة صغيرة تُغلق'],
              ],
            },
          ],
        },
        {
          heading: 'ما آداب دخول المساجد الأثرية؟',
          paragraphs: [
            'يُخلع الحذاء عند الباب، فاختر حذاء يسهل خلعه. وتغطي النساء الشعر والذراعين والساقين، ويغطي الرجال من الكتف إلى ما تحت الركبة. وبعض المساجد يعير غطاء عند المدخل، لكن لا تعتمد على ذلك.',
            'وستحتاج إلى هذا أكثر من مرة في اليوم الواحد، في [[attraction:sultan-hassan|مسجد السلطان حسن]] ثم في [[attraction:muhammad-ali-mosque|مسجد محمد علي]] بالقلعة. وراعِ أوقات الصلاة إن أردت التصوير بهدوء.',
          ],
        },
        {
          heading: 'ماذا تأخذ في كل فصل؟',
          paragraphs: [
            'شتاء القاهرة أبرد مما يتوقعه كثير من الزوار، وصيفها حار. ودرجات الحرارة شهرًا بشهر في [[article:best-time-to-visit-cairo|أفضل وقت لزيارة القاهرة]].',
          ],
          figures: [
            {
              type: 'steps',
              title: 'حقيبة صغيرة تكفي أي شهر',
              items: [
                { title: 'طوال السنة', text: 'حذاء مغلق وقبعة وملابس قطنية فضفاضة.' },
                { title: 'من ديسمبر إلى فبراير', text: 'أضف سترة، فالصباح والمساء باردان.' },
                { title: 'من مارس إلى مايو', text: 'طبقة دافئة واحدة، وغطاء للوجه في أيام الرياح والغبار.' },
                { title: 'من يونيو إلى سبتمبر', text: 'أخف ما عندك، وماء أكثر مما تظن.' },
                { title: 'أكتوبر ونوفمبر', text: 'ملابس صيفية نهارًا وطبقة خفيفة ليلًا.' },
              ],
            },
          ],
        },
        {
          heading: 'ماذا يحتاج الأطفال؟',
          paragraphs: [
            'حذاء مغلق وقبعة لكل طفل، وملابس إضافية لأن الرمل لا يرحم، وسترة خفيفة للمتاحف المكيفة. والعربة الصغيرة صعبة على رمل الهضبة، فحامل الطفل أسهل هناك.',
          ],
        },
        {
          heading: 'هل يوجد لباس مفروض على الزوار؟',
          paragraphs: [
            'لا يُفرض على الزائر لباس معين في الشارع، وسترى في القاهرة كل الأنماط. وتتفق نصائح السفر على الاحتشام في المدينة والأسواق والأحياء القديمة، ويزيد ذلك في رمضان: [[article:ramadan-in-egypt|زيارة القاهرة في رمضان]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'هل أحتاج ملابس شتوية في مصر؟',
          answer: 'من ديسمبر إلى فبراير نعم: سترة تكفي. النهار معتدل، لكن المساء والصحراء باردان.',
        },
        {
          question: 'ما أفضل حذاء لزيارة الأهرامات؟',
          answer: 'حذاء مغلق مريح للمشي، لأن الأرض رمل وصخر غير مستوٍ والمسافات بين الأهرامات طويلة.',
        },
        {
          question: 'هل تناسب العباءة زيارة الأهرامات؟',
          answer:
            'نعم، إذا كانت خفيفة ولا تجرّ على الأرض. ولدخول الهرم من الداخل يفضل لباس تتحركين فيه بسهولة لأن الممرات منخفضة.',
        },
        {
          question: 'هل يُطلب خلع الحذاء في المساجد الأثرية؟',
          answer: 'نعم، عند الباب. فاختر حذاء يسهل خلعه، ومعك جوارب إن أردت.',
        },
      ],
    },
  },
};
