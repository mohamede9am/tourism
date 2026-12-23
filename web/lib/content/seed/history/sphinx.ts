import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { EBSCO_SPHINX, LS_GIZA, MEMPHIS_EDU, NATGEO_SPHINX } from './sources';

export const sphinx: Article = {
  id: 'great-sphinx-story',
  kind: 'history',
  topicIds: ['pyramids-age'],
  attractionIds: ['sphinx', 'giza-pyramids'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'great-sphinx-of-giza-history',
      title: 'The Great Sphinx: how old it is and what it is',
      description:
        'How big the Sphinx is, who it was carved for, what the stone slab between its paws says, and what to look for when you stand in front of it.',
      answer:
        'The Great Sphinx is a lion with a king’s head, carved from the limestone of the Giza plateau. It is 73.5 metres long and 20 metres high. Most archaeologists believe it was made for King Khafre, whose pyramid stands behind it, which makes it about 4,500 years old.',
      sections: [
        {
          heading: 'How big is the Sphinx?',
          paragraphs: ['It is 73.5 metres long and 20 metres high, from the base to the top of the head.'],
          figures: [
            {
              type: 'stats',
              title: 'The Sphinx is more than three times as long as it is high',
              items: [
                { value: '73.5 m', label: 'Length' },
                { value: '20 m', label: 'Height' },
              ],
            },
          ],
        },
        {
          heading: 'What is it made of?',
          paragraphs: [
            'It was not built: it was carved. Much of the Sphinx was cut directly out of the limestone bedrock of Giza, and then completed with limestone blocks. Archaeologists think the rock was exposed while workers were quarrying stone for the temples nearby.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'How the Sphinx came to be, step by step',
              items: [
                {
                  title: 'The rock is exposed',
                  text: 'Archaeologists think it was uncovered while workers quarried stone for the temples nearby.',
                },
                {
                  title: 'It is carved',
                  text: 'Much of the Sphinx is cut directly out of the limestone bedrock: a lion with a king’s head.',
                },
                { title: 'It is completed', text: 'The figure is finished with limestone blocks.' },
                {
                  title: 'Sand covers it',
                  text: 'More than a thousand years later it is largely buried, and Thutmose IV sets up the Dream Stela between its paws.',
                },
              ],
            },
          ],
        },
        {
          heading: 'Who is it?',
          paragraphs: [
            'Most archaeologists believe the Sphinx was made for Khafre, because it belongs to the same burial complex as his pyramid. The Metropolitan Museum of Art dates his reign to about 2520–2494 BC.',
            'Later Egyptians gave it another name. Their texts call it Hor-em-akhet, “Horus of the Horizon”.',
          ],
        },
        {
          heading: 'What is the stone slab between its paws?',
          paragraphs: [
            'It is the Dream Stela, a granite slab set up by King Thutmose IV, who reigned from about 1400 to 1390 BC. By then the Sphinx was more than a thousand years old and largely buried in sand.',
            'The stela tells of a dream the king had as a young man, in which the Sphinx promised him the throne. In return, he would clear away the sand.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'More than a thousand years separate the Sphinx from the stela between its paws',
              items: [
                { label: 'Reign of Khafre', period: 'c. 2520–2494 BC', note: 'The Sphinx is carved' },
                { label: 'Reign of Thutmose IV', period: 'c. 1400–1390 BC', note: 'The Dream Stela is set up' },
              ],
            },
          ],
        },
      ],
      sources: [MEMPHIS_EDU, NATGEO_SPHINX, EBSCO_SPHINX, LS_GIZA],
      faq: [
        {
          question: 'Was the Sphinx built from blocks?',
          answer:
            'No. Most of it was carved from the bedrock of the Giza plateau and then completed with limestone blocks.',
        },
        {
          question: 'What did the ancient Egyptians call the Sphinx?',
          answer: 'Later Egyptian texts call it Hor-em-akhet, which means “Horus of the Horizon”.',
        },
      ],
    },
    ar: {
      slug: 'تاريخ-أبو-الهول',
      title: 'أبو الهول: كم عمره وما حكايته',
      description:
        'كم يبلغ حجم أبو الهول، ولمن نُحت، وماذا تقول اللوحة الحجرية بين قدميه، وما الذي تبحث عنه وأنت أمامه.',
      answer:
        'أبو الهول أسد برأس ملك، نُحت من الحجر الجيري لهضبة الجيزة. طوله 73.5 مترًا وارتفاعه 20 مترًا. ويرى أغلب علماء الآثار أنه صُنع للملك خفرع، صاحب الهرم الذي خلفه، فيكون عمره نحو 4500 سنة.',
      sections: [
        {
          heading: 'كم حجم أبو الهول؟',
          paragraphs: ['طوله 73.5 مترًا، وارتفاعه 20 مترًا من القاعدة إلى أعلى الرأس.'],
          figures: [
            {
              type: 'stats',
              title: 'طول أبو الهول أكثر من ثلاثة أمثال ارتفاعه',
              items: [
                { value: '73.5 م', label: 'الطول' },
                { value: '20 م', label: 'الارتفاع' },
              ],
            },
          ],
        },
        {
          heading: 'مم صُنع؟',
          paragraphs: [
            'لم يُبنَ، بل نُحت. قُطع جزء كبير من أبو الهول مباشرة من صخر الجيزة الجيري، ثم استُكمل بكتل من الحجر الجيري. ويرى علماء الآثار أن الصخرة انكشفت حين كان العمال يقطعون الحجر للمعابد المجاورة.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'كيف صار أبو الهول ما هو عليه، خطوة بخطوة',
              items: [
                {
                  title: 'انكشاف الصخرة',
                  text: 'يرى علماء الآثار أنها انكشفت حين كان العمال يقطعون الحجر للمعابد المجاورة.',
                },
                { title: 'النحت', text: 'قُطع جزء كبير منه مباشرة من صخر الجيزة الجيري: أسد برأس ملك.' },
                { title: 'الاستكمال', text: 'استُكمل التمثال بكتل من الحجر الجيري.' },
                {
                  title: 'الرمال تغطيه',
                  text: 'بعد أكثر من ألف سنة كان أغلبه مدفونًا، وأقام تحتمس الرابع لوحة الحلم بين قدميه.',
                },
              ],
            },
          ],
        },
        {
          heading: 'من يمثل؟',
          paragraphs: [
            'يرى أغلب علماء الآثار أن أبو الهول صُنع لخفرع، لأنه جزء من المجموعة الجنائزية التي تضم هرمه. ويؤرخ متحف المتروبوليتان حكمه بنحو 2520–2494 ق.م.',
            'وأعطاه المصريون في العصور اللاحقة اسمًا آخر: تسميه نصوصهم «حور إم آخت»، أي «حورس في الأفق».',
          ],
        },
        {
          heading: 'ما اللوحة الحجرية بين قدميه؟',
          paragraphs: [
            'هي لوحة الحلم، لوح من الجرانيت أقامه الملك تحتمس الرابع، الذي حكم من نحو 1400 إلى 1390 ق.م. وكان عمر أبو الهول حينها أكثر من ألف سنة، وأغلبه مدفون في الرمال.',
            'تروي اللوحة حلمًا رآه الملك في شبابه، وعده فيه أبو الهول بالعرش، على أن يزيل عنه الرمال.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'أكثر من ألف سنة تفصل بين أبو الهول واللوحة التي بين قدميه',
              items: [
                { label: 'عهد خفرع', period: 'نحو 2520–2494 ق.م', note: 'نحت أبو الهول' },
                { label: 'عهد تحتمس الرابع', period: 'نحو 1400–1390 ق.م', note: 'إقامة لوحة الحلم' },
              ],
            },
          ],
        },
      ],
      sources: [MEMPHIS_EDU, NATGEO_SPHINX, EBSCO_SPHINX, LS_GIZA],
      faq: [
        {
          question: 'هل بُني أبو الهول من أحجار؟',
          answer: 'لا. نُحت أغلبه من صخر هضبة الجيزة، ثم استُكمل بكتل من الحجر الجيري.',
        },
        {
          question: 'ماذا كان المصريون القدماء يسمون أبو الهول؟',
          answer: 'تسميه النصوص المصرية اللاحقة «حور إم آخت»، ومعناها «حورس في الأفق».',
        },
      ],
    },
  },
};
