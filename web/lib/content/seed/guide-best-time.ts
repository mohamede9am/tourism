import type { Article, Infographic, SourceLink } from '../types';
import { DRAFT } from './shared';

const SOURCES: readonly SourceLink[] = [
  {
    label:
      'World Meteorological Organization, World Weather Information Service: Cairo (monthly averages for 1981–2010 from Egypt’s meteorological service)',
    labelAr:
      'المنظمة العالمية للأرصاد الجوية، خدمة معلومات الطقس العالمية: القاهرة (متوسطات شهرية للفترة 1981–2010 من هيئة الأرصاد المصرية)',
    url: 'https://worldweather.wmo.int/en/city.html?cityId=248',
  },
];

/** Average daily low and high for each month, in °C, exactly as the source gives them. Read on 2026-12-23. */
const NORMALS: readonly (readonly [low: number, high: number])[] = [
  [9.7, 19.0],
  [10.3, 20.3],
  [12.3, 23.4],
  [15.4, 28.2],
  [18.4, 31.9],
  [21.4, 34.6],
  [22.9, 34.8],
  [23.3, 34.5],
  [21.7, 33.1],
  [19.0, 29.7],
  [14.6, 24.7],
  [11.0, 20.4],
];

const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const AR_MONTHS = ['ينا', 'فبر', 'مار', 'أبر', 'ماي', 'يون', 'يول', 'أغس', 'سبت', 'أكت', 'نوف', 'ديس'];

const year = (labels: readonly string[], title: string, caption: string): Infographic => ({
  type: 'months',
  title,
  unit: '°C',
  caption,
  items: NORMALS.map(([low, high], index) => ({ label: labels[index] ?? '', low, high })),
});

/** A planning guide built on thirty years of official monthly averages. The advice on timing a day is our own. */
export const bestTime: Article = {
  id: 'best-time-to-visit-cairo',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['giza-pyramids', 'sphinx', 'citadel'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'best-time-to-visit-cairo',
      title: 'Best time to visit Cairo: the weather month by month',
      description:
        'Cairo is coolest from December to February and hottest from June to August. The official monthly temperatures, and how to plan a day at the pyramids.',
      answer:
        'The most comfortable months for walking around Cairo are October to April, when the average daily high is between 19 and 30 °C. June, July and August are the hottest, with average highs near 35 °C. Rain is rare all year: no month averages more than four rainy days.',
      sections: [
        {
          heading: 'How hot is Cairo in each month?',
          paragraphs: [
            'These are the average daily low and high for each month, measured over the thirty years from 1981 to 2010 and published by the World Meteorological Organization from the figures of Egypt’s meteorological service.',
            'January is the coolest month, with an average high of 19.0 °C and an average low of 9.7 °C. July is the hottest by day, with an average high of 34.8 °C.',
          ],
          figures: [
            year(
              EN_MONTHS,
              'Cairo through the year: average daily low and high',
              'Each bar runs from the month’s average low to its average high, in °C, rounded to the nearest degree.',
            ),
          ],
        },
        {
          heading: 'Which months are best for the pyramids?',
          paragraphs: [
            'The Giza plateau is open desert with little shade, so the temperature matters more there than inside a museum. From November to March the average high stays below 25 °C, which suits a full day outside.',
            'April and October are warmer, with average highs of 28.2 and 29.7 °C, and still comfortable with an early start.',
            'In summer the answer is the order of the day, not the month. Our [[tour:pyramids-gem|pyramids and Grand Egyptian Museum day]] already runs that way: the plateau and the Sphinx in the morning, the museum, which is indoors, after lunch.',
          ],
        },
        {
          heading: 'Does it rain in Cairo?',
          paragraphs: [
            'Hardly. From May to October each month averages 0.4 millimetres of rain or less. The wettest months are December to March, and even they average between 4 and 6 millimetres and fewer than four rainy days each.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'Rain in Cairo is a matter of a few days a year',
              items: [
                { value: '0.0 mm', label: 'Average rain in June, July and August' },
                { value: '5.7 mm', label: 'Average rain in March, the wettest month' },
                { value: '3.8 days', label: 'Rainy days in February, the most of any month' },
              ],
            },
          ],
        },
        {
          heading: 'Is Cairo cold in winter?',
          paragraphs: [
            'Not by day. Nights and early mornings are another matter: the average low in January is 9.7 °C. Bring a layer for the first hour at the pyramids and for the evening.',
          ],
        },
        {
          heading: 'How do I plan a day in the hot months?',
          paragraphs: [
            'Start early, keep the open-air sites for the morning and the museums for the afternoon, and carry water. A private tour can start earlier than its programme says if you ask when you book.',
            'For how to split your days whatever the month, see [[article:how-many-days-in-cairo|how many days you need in Cairo]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'What is the hottest month in Cairo?',
          answer: 'July, with an average daily high of 34.8 °C. June and August are within half a degree of it.',
        },
        {
          question: 'What is the coolest month in Cairo?',
          answer: 'January, with an average daily high of 19.0 °C and an average low of 9.7 °C.',
        },
        {
          question: 'Does it rain in Cairo in winter?',
          answer:
            'A little. December to March average between 4 and 6 millimetres of rain a month, on fewer than four days.',
        },
      ],
    },
    ar: {
      slug: 'أفضل-وقت-لزيارة-القاهرة',
      title: 'أفضل وقت لزيارة القاهرة: الطقس شهرًا بشهر',
      description:
        'القاهرة أبرد ما تكون من ديسمبر إلى فبراير وأحرّ ما تكون من يونيو إلى أغسطس. درجات الحرارة الشهرية الرسمية، وكيف تخطط ليوم الأهرامات.',
      answer:
        'أنسب الشهور للمشي في القاهرة من أكتوبر إلى أبريل، حين يكون متوسط العظمى اليومية بين 19 و30 درجة مئوية. أما يونيو ويوليو وأغسطس فهي الأحرّ، ومتوسط العظمى فيها قرابة 35 درجة. والمطر نادر طوال السنة: لا يزيد متوسط الأيام الممطرة في أي شهر على أربعة.',
      sections: [
        {
          heading: 'كم تبلغ الحرارة في القاهرة في كل شهر؟',
          paragraphs: [
            'هذه متوسطات الصغرى والعظمى اليومية لكل شهر، مقيسة على مدى ثلاثين سنة من 1981 إلى 2010، وتنشرها المنظمة العالمية للأرصاد الجوية عن بيانات هيئة الأرصاد المصرية.',
            'يناير أبرد الشهور، بمتوسط عظمى 19.0 درجة ومتوسط صغرى 9.7 درجة. ويوليو أحرّها نهارًا، بمتوسط عظمى 34.8 درجة.',
          ],
          figures: [
            year(
              AR_MONTHS,
              'القاهرة على مدار السنة: متوسط الصغرى والعظمى اليومية',
              'كل عمود يمتد من متوسط الصغرى إلى متوسط العظمى في الشهر، بالدرجة المئوية مقرّبة إلى أقرب درجة.',
            ),
          ],
        },
        {
          heading: 'ما أفضل الشهور لزيارة الأهرامات؟',
          paragraphs: [
            'هضبة الجيزة صحراء مكشوفة قليلة الظل، فالحرارة هناك أهم منها داخل المتحف. من نوفمبر إلى مارس يبقى متوسط العظمى أقل من 25 درجة، وهذا يناسب يومًا كاملًا في الخارج.',
            'أبريل وأكتوبر أدفأ، بمتوسط عظمى 28.2 و29.7 درجة، ويظلان مريحين مع بداية مبكرة.',
            'وفي الصيف الحل في ترتيب اليوم لا في الشهر. و[[tour:pyramids-gem|يوم الأهرامات والمتحف المصري الكبير]] عندنا يسير هكذا أصلًا: الهضبة وأبو الهول صباحًا، ثم المتحف، وهو مغلق ومكيف، بعد الغداء.',
          ],
        },
        {
          heading: 'هل تمطر في القاهرة؟',
          paragraphs: [
            'قليلًا جدًا. من مايو إلى أكتوبر لا يزيد متوسط المطر في الشهر على 0.4 ملّيمتر. وأكثر الشهور مطرًا من ديسمبر إلى مارس، ومع ذلك فمتوسطها بين 4 و6 ملّيمترات، في أقل من أربعة أيام ممطرة لكل شهر.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'المطر في القاهرة أيام قليلة في السنة',
              items: [
                { value: '0.0 مم', label: 'متوسط المطر في يونيو ويوليو وأغسطس' },
                { value: '5.7 مم', label: 'متوسط المطر في مارس، أكثر الشهور مطرًا' },
                { value: '3.8 يوم', label: 'الأيام الممطرة في فبراير، وهي الأكثر بين الشهور' },
              ],
            },
          ],
        },
        {
          heading: 'هل القاهرة باردة في الشتاء؟',
          paragraphs: [
            'ليس نهارًا. أما الليل والصباح الباكر فشأن آخر: متوسط الصغرى في يناير 9.7 درجة. خذ معك ما ترتديه فوق ملابسك للساعة الأولى عند الأهرامات وللمساء.',
          ],
        },
        {
          heading: 'كيف أخطط ليوم في الشهور الحارة؟',
          paragraphs: [
            'ابدأ مبكرًا، واجعل الأماكن المكشوفة للصباح والمتاحف لما بعد الظهر، واحمل معك ماءً. والجولة الخاصة يمكن أن تبدأ أبكر من موعد برنامجها إذا طلبت ذلك عند الحجز.',
            'ولتقسيم أيامك أيًّا كان الشهر، اقرأ [[article:how-many-days-in-cairo|كم يومًا تحتاج في القاهرة]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'ما أحرّ شهور السنة في القاهرة؟',
          answer: 'يوليو، بمتوسط عظمى يومية 34.8 درجة مئوية. ويونيو وأغسطس يقلان عنه بأقل من نصف درجة.',
        },
        {
          question: 'ما أبرد شهور السنة في القاهرة؟',
          answer: 'يناير، بمتوسط عظمى يومية 19.0 درجة ومتوسط صغرى 9.7 درجة.',
        },
        {
          question: 'هل تمطر في القاهرة شتاءً؟',
          answer: 'قليلًا. متوسط المطر من ديسمبر إلى مارس بين 4 و6 ملّيمترات في الشهر، في أقل من أربعة أيام.',
        },
      ],
    },
  },
};
