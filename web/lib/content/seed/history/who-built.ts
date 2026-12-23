import type { Article, Infographic, SourceLink } from '../../types';
import { DRAFT } from '../shared';
import { DISCOVER, HARVARD, LIVE_SCIENCE, LS_AGE, NATGEO_SCROLLS, NOVA, SMITHSONIAN } from './sources';

const BOATS: SourceLink = {
  label: 'Wanderlust: The Grand Egyptian Museum is now officially open (the boats found by the Great Pyramid)',
  labelAr: 'وندرلست: افتتاح المتحف المصري الكبير رسميًا (المراكب المكتشفة بجوار الهرم الأكبر)',
  url: 'https://www.wanderlustmagazine.com/?p=84170',
};

const SOURCES = [LIVE_SCIENCE, DISCOVER, LS_AGE, HARVARD, NATGEO_SCROLLS, SMITHSONIAN, NOVA, BOATS];

const reigns = (
  title: string,
  rows: readonly (readonly [label: string, period: string, note: string])[],
): Infographic => ({
  type: 'timeline',
  title,
  items: rows.map(([label, period, note]) => ({ label, period, note })),
});

/**
 * The question people type, answered from what the site's other history pages already source: the kings, the
 * crews, the town they lived in and the logbook one of them left.
 */
export const whoBuilt: Article = {
  id: 'who-built-the-pyramids',
  kind: 'history',
  topicIds: ['pyramids-age'],
  attractionIds: ['giza-pyramids', 'sphinx', 'gem'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'who-built-the-pyramids-of-giza',
      title: 'Who built the pyramids of Giza?',
      description:
        'Three kings of one family had the pyramids of Giza built, and organised crews of Egyptian workers did the work. What we know, and how we know it.',
      answer:
        'The pyramids of Giza were built for three kings of one family: Khufu, his son Khafre and his grandson Menkaure, in the 26th and 25th centuries BC. The work was done by organised, provisioned crews who lived in a town beside the site. They were not slaves, and one of them left a written logbook.',
      sections: [
        {
          heading: 'Which kings built the pyramids?',
          paragraphs: [
            'Three, in three generations. The [[attraction:great-pyramid|Great Pyramid]] was built for Khufu, the [[attraction:khafre-pyramid|second pyramid]] for his son Khafre, and the [[attraction:menkaure-pyramid|third and smallest]] for Khafre’s son Menkaure.',
            'They did not start from nothing. Khufu was the successor of Sneferu, who built the first smooth-sided pyramids at Dahshur. [[article:from-saqqara-to-giza|How the pyramid got its shape]] follows that story from the Step Pyramid to Giza.',
          ],
          figures: [
            reigns('From Sneferu to Menkaure: four reigns in a row', [
              ['Sneferu', 'c. 2575–2551 BC', 'Bent and Red pyramids, Dahshur'],
              ['Khufu', 'c. 2551–2528 BC', 'Great Pyramid, Giza'],
              ['Khafre', 'c. 2520–2494 BC', 'Second pyramid, Giza'],
              ['Menkaure', 'c. 2490–2472 BC', 'Third pyramid, Giza'],
            ]),
          ],
        },
        {
          heading: 'Who did the actual work?',
          paragraphs: [
            'Crews of workers, organised and provisioned. They moved the blocks by boat and on sledges and raised them on ramps and embankments built against the pyramid. Exactly how the ramps were laid out is still debated.',
            'The stone tells the same story of organisation. Most of it is limestone cut close to the site; the fine white casing came from Tura, across the Nile; the granite came from Aswan, about 500 miles to the south.',
          ],
        },
        {
          heading: 'Were the pyramids built by slaves?',
          paragraphs: [
            'No. The archaeologist Mark Lehner excavated a town beside the plateau where the workers lived and were fed. What he found is a settlement of organised, provisioned crews, not a slave camp.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'An organised workforce, in four numbers',
              items: [
                { value: '3', label: 'Kings in three generations of one family' },
                { value: 'About 200', label: 'Men in the boat crew led by Merer' },
                { value: 'About 500 miles', label: 'From the granite quarry at Aswan to Giza' },
                { value: '2013', label: 'The year Merer’s journal was found' },
              ],
            },
          ],
        },
        {
          heading: 'How do we know? The diary of Merer',
          paragraphs: [
            'Because one of the workers wrote it down. In 2013 archaeologists working at Wadi al-Jarf, on the Red Sea, found papyri hidden in caves. They are the oldest known papyri in the world.',
            'Among them is the journal of an official called Merer, who led a crew of about 200 men. He records loading his boat with stone at Tura and taking it along the Nile to Giza. The journal covers the last known year of Khufu’s reign, when the casing of the Great Pyramid was being finished.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'The journey Merer wrote down',
              items: [
                { title: 'Tura', text: 'The crew loads fine white limestone at the quarries across the Nile.' },
                { title: 'The Nile', text: 'The boat carries the stone along the river.' },
                { title: 'Giza', text: 'The stone arrives for the casing of the Great Pyramid.' },
              ],
            },
          ],
        },
        {
          heading: 'Where can I see this for myself?',
          paragraphs: [
            'On the Giza plateau, where the three pyramids stand in the order of the three reigns, and at the Grand Egyptian Museum beside it. The museum’s Khufu’s Boats Museum holds the boats that were found sealed in a pit beside the Great Pyramid.',
            'For the building itself, stone by stone, read [[article:how-pyramids-built|how the pyramids were built]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Who built the Great Pyramid?',
          answer:
            'It was built for King Khufu, whose reign the Metropolitan Museum of Art dates to about 2551–2528 BC, by organised crews of workers.',
        },
        {
          question: 'Were the pyramid builders slaves?',
          answer:
            'No. The town excavated beside the plateau housed and fed organised crews of workers; it was not a slave camp.',
        },
        {
          question: 'Is there any written record from the time of the building?',
          answer:
            'Yes. The papyri found at Wadi al-Jarf in 2013 include the journal of Merer, who carried limestone to Giza in Khufu’s reign.',
        },
      ],
    },
    ar: {
      slug: 'من-بنى-أهرامات-الجيزة',
      title: 'من بنى أهرامات الجيزة؟',
      description:
        'بُنيت أهرامات الجيزة لثلاثة ملوك من أسرة واحدة، ونفّذ العمل فرق منظمة من العمال المصريين. ما نعرفه، وكيف عرفناه.',
      answer:
        'بُنيت أهرامات الجيزة لثلاثة ملوك من أسرة واحدة: خوفو وابنه خفرع وحفيده منكاورع، في القرنين السادس والعشرين والخامس والعشرين قبل الميلاد. ونفّذ العمل فرق منظمة تُصرف لها المؤن، عاشت في مدينة بجوار الموقع. لم يكونوا عبيدًا، وترك أحدهم سجلًا مكتوبًا.',
      sections: [
        {
          heading: 'أي الملوك بنى الأهرامات؟',
          paragraphs: [
            'ثلاثة، في ثلاثة أجيال. بُني [[attraction:great-pyramid|الهرم الأكبر]] لخوفو، و[[attraction:khafre-pyramid|الهرم الثاني]] لابنه خفرع، و[[attraction:menkaure-pyramid|الثالث والأصغر]] لمنكاورع ابن خفرع.',
            'ولم يبدأوا من فراغ. فخوفو هو خليفة سنفرو، الذي بنى أول الأهرامات ملساء الجوانب في دهشور. ومقال [[article:from-saqqara-to-giza|كيف اكتمل شكل الهرم]] يتتبع القصة من الهرم المدرج إلى الجيزة.',
          ],
          figures: [
            reigns('من سنفرو إلى منكاورع: أربعة عهود متتالية', [
              ['سنفرو', 'نحو 2575–2551 ق.م', 'الهرم المنحني والهرم الأحمر، دهشور'],
              ['خوفو', 'نحو 2551–2528 ق.م', 'الهرم الأكبر، الجيزة'],
              ['خفرع', 'نحو 2520–2494 ق.م', 'الهرم الثاني، الجيزة'],
              ['منكاورع', 'نحو 2490–2472 ق.م', 'الهرم الثالث، الجيزة'],
            ]),
          ],
        },
        {
          heading: 'من نفّذ العمل فعلًا؟',
          paragraphs: [
            'فرق منظمة من العمال تُصرف لها المؤن. نقلوا الأحجار بالمراكب وعلى الزحافات، ورفعوها على منحدرات وجسور ترابية أقيمت ملاصقة للهرم. أما شكل هذه المنحدرات بالضبط فما زال محل نقاش.',
            'والحجر نفسه يحكي قصة التنظيم ذاتها. أغلبه حجر جيري قُطع قرب الموقع؛ وكسوته البيضاء الناعمة جاءت من طرة على الضفة الأخرى من النيل؛ والجرانيت جاء من أسوان، على بعد نحو 500 ميل جنوبًا.',
          ],
        },
        {
          heading: 'هل بنى العبيد الأهرامات؟',
          paragraphs: [
            'لا. نقّب عالم الآثار مارك لينر عن مدينة بجوار الهضبة كان العمال يعيشون فيها ويُطعَمون. وما وجده مستوطنة لفرق منظمة تُصرف لها المؤن، لا معسكر عبيد.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'عمل منظَّم في أربعة أرقام',
              items: [
                { value: '3', label: 'ملوك من ثلاثة أجيال في أسرة واحدة' },
                { value: 'نحو 200', label: 'رجل في فرقة المراكب التي قادها مرر' },
                { value: 'نحو 500 ميل', label: 'من محجر الجرانيت في أسوان إلى الجيزة' },
                { value: '2013', label: 'عام العثور على يوميات مرر' },
              ],
            },
          ],
        },
        {
          heading: 'كيف عرفنا؟ يوميات مرر',
          paragraphs: [
            'لأن أحد العاملين كتب ذلك. في عام 2013 عثر علماء آثار يعملون في وادي الجرف على البحر الأحمر على برديات مخبأة في كهوف. وهي أقدم برديات معروفة في العالم.',
            'ومن بينها يوميات موظف اسمه مرر، كان يقود فريقًا من نحو 200 رجل. يسجل فيها تحميل مركبه بالحجر من طرة ونقله في النيل إلى الجيزة. وتغطي اليوميات آخر سنة معروفة من حكم خوفو، حين كانت كسوة الهرم الأكبر في مراحلها الأخيرة.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'الرحلة التي دوّنها مرر',
              items: [
                { title: 'طرة', text: 'يحمّل الفريق الحجر الجيري الأبيض الناعم من المحاجر على الضفة الأخرى من النيل.' },
                { title: 'النيل', text: 'يحمل المركب الحجر في النهر.' },
                { title: 'الجيزة', text: 'يصل الحجر لكسوة الهرم الأكبر.' },
              ],
            },
          ],
        },
        {
          heading: 'أين أرى ذلك بنفسي؟',
          paragraphs: [
            'على هضبة الجيزة، حيث تقف الأهرامات الثلاثة بترتيب العهود الثلاثة، وفي المتحف المصري الكبير بجوارها. ففي متحف مراكب خوفو التابع له المراكب التي عُثر عليها مغلقًا عليها في حفرة بجوار الهرم الأكبر.',
            'ولتفاصيل البناء نفسه حجرًا بحجر، اقرأ [[article:how-pyramids-built|كيف بُنيت الأهرامات]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'من بنى الهرم الأكبر؟',
          answer: 'بُني للملك خوفو، الذي يؤرخ متحف المتروبوليتان حكمه بنحو 2551–2528 ق.م، ونفّذته فرق منظمة من العمال.',
        },
        {
          question: 'هل كان بناة الأهرامات عبيدًا؟',
          answer: 'لا. المدينة التي كُشف عنها بجوار الهضبة كانت تؤوي وتُطعم فرقًا منظمة من العمال، ولم تكن معسكر عبيد.',
        },
        {
          question: 'هل بنى الأهرامات قوم عاد؟',
          answer:
            'الأدلة الأثرية تنسبها إلى ملوك مصر خوفو وخفرع ومنكاورع وعمالهم: مدينة العمال بجوار الهضبة، ويوميات مرر التي كُتبت في عهد خوفو وتسجل نقل الحجر إلى الجيزة.',
        },
        {
          question: 'هل يوجد سجل مكتوب من زمن البناء؟',
          answer:
            'نعم. برديات وادي الجرف المكتشفة عام 2013 تضم يوميات مرر، الذي نقل الحجر الجيري إلى الجيزة في عهد خوفو.',
        },
      ],
    },
  },
};
