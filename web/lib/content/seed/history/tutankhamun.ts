import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { LP_GEM, NATGEO_KIDS_TUT, NATGEO_TUT, PAST_GEM, PAST_KV62 } from './sources';

export const tutankhamun: Article = {
  id: 'tutankhamun-tomb-and-treasure',
  kind: 'history',
  topicIds: ['ancient-egypt-history'],
  attractionIds: ['gem'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'tutankhamun-tomb-and-treasure',
      title: 'Tutankhamun: the tomb, the discovery and the treasure today',
      description: 'Who Tutankhamun was, how his tomb was found in 1922, and where to see what was inside it today.',
      answer:
        'Tutankhamun ruled Egypt from about 1333 to 1323 BC, becoming king at the age of nine. His tomb in the Valley of the Kings was found in November 1922 by Howard Carter’s team. The tomb is near Luxor, but the objects from it are in Cairo: the Grand Egyptian Museum shows them together.',
      sections: [
        {
          heading: 'Who was Tutankhamun?',
          paragraphs: [
            'A king who came to the throne as a child. He ruled from about 1333 to 1323 BC and became king when he was nine years old. He is famous today less for what he did than for what was buried with him.',
          ],
        },
        {
          heading: 'How was the tomb found?',
          paragraphs: [
            'Howard Carter had searched the Valley of the Kings for years, paid for by Lord Carnarvon, whose money and patience were nearly spent. On 4 November 1922 a young Egyptian boy working for Carter uncovered the first step of a staircase cut into the rock.',
            'On 26 November Carter held up a candle to look inside, and the light fell on gold. The team that made the discovery included many Egyptian workers.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'More than three thousand years passed between the burial and the first step',
              items: [
                { label: 'Reign of Tutankhamun', period: 'c. 1333–1323 BC' },
                { label: 'The first step is uncovered', period: '4 November 1922' },
                { label: 'Carter looks inside', period: '26 November 1922' },
                { label: 'The Tutankhamun Galleries open in Giza', period: 'November 2025' },
              ],
            },
          ],
        },
        {
          heading: 'Why did clearing it take so long?',
          paragraphs: [
            'Because of what was in it and the state it was in. Many of the objects were very fragile, and it took Carter many years to clear the tomb. Its last room, the annex, alone held more than 2,000 items.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'Three numbers from the story of the tomb',
              items: [
                { value: '9', label: 'His age when he became king' },
                {
                  value: '22 days',
                  label: 'From the first step uncovered to Carter’s first look inside, in November 1922',
                },
                { value: '2,000+', label: 'Items in the last room alone, the annex' },
              ],
            },
          ],
        },
        {
          heading: 'Where is the treasure now?',
          paragraphs: [
            'In the [[article:gem-what-to-see|Grand Egyptian Museum]], beside the pyramids of Giza. Its Tutankhamun Galleries show the objects found in the tomb together, more than 5,000 of them, and they opened with the museum’s full opening in November 2025.',
            'The best-known piece is the gold funerary mask. It is smaller than most people expect: 54 centimetres high.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'The mask is 54 centimetres high; the galleries hold more than 5,000 objects',
              items: [
                { value: '54 cm', label: 'Height of the gold mask' },
                { value: '5,000+', label: 'Objects in the Tutankhamun Galleries' },
              ],
            },
          ],
        },
      ],
      sources: [PAST_KV62, NATGEO_TUT, NATGEO_KIDS_TUT, PAST_GEM, LP_GEM],
      faq: [
        {
          question: 'Is Tutankhamun’s tomb in Cairo?',
          answer:
            'No. The tomb is in the Valley of the Kings, near Luxor. The objects found in it are shown in the Grand Egyptian Museum in Giza.',
        },
        {
          question: 'Who found the tomb?',
          answer:
            'A team led by Howard Carter, in November 1922. The first step was uncovered by a young Egyptian boy working for him.',
        },
      ],
    },
    ar: {
      slug: 'توت-عنخ-آمون-المقبرة-والكنز',
      title: 'توت عنخ آمون: المقبرة والاكتشاف وأين الكنز اليوم',
      description: 'من هو توت عنخ آمون، وكيف عُثر على مقبرته عام 1922، وأين ترى اليوم ما كان بداخلها.',
      answer:
        'حكم توت عنخ آمون مصر من نحو 1333 إلى 1323 ق.م، وتولى العرش وهو في التاسعة. عُثر على مقبرته في وادي الملوك في نوفمبر 1922 على يد فريق هوارد كارتر. المقبرة قرب الأقصر، أما ما وُجد فيها ففي القاهرة: يعرضه المتحف المصري الكبير مجتمعًا.',
      sections: [
        {
          heading: 'من هو توت عنخ آمون؟',
          paragraphs: [
            'ملك تولى العرش طفلًا. حكم من نحو 1333 إلى 1323 ق.م، وصار ملكًا وهو في التاسعة من عمره. وشهرته اليوم ليست بما فعله بقدر ما هي بما دُفن معه.',
          ],
        },
        {
          heading: 'كيف عُثر على المقبرة؟',
          paragraphs: [
            'بحث هوارد كارتر في وادي الملوك سنوات بتمويل من اللورد كارنارفون، حتى كاد ماله وصبره ينفدان. وفي 4 نوفمبر 1922 كشف صبي مصري يعمل مع كارتر أول درجة من سلم منحوت في الصخر.',
            'وفي 26 نوفمبر رفع كارتر شمعة لينظر إلى الداخل، فسقط الضوء على الذهب. وكان في الفريق الذي حقق الاكتشاف عمال مصريون كثيرون.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'أكثر من ثلاثة آلاف سنة بين الدفن وأول درجة',
              items: [
                { label: 'حكم توت عنخ آمون', period: 'نحو 1333–1323 ق.م' },
                { label: 'كشف أول درجة', period: '4 نوفمبر 1922' },
                { label: 'كارتر ينظر إلى الداخل', period: '26 نوفمبر 1922' },
                { label: 'افتتاح قاعات توت عنخ آمون في الجيزة', period: 'نوفمبر 2025' },
              ],
            },
          ],
        },
        {
          heading: 'لماذا استغرق إخلاؤها وقتًا طويلًا؟',
          paragraphs: [
            'بسبب ما كان فيها وحالته. كان كثير من القطع هشًّا جدًا، واحتاج كارتر سنوات طويلة لإخلاء المقبرة. وغرفتها الأخيرة وحدها، الملحق، كان فيها أكثر من 2000 قطعة.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'ثلاثة أرقام من حكاية المقبرة',
              items: [
                { value: '9', label: 'عمره حين صار ملكًا' },
                { value: '22 يومًا', label: 'بين كشف أول درجة ونظرة كارتر الأولى إلى الداخل، في نوفمبر 1922' },
                { value: '+2000', label: 'قطعة في الغرفة الأخيرة وحدها، الملحق' },
              ],
            },
          ],
        },
        {
          heading: 'أين الكنز اليوم؟',
          paragraphs: [
            'في [[article:gem-what-to-see|المتحف المصري الكبير]] بجوار أهرامات الجيزة. تعرض قاعات توت عنخ آمون فيه القطع التي وُجدت في المقبرة مجتمعة، وهي أكثر من 5000 قطعة، وقد فُتحت مع الافتتاح الكامل للمتحف في نوفمبر 2025.',
            'وأشهرها القناع الجنائزي الذهبي. وهو أصغر مما يتوقعه أغلب الناس: ارتفاعه 54 سنتيمترًا.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'ارتفاع القناع 54 سنتيمترًا، وفي القاعات أكثر من 5000 قطعة',
              items: [
                { value: '54 سم', label: 'ارتفاع القناع الذهبي' },
                { value: '+5000', label: 'قطعة في قاعات توت عنخ آمون' },
              ],
            },
          ],
        },
      ],
      sources: [PAST_KV62, NATGEO_TUT, NATGEO_KIDS_TUT, PAST_GEM, LP_GEM],
      faq: [
        {
          question: 'هل مقبرة توت عنخ آمون في القاهرة؟',
          answer:
            'لا. المقبرة في وادي الملوك قرب الأقصر. أما القطع التي وُجدت فيها فتُعرض في المتحف المصري الكبير بالجيزة.',
        },
        {
          question: 'من عثر على المقبرة؟',
          answer: 'فريق يقوده هوارد كارتر، في نوفمبر 1922. وكشف أول درجة صبي مصري كان يعمل معه.',
        },
      ],
    },
  },
};
