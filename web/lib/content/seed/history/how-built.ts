import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { DISCOVER, HARVARD, LIVE_SCIENCE, NATGEO_SCROLLS, NOVA, SMITHSONIAN } from './sources';

export const howBuilt: Article = {
  id: 'how-pyramids-built',
  kind: 'history',
  topicIds: ['pyramids-age'],
  attractionIds: ['giza-pyramids'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'how-were-the-pyramids-built',
      title: 'How were the pyramids built?',
      description:
        'What the evidence says about how the pyramids of Giza were built: the stone, the boats, the ramps and the workers, with sources.',
      answer:
        'The pyramids of Giza were built from limestone quarried nearby, with granite shipped from Aswan. Crews moved the blocks by boat and on sledges and raised them on ramps. A logbook written by one of the boat crews survives, and the workers lived in a town beside the site. They were not slaves.',
      sections: [
        {
          heading: 'Who built them, and when?',
          paragraphs: [
            'The three pyramids were built for the kings Khufu, Khafre and Menkaure, in that order, in the 26th and 25th centuries BC. Khufu was the father of Khafre, and Khafre the father of Menkaure, so the whole site is the work of three generations of one family.',
            'The first one built was also the tallest: Khufu’s pyramid was originally 481 feet high, about 147 metres.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Three kings, three generations',
              items: [
                { label: 'Khufu', period: 'c. 2551–2528 BC', note: 'The Great Pyramid' },
                { label: 'Khafre', period: 'c. 2520–2494 BC', note: 'Son of Khufu' },
                { label: 'Menkaure', period: 'c. 2490–2472 BC', note: 'Son of Khafre' },
              ],
            },
          ],
        },
        {
          heading: 'Where did the stone come from?',
          paragraphs: [
            'Most of the stone is limestone cut close to the site. The granite came from a quarry at Aswan, about 500 miles to the south. Cutting stone needed copper tools, and the copper was mined in Sinai and carried across the Red Sea to the port of Wadi al-Jarf.',
            'The fine white limestone of the outer casing came from Tura, across the Nile. We know how it travelled because one of the men who carried it wrote it down.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Where each material came from',
              columns: ['Material', 'Where it came from'],
              rows: [
                ['Limestone, most of the stone', 'Cut close to the site'],
                ['Fine white limestone for the casing', 'Tura, across the Nile'],
                ['Granite', 'A quarry at Aswan, about 500 miles to the south'],
                ['Copper for the tools', 'Mined in Sinai and carried across the Red Sea to the port of Wadi al-Jarf'],
              ],
            },
          ],
        },
        {
          heading: 'What is the diary of Merer?',
          paragraphs: [
            'In 2013 archaeologists working at Wadi al-Jarf found papyri hidden in caves cut into the limestone. They are the oldest known papyri in the world. Among them is the journal of an official called Merer, who led a crew of about 200 men.',
            'Merer records loading his boat with stone at Tura and taking it along the Nile to Giza. The journal covers the last known year of Khufu’s reign, when the casing of the Great Pyramid was being finished.',
          ],
        },
        {
          heading: 'How did the blocks get to the top?',
          paragraphs: [
            'The builders had no wheels for this work. They dragged blocks on sledges and raised them on ramps and embankments built against the pyramid. Exactly how the ramps were laid out is still debated, and no single reconstruction is accepted by everyone.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'From the quarry to the pyramid',
              items: [
                { title: 'Quarry', text: 'Limestone is cut near the site; granite is cut at Aswan.' },
                { title: 'Ship', text: 'Boat crews carry casing stone from Tura along the Nile to Giza.' },
                { title: 'Haul', text: 'Blocks are dragged from the harbour on sledges.' },
                { title: 'Raise', text: 'Ramps and embankments take the blocks up the rising pyramid.' },
                { title: 'Case', text: 'Fine white Tura limestone gives the pyramid its smooth outer face.' },
              ],
            },
          ],
        },
        {
          heading: 'Were the builders slaves?',
          paragraphs: [
            'No. The archaeologist Mark Lehner excavated a town beside the plateau where the workers lived and were fed. What he found is a settlement of organised, provisioned crews, not a slave camp.',
          ],
        },
      ],
      sources: [LIVE_SCIENCE, DISCOVER, NOVA, NATGEO_SCROLLS, SMITHSONIAN, HARVARD],
      faq: [
        {
          question: 'How many pyramids are there at Giza?',
          answer:
            'Three main pyramids, built for Khufu, Khafre and Menkaure, with smaller pyramids for queens beside them.',
        },
        {
          question: 'Is there a written record from the time the pyramids were built?',
          answer:
            'Yes. The papyri found at Wadi al-Jarf in 2013 include the journal of Merer, who carried limestone to Giza during Khufu’s reign.',
        },
      ],
    },
    ar: {
      slug: 'كيف-بنيت-الأهرامات',
      title: 'كيف بُنيت الأهرامات؟',
      description: 'ما تقوله الأدلة عن بناء أهرامات الجيزة: الحجر والمراكب والمنحدرات والعمال، مع المصادر.',
      answer:
        'بُنيت أهرامات الجيزة من حجر جيري قُطع قرب الموقع، ومن جرانيت نُقل من أسوان. نقلت الفرق الأحجار بالمراكب وعلى زحافات، ورفعتها على منحدرات. وقد وصلتنا يوميات كتبها أحد قادة المراكب، وكان العمال يعيشون في مدينة بجوار الموقع، ولم يكونوا عبيدًا.',
      sections: [
        {
          heading: 'من بناها ومتى؟',
          paragraphs: [
            'بُنيت الأهرامات الثلاثة للملوك خوفو ثم خفرع ثم منكاورع، في القرنين السادس والعشرين والخامس والعشرين قبل الميلاد. خوفو والد خفرع، وخفرع والد منكاورع، فالموقع كله عمل ثلاثة أجيال من أسرة واحدة.',
            'وأولها بناءً هو أعلاها: كان ارتفاع هرم خوفو الأصلي 481 قدمًا، أي نحو 147 مترًا.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'ثلاثة ملوك، ثلاثة أجيال',
              items: [
                { label: 'خوفو', period: 'نحو 2551–2528 ق.م', note: 'الهرم الأكبر' },
                { label: 'خفرع', period: 'نحو 2520–2494 ق.م', note: 'ابن خوفو' },
                { label: 'منكاورع', period: 'نحو 2490–2472 ق.م', note: 'ابن خفرع' },
              ],
            },
          ],
        },
        {
          heading: 'من أين جاء الحجر؟',
          paragraphs: [
            'أغلب الحجر جيري قُطع قرب الموقع. أما الجرانيت فجاء من محجر في أسوان، على بعد نحو 500 ميل جنوبًا. وكان قطع الحجر يحتاج إلى أدوات من النحاس، والنحاس استُخرج من سيناء ونُقل عبر البحر الأحمر إلى ميناء وادي الجرف.',
            'أما الحجر الجيري الأبيض الناعم للكسوة الخارجية فجاء من طرة على الضفة الأخرى للنيل. ونعرف كيف نُقل لأن أحد من حملوه دوّن ذلك.',
          ],
          figures: [
            {
              type: 'table',
              title: 'من أين جاءت كل مادة',
              columns: ['المادة', 'من أين جاءت'],
              rows: [
                ['الحجر الجيري، وهو أغلب البناء', 'قُطع قرب الموقع'],
                ['الحجر الجيري الأبيض الناعم للكسوة', 'من طرة على الضفة الأخرى للنيل'],
                ['الجرانيت', 'من محجر في أسوان، على بعد نحو 500 ميل جنوبًا'],
                ['النحاس للأدوات', 'استُخرج من سيناء ونُقل عبر البحر الأحمر إلى ميناء وادي الجرف'],
              ],
            },
          ],
        },
        {
          heading: 'ما يوميات «مرر»؟',
          paragraphs: [
            'في عام 2013 عثر علماء الآثار في وادي الجرف على برديات مخبأة في كهوف منحوتة في الحجر الجيري، وهي أقدم برديات معروفة في العالم. من بينها يوميات موظف اسمه مرر، كان يقود فرقة من نحو 200 رجل.',
            'يسجل مرر تحميل مركبه بالحجر في طرة ونقله عبر النيل إلى الجيزة. وتغطي اليوميات آخر سنة معروفة من حكم خوفو، حين كانت كسوة الهرم الأكبر تُستكمل.',
          ],
        },
        {
          heading: 'كيف وصلت الأحجار إلى القمة؟',
          paragraphs: [
            'لم يستخدم البناؤون العجلات في هذا العمل. جرّوا الأحجار على زحافات ورفعوها على منحدرات وجسور ترابية أقيمت بمحاذاة الهرم. أما شكل هذه المنحدرات بالتحديد فما زال موضع نقاش، ولا يوجد تصور واحد يتفق عليه الجميع.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'من المحجر إلى الهرم',
              items: [
                { title: 'القطع', text: 'يُقطع الحجر الجيري قرب الموقع، والجرانيت في أسوان.' },
                { title: 'النقل بالمراكب', text: 'تحمل فرق المراكب حجر الكسوة من طرة عبر النيل إلى الجيزة.' },
                { title: 'الجر', text: 'تُجر الأحجار من المرسى على زحافات.' },
                { title: 'الرفع', text: 'تصعد الأحجار على منحدرات وجسور مع ارتفاع الهرم.' },
                { title: 'الكسوة', text: 'يمنح حجر طرة الأبيض الناعم الهرم وجهه الأملس.' },
              ],
            },
          ],
        },
        {
          heading: 'هل كان البناؤون عبيدًا؟',
          paragraphs: [
            'لا. نقّب عالم الآثار مارك لينر في مدينة بجوار الهضبة كان العمال يعيشون فيها ويُطعمون. وما وجده مستوطنة لفرق منظمة تُمَد بالمؤن، لا معسكر عبيد.',
          ],
        },
      ],
      sources: [LIVE_SCIENCE, DISCOVER, NOVA, NATGEO_SCROLLS, SMITHSONIAN, HARVARD],
      faq: [
        {
          question: 'كم هرمًا في الجيزة؟',
          answer: 'ثلاثة أهرامات رئيسية بُنيت لخوفو وخفرع ومنكاورع، وبجوارها أهرامات أصغر للملكات.',
        },
        {
          question: 'هل يوجد سجل مكتوب من زمن بناء الأهرامات؟',
          answer:
            'نعم. البرديات المكتشفة في وادي الجرف عام 2013 تضم يوميات مرر، الذي نقل الحجر الجيري إلى الجيزة في عهد خوفو.',
        },
      ],
    },
  },
};
