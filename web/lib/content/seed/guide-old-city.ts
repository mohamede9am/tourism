import type { Article } from '../types';
import {
  ARCHNET_AZHAR,
  ARCHNET_HASAN,
  CAIRO_GOV_CITADEL,
  EGYMON_COPTIC_MUSEUM,
  EGYMON_HANGING,
  EGYMON_MUIZZ,
  WIKIPEDIA_KHAN,
} from './history/sources';
import { DRAFT } from './shared';
import { MAP_NOTE, mapOfPlaces } from './place-map';

const SOURCES = [
  EGYMON_HANGING,
  EGYMON_COPTIC_MUSEUM,
  CAIRO_GOV_CITADEL,
  ARCHNET_HASAN,
  ARCHNET_AZHAR,
  EGYMON_MUIZZ,
  WIKIPEDIA_KHAN,
];

/** A planning guide for the old city day. Its facts are the ones our history articles already source. */
export const oldCityDay: Article = {
  id: 'old-city-day-guide',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['hanging-church', 'citadel', 'sultan-hassan', 'al-azhar', 'khan-el-khalili'],
  primaryTourId: 'old-city',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'islamic-and-coptic-cairo-in-one-day',
      title: 'Islamic and Coptic Cairo in one day: what to see',
      description:
        'How to see Coptic Cairo and Islamic Cairo in a single day: the order that works, what each stop is, and what to read before you go.',
      answer:
        'You do not have to choose between Coptic and Islamic Cairo: one day covers both. Start in Coptic Cairo with the Hanging Church, the synagogue and the Coptic Museum, go up to the Citadel, then finish among the great mosques and in the lanes of Khan el-Khalili.',
      sections: [
        {
          heading: 'In what order should I see the old city?',
          paragraphs: [
            'Oldest first, and south to north. Coptic Cairo is the oldest part of the city and its sights stand close together, so it makes a calm start. The Citadel comes next, and the mosques and the bazaar close the day.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'The old city day, stop by stop',
              items: [
                { title: 'Hanging Church', text: 'Built over the ruins of the Roman fort.' },
                { title: 'Ben Ezra Synagogue', text: 'A few steps from the church.' },
                { title: 'Coptic Museum', text: 'The largest collection of Coptic artifacts in the world.' },
                { title: 'Citadel', text: 'Begun by Salah al-Din in 1176, on the Mokattam hills.' },
                { title: 'Sultan Hasan', text: 'A madrasa, mosque and mausoleum built in 1356–1363.' },
                { title: 'Al-Azhar', text: 'Founded in 970 as the mosque of the new city.' },
                { title: 'Khan el-Khalili', text: 'The bazaar, beside al-Muizz Street.' },
              ],
            },
          ],
        },
        {
          heading: 'What if I only have half a day?',
          paragraphs: [
            'Then choose one side. Coptic Cairo is compact: the church, the synagogue and the museum are a short walk from each other. Islamic Cairo is spread wider, from the Citadel to the bazaar. Tell us which one interests you and we shape the tour around it.',
          ],
          figures: [
            mapOfPlaces({
              title: 'The old city day on a map, from south to north',
              stops: [
                {
                  id: 'hanging-church',
                  label: 'Coptic Cairo',
                  note: 'The church, the synagogue and the museum, a short walk apart',
                },
                { id: 'citadel', label: 'Citadel', note: 'The mosque of Sultan Hasan stands across from it' },
                { id: 'al-azhar', label: 'Al-Azhar', note: 'Khan el-Khalili is beside it' },
              ],
              routes: [
                [0, 1],
                [1, 2],
              ],
              caption: MAP_NOTE.en,
            }),
          ],
        },
        {
          heading: 'What should I read before the day?',
          paragraphs: [
            'Three short histories on this site cover the day: [[article:coptic-cairo-history|Coptic Cairo]], [[article:cairo-citadel-history|the Citadel]], and [[article:three-mosques-three-ages|the three mosques that mark three ages of the city]]. Each one lists its sources, and each takes a few minutes.',
          ],
        },
        {
          heading: 'Where does the day end?',
          paragraphs: [
            'In Khan el-Khalili. The bazaar takes its name from a merchants’ inn built in the 1380s, and it opens off al-Muizz Street, the main street of the old walled city. It is the right place to slow down after a full day.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Can I see Coptic and Islamic Cairo on the same day?',
          answer: 'Yes. Our old city tour does exactly that, starting in Coptic Cairo and ending in Khan el-Khalili.',
        },
        {
          question: 'Which is older, Coptic Cairo or Islamic Cairo?',
          answer:
            'Coptic Cairo. It grew inside and around a Roman fortress, while al-Azhar, the mosque of the new city, was founded in 970.',
        },
      ],
    },
    ar: {
      slug: 'القاهرة-الإسلامية-والقبطية-في-يوم-واحد',
      title: 'القاهرة الإسلامية والقبطية في يوم واحد: ماذا ترى؟',
      description:
        'كيف ترى القاهرة القبطية والقاهرة الإسلامية في يوم واحد: الترتيب المناسب، وما هي كل محطة، وماذا تقرأ قبل الزيارة.',
      answer:
        'لست مضطرًا للاختيار بين القاهرة القبطية والإسلامية: يوم واحد يكفي للاثنتين. ابدأ بالقاهرة القبطية حيث الكنيسة المعلقة والمعبد والمتحف القبطي، ثم اصعد إلى القلعة، واختم بين المساجد الكبرى وفي أزقة خان الخليلي.',
      sections: [
        {
          heading: 'بأي ترتيب أرى المدينة القديمة؟',
          paragraphs: [
            'الأقدم أولًا، ومن الجنوب إلى الشمال. القاهرة القبطية أقدم جزء في المدينة ومعالمها متجاورة، فهي بداية هادئة. بعدها القلعة، ثم المساجد والسوق في ختام اليوم.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'يوم المدينة القديمة محطة بمحطة',
              items: [
                { title: 'الكنيسة المعلقة', text: 'مبنية فوق أطلال الحصن الروماني.' },
                { title: 'معبد بن عزرا', text: 'على بعد خطوات من الكنيسة.' },
                { title: 'المتحف القبطي', text: 'أكبر مجموعة من الآثار القبطية في العالم.' },
                { title: 'القلعة', text: 'بدأها صلاح الدين عام 1176 على تلال المقطم.' },
                { title: 'السلطان حسن', text: 'مدرسة وجامع وضريح بُنيت في 1356–1363.' },
                { title: 'الأزهر', text: 'تأسس عام 970 جامعًا للمدينة الجديدة.' },
                { title: 'خان الخليلي', text: 'السوق، بجوار شارع المعز.' },
              ],
            },
          ],
        },
        {
          heading: 'وماذا لو كان لدي نصف يوم فقط؟',
          paragraphs: [
            'اختر جانبًا واحدًا. القاهرة القبطية متقاربة: الكنيسة والمعبد والمتحف على مسافة مشي قصيرة. والقاهرة الإسلامية أوسع، من القلعة إلى السوق. أخبرنا بما يهمك ونبني الجولة عليه.',
          ],
          figures: [
            mapOfPlaces({
              title: 'يوم المدينة القديمة على الخريطة، من الجنوب إلى الشمال',
              stops: [
                { id: 'hanging-church', label: 'القاهرة القبطية', note: 'الكنيسة والمعبد والمتحف على مسافة مشي قصيرة' },
                { id: 'citadel', label: 'القلعة', note: 'وفي مواجهتها مسجد السلطان حسن' },
                { id: 'al-azhar', label: 'الأزهر', note: 'وبجواره خان الخليلي' },
              ],
              routes: [
                [0, 1],
                [1, 2],
              ],
              caption: MAP_NOTE.ar,
            }),
          ],
        },
        {
          heading: 'ماذا أقرأ قبل هذا اليوم؟',
          paragraphs: [
            'ثلاث مقالات تاريخية قصيرة في هذا الموقع تغطي اليوم: [[article:coptic-cairo-history|القاهرة القبطية]]، و[[article:cairo-citadel-history|القلعة]]، و[[article:three-mosques-three-ages|المساجد الثلاثة التي تمثل ثلاثة عصور من المدينة]]. كل مقال يذكر مصادره، وقراءته تأخذ دقائق.',
          ],
        },
        {
          heading: 'أين ينتهي اليوم؟',
          paragraphs: [
            'في خان الخليلي. السوق أخذ اسمه من خان للتجار بُني في ثمانينيات القرن الرابع عشر، وهو يتفرع من شارع المعز، الشارع الرئيسي للمدينة القديمة المسوّرة. مكان مناسب للتمهل بعد يوم كامل.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'هل أستطيع رؤية القاهرة القبطية والإسلامية في اليوم نفسه؟',
          answer: 'نعم. جولة المدينة القديمة عندنا تفعل ذلك بالضبط، تبدأ بالقاهرة القبطية وتنتهي في خان الخليلي.',
        },
        {
          question: 'أيهما أقدم، القاهرة القبطية أم الإسلامية؟',
          answer: 'القاهرة القبطية. نشأت داخل حصن روماني وحوله، أما الأزهر، جامع المدينة الجديدة، فتأسس عام 970.',
        },
      ],
    },
  },
};
