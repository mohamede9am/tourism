import type { Article } from '../../types';
import { DRAFT } from '../shared';
import {
  CAIRO_GOV_RELIGIONS,
  CNN_BEN_EZRA,
  EGYMON_COPTIC_MUSEUM,
  EGYMON_COPTIC_OPENING,
  EGYMON_HANGING,
  JNS_BEN_EZRA,
  NATGEO_GENIZA,
} from './sources';

const SOURCES = [
  CAIRO_GOV_RELIGIONS,
  EGYMON_HANGING,
  EGYMON_COPTIC_MUSEUM,
  EGYMON_COPTIC_OPENING,
  NATGEO_GENIZA,
  CNN_BEN_EZRA,
  JNS_BEN_EZRA,
];

export const copticCairo: Article = {
  id: 'coptic-cairo-history',
  kind: 'history',
  topicIds: ['coptic-cairo-history', 'religious-landmarks'],
  attractionIds: ['babylon-fortress', 'hanging-church', 'coptic-museum', 'ben-ezra'],
  primaryTourId: 'old-city',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'coptic-cairo-history',
      title: 'Coptic Cairo: the fortress, the churches and the synagogue',
      description:
        'What Coptic Cairo is: a Roman fortress, the Hanging Church built over it, the Coptic Museum and the Ben Ezra Synagogue, all a short walk apart.',
      answer:
        'Coptic Cairo is the oldest part of the city: a Roman fortress called Babylon, with churches, a museum and a synagogue inside and around its walls. The Hanging Church stands over the ruins of the fort, the Coptic Museum opened beside it in 1910, and the Ben Ezra Synagogue is a few steps further on.',
      sections: [
        {
          heading: 'Why is it called the oldest part of Cairo?',
          paragraphs: [
            'Because it was here before Cairo. The Romans built the fortress of Babylon at a point from which they could control Egypt along the Nile.',
            'After the Arab conquest in the seventh century, the new capital, Fustat, grew up around this fortress. Cairo itself was founded a little to the north three centuries later.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Old Cairo from the fortress to today',
              items: [
                { label: 'Fustat grows around the Roman fortress', period: '7th century' },
                { label: 'Oldest icon in the Hanging Church', period: '15th century' },
                { label: 'Ben Ezra Synagogue rebuilt', period: '1889' },
                { label: 'Documents taken from the synagogue store room', period: '1897' },
                { label: 'Building of the Coptic Museum begins', period: '1908' },
                { label: 'Coptic Museum opens', period: '1910', note: '14 March' },
                { label: 'Ben Ezra Synagogue reopens after restoration', period: '2023' },
              ],
            },
          ],
        },
        {
          heading: 'Why is the Hanging Church “hanging”?',
          paragraphs: [
            'It is not suspended from anything. It was built over the ruins of the Roman fort, on top of its gatehouse, so the nave sits above a passageway.',
            'Inside, look up: the ceiling was made to look like Noah’s Ark. Then look at the icons on the walls. The oldest dates to the fifteenth century, and most of the others to the end of the eighteenth.',
          ],
        },
        {
          heading: 'What is in the Coptic Museum?',
          paragraphs: [
            'The largest collection of Coptic artifacts in the world. Marcus Simaika Pasha began building it in 1908, with the approval of Pope Cyril V, and it opened on 14 March 1910.',
            'The building is part of the collection. Simaika gathered antiquities and architectural pieces from older churches that were being renovated, and used them to build the museum.',
          ],
        },
        {
          heading: 'Why is there a synagogue in Coptic Cairo?',
          paragraphs: [
            'Because Old Cairo was home to more than one faith. The Ben Ezra Synagogue was rebuilt in 1889 and reopened in 2023 after about a decade of restoration.',
            'It is known for its store room, the genizah, where worn-out writings were put away for centuries. In 1897, nearly 200,000 documents were taken from it for study, according to National Geographic.',
          ],
        },
        {
          heading: 'Can I see it all in one visit?',
          paragraphs: [
            'Yes. The fortress, the Hanging Church, the Coptic Museum and the synagogue stand close together, next to Mar Girgis metro station, and you walk from one to the next.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Four places in one short walk',
              columns: ['Place', 'What it is', 'A date to know'],
              rows: [
                [
                  'Babylon Fortress',
                  'The Roman fortress the district grew around',
                  'Fustat grew up around it in the 7th century',
                ],
                [
                  'Hanging Church',
                  'A church built over the gatehouse of the fort',
                  'Its oldest icon is from the 15th century',
                ],
                ['Coptic Museum', 'The largest collection of Coptic artifacts in the world', 'Opened on 14 March 1910'],
                [
                  'Ben Ezra Synagogue',
                  'A synagogue known for its store room, the genizah',
                  'Rebuilt in 1889, reopened in 2023',
                ],
              ],
            },
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'When did the Coptic Museum open?',
          answer: 'On 14 March 1910. Marcus Simaika Pasha began building it in 1908.',
        },
        {
          question: 'Is the Hanging Church really hanging?',
          answer: 'No. It was built over the ruins of the Roman fort, and its nave sits above a passageway.',
        },
      ],
    },
    ar: {
      slug: 'تاريخ-القاهرة-القبطية',
      title: 'القاهرة القبطية: الحصن والكنائس والمعبد',
      description:
        'ما هي القاهرة القبطية: حصن روماني، والكنيسة المعلقة فوقه، والمتحف القبطي ومعبد بن عزرا، وكلها على مسافة مشي قصيرة.',
      answer:
        'القاهرة القبطية أقدم جزء في المدينة: حصن روماني اسمه بابليون، وداخل أسواره وحولها كنائس ومتحف ومعبد يهودي. الكنيسة المعلقة مبنية فوق أطلال الحصن، والمتحف القبطي افتُتح بجوارها عام 1910، ومعبد بن عزرا على بعد خطوات.',
      sections: [
        {
          heading: 'لماذا تُسمى أقدم جزء في القاهرة؟',
          paragraphs: [
            'لأنها كانت هنا قبل القاهرة. بنى الرومان حصن بابليون في موقع يتحكمون منه في مصر على امتداد النيل.',
            'وبعد الفتح العربي في القرن السابع نشأت العاصمة الجديدة، الفسطاط، حول هذا الحصن. أما القاهرة نفسها فتأسست إلى الشمال قليلًا بعد ثلاثة قرون.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'مصر القديمة من الحصن إلى اليوم',
              items: [
                { label: 'الفسطاط تنشأ حول الحصن الروماني', period: 'القرن السابع' },
                { label: 'أقدم أيقونة في الكنيسة المعلقة', period: 'القرن الخامس عشر' },
                { label: 'إعادة بناء معبد بن عزرا', period: '1889' },
                { label: 'إخراج الوثائق من مخزن المعبد', period: '1897' },
                { label: 'بدء بناء المتحف القبطي', period: '1908' },
                { label: 'افتتاح المتحف القبطي', period: '1910', note: '14 مارس' },
                { label: 'إعادة افتتاح معبد بن عزرا بعد الترميم', period: '2023' },
              ],
            },
          ],
        },
        {
          heading: 'لماذا سُميت الكنيسة «المعلقة»؟',
          paragraphs: [
            'ليست معلقة في شيء. بُنيت فوق أطلال الحصن الروماني، على بوابته، فصار صحنها فوق ممر.',
            'في الداخل انظر إلى أعلى: السقف صُنع على هيئة سفينة نوح. ثم انظر إلى الأيقونات على الجدران. أقدمها يعود إلى القرن الخامس عشر، وأغلب الباقي إلى نهاية القرن الثامن عشر.',
          ],
        },
        {
          heading: 'ماذا يضم المتحف القبطي؟',
          paragraphs: [
            'أكبر مجموعة من الآثار القبطية في العالم. بدأ مرقس سميكة باشا بناءه عام 1908 بموافقة البابا كيرلس الخامس، وافتُتح في 14 مارس 1910.',
            'والمبنى نفسه جزء من المجموعة. جمع سميكة باشا آثارًا وعناصر معمارية من كنائس قديمة كانت تُرمَّم، واستخدمها في بناء المتحف.',
          ],
        },
        {
          heading: 'لماذا يوجد معبد يهودي في القاهرة القبطية؟',
          paragraphs: [
            'لأن مصر القديمة ضمت أكثر من ديانة. أُعيد بناء معبد بن عزرا عام 1889، وأُعيد افتتاحه عام 2023 بعد ترميم استمر نحو عشر سنوات.',
            'ويشتهر بمخزنه، الجنيزة، الذي كانت تُحفظ فيه الكتابات البالية على مدى قرون. وفي عام 1897 أُخرج منه نحو 200 ألف وثيقة للدراسة، بحسب ناشيونال جيوغرافيك.',
          ],
        },
        {
          heading: 'هل يمكن أن أراها كلها في زيارة واحدة؟',
          paragraphs: [
            'نعم. الحصن والكنيسة المعلقة والمتحف القبطي والمعبد متجاورة، بجوار محطة مترو مار جرجس، وتنتقل بينها مشيًا.',
          ],
          figures: [
            {
              type: 'table',
              title: 'أربعة أماكن في جولة قصيرة واحدة',
              columns: ['المكان', 'ما هو', 'تاريخ تعرفه'],
              rows: [
                ['حصن بابليون', 'الحصن الروماني الذي نشأ الحي حوله', 'نشأت الفسطاط حوله في القرن السابع'],
                ['الكنيسة المعلقة', 'كنيسة بُنيت فوق بوابة الحصن', 'أقدم أيقوناتها من القرن الخامس عشر'],
                ['المتحف القبطي', 'أكبر مجموعة من الآثار القبطية في العالم', 'افتُتح في 14 مارس 1910'],
                ['معبد بن عزرا', 'معبد يهودي يشتهر بمخزنه، الجنيزة', 'أُعيد بناؤه عام 1889 وافتتاحه عام 2023'],
              ],
            },
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'متى افتُتح المتحف القبطي؟',
          answer: 'في 14 مارس 1910. وبدأ مرقس سميكة باشا بناءه عام 1908.',
        },
        {
          question: 'هل الكنيسة المعلقة معلقة فعلًا؟',
          answer: 'لا. بُنيت فوق أطلال الحصن الروماني، وصحنها يقع فوق ممر.',
        },
      ],
    },
  },
};
