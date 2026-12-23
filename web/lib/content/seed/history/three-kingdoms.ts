import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { AIC_CHRONOLOGY, MET_MIDDLE_KINGDOM, MET_OLD_KINGDOM, MET_TIMELINE, NATGEO_KIDS_TUT } from './sources';

const SOURCES = [MET_OLD_KINGDOM, MET_MIDDLE_KINGDOM, MET_TIMELINE, AIC_CHRONOLOGY, NATGEO_KIDS_TUT];

export const threeKingdoms: Article = {
  id: 'ancient-egypt-in-one-page',
  kind: 'history',
  topicIds: ['ancient-egypt-history'],
  attractionIds: ['egyptian-museum', 'nmec', 'giza-pyramids'],
  primaryTourId: 'museums-day',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'ancient-egypt-old-middle-new-kingdom',
      title: 'Ancient Egypt on one page: Old, Middle and New Kingdom',
      description:
        'The three great ages of ancient Egypt with their approximate dates, what each one built, and which one the pyramids and Tutankhamun belong to.',
      answer:
        'Historians divide ancient Egypt into three great ages. The Old Kingdom, about 2649–2130 BC, built the pyramids. The Middle Kingdom, about 2030–1650 BC, began when the country was reunited. The New Kingdom, about 1550–1070 BC, is the age of Tutankhamun. The dates are approximate, and scholars differ on the details.',
      sections: [
        {
          heading: 'Which age built the pyramids?',
          paragraphs: [
            'The Old Kingdom. It opens with King Djoser, whose complex at Saqqara holds Egypt’s first pyramid, the Step Pyramid. Snefru, who reigned about 2575–2551 BC, turned the stepped form into a true, smooth-sided pyramid, and his son Khufu, about 2551–2528 BC, built the Great Pyramid at Giza.',
            'Two of our articles follow this in detail: [[article:from-saqqara-to-giza|how the pyramid got its shape]] and [[article:three-pyramids-compared|the three pyramids of Giza compared]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'The pyramids and Tutankhamun are more than a thousand years apart',
              items: [
                { label: 'Old Kingdom', period: 'about 2649–2130 BC', note: 'The age of the pyramids' },
                { label: 'Reign of Khufu, builder of the Great Pyramid', period: 'about 2551–2528 BC' },
                { label: 'Middle Kingdom', period: 'about 2030–1650 BC', note: 'Egypt reunited' },
                { label: 'New Kingdom', period: 'about 1550–1070 BC' },
                { label: 'Reign of Tutankhamun', period: 'about 1333–1323 BC' },
              ],
            },
          ],
        },
        {
          heading: 'What happened in the Middle Kingdom?',
          paragraphs: [
            'The country came back together. The Middle Kingdom began when the Theban king Mentuhotep II reunited Upper and Lower Egypt, with his capital at Thebes. Under the next dynasty the capital moved north again, to a place called Itj-tawy.',
            'Kings still built pyramids and temples, but none as massive as those of the Old Kingdom before them or the New Kingdom after.',
          ],
        },
        {
          heading: 'Where does Tutankhamun fit?',
          paragraphs: [
            'In the New Kingdom, the last of the three ages. He reigned from about 1333 to 1323 BC, more than a thousand years after the Great Pyramid was built. His story is in [[article:tutankhamun-tomb-and-treasure|Tutankhamun: the tomb, the discovery and the treasure today]].',
          ],
          figures: [
            {
              type: 'table',
              title: 'The three kingdoms at a glance',
              columns: ['Age', 'Dates (about)', 'Known for', 'A king to remember'],
              rows: [
                ['Old Kingdom', '2649–2130 BC', 'The pyramids', 'Khufu, builder of the Great Pyramid'],
                [
                  'Middle Kingdom',
                  '2030–1650 BC',
                  'Egypt reunited, with its capital first at Thebes',
                  'Mentuhotep II, who reunited the country',
                ],
                ['New Kingdom', '1550–1070 BC', 'The age of Tutankhamun', 'Tutankhamun'],
              ],
            },
          ],
        },
        {
          heading: 'Why does every book give slightly different dates?',
          paragraphs: [
            'Because the dates are reconstructed, not recorded. Egyptologists build the chronology from dated monuments, lists of kings and archaeological evidence. Most of it is firmly established, but scholars disagree on some details.',
            'One example: the Metropolitan Museum of Art starts the Middle Kingdom at about 2030 BC, while the chronology used by the Art Institute of Chicago starts it at about 2055 BC. That is why we write “about” before every date here.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'How long each age lasted, by the dates on this page',
              unit: 'years (about)',
              items: [
                { label: 'Old Kingdom', value: 520 },
                { label: 'Middle Kingdom', value: 380 },
                { label: 'New Kingdom', value: 480 },
              ],
            },
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Were the pyramids built in Tutankhamun’s time?',
          answer:
            'No. The Great Pyramid belongs to the Old Kingdom and Tutankhamun to the New Kingdom. More than a thousand years separate them.',
        },
        {
          question: 'What are the three kingdoms of ancient Egypt?',
          answer:
            'The Old Kingdom (about 2649–2130 BC), the Middle Kingdom (about 2030–1650 BC) and the New Kingdom (about 1550–1070 BC).',
        },
      ],
    },
    ar: {
      slug: 'عصور-مصر-القديمة-الدولة-القديمة-والوسطى-والحديثة',
      title: 'عصور مصر القديمة: الدولة القديمة والوسطى والحديثة',
      description:
        'العصور الثلاثة الكبرى في مصر القديمة بتواريخها التقريبية، وما بناه كل عصر، وإلى أيها تنتمي الأهرامات وتوت عنخ آمون.',
      answer:
        'يقسم المؤرخون مصر القديمة إلى ثلاثة عصور كبرى. الدولة القديمة، نحو 2649–2130 ق.م، بنت الأهرامات. والدولة الوسطى، نحو 2030–1650 ق.م، بدأت بإعادة توحيد البلاد. والدولة الحديثة، نحو 1550–1070 ق.م، هي عصر توت عنخ آمون. التواريخ تقريبية، والعلماء يختلفون في تفاصيلها.',
      sections: [
        {
          heading: 'أي عصر بنى الأهرامات؟',
          paragraphs: [
            'الدولة القديمة. تبدأ بالملك زوسر، الذي يضم مجمعه في سقارة أول هرم في مصر، الهرم المدرج. ثم حوّل سنفرو، الذي حكم نحو 2575–2551 ق.م، الشكل المدرج إلى هرم كامل أملس الجوانب، وبنى ابنه خوفو، نحو 2551–2528 ق.م، الهرم الأكبر في الجيزة.',
            'ومقالان عندنا يتتبعان ذلك بالتفصيل: [[article:from-saqqara-to-giza|كيف اكتمل شكل الهرم]] و[[article:three-pyramids-compared|الفرق بين أهرامات الجيزة الثلاثة]].',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'بين الأهرامات وتوت عنخ آمون أكثر من ألف سنة',
              items: [
                { label: 'الدولة القديمة', period: 'نحو 2649–2130 ق.م', note: 'عصر الأهرامات' },
                { label: 'حكم خوفو، باني الهرم الأكبر', period: 'نحو 2551–2528 ق.م' },
                { label: 'الدولة الوسطى', period: 'نحو 2030–1650 ق.م', note: 'إعادة توحيد مصر' },
                { label: 'الدولة الحديثة', period: 'نحو 1550–1070 ق.م' },
                { label: 'حكم توت عنخ آمون', period: 'نحو 1333–1323 ق.م' },
              ],
            },
          ],
        },
        {
          heading: 'ماذا حدث في الدولة الوسطى؟',
          paragraphs: [
            'عادت البلاد موحدة. بدأت الدولة الوسطى حين أعاد الملك الطيبي منتوحتب الثاني توحيد الصعيد والوجه البحري، وجعل عاصمته طيبة. وفي عهد الأسرة التالية عادت العاصمة شمالًا إلى موضع اسمه إثت تاوي.',
            'ظل الملوك يبنون الأهرامات والمعابد، لكن لا شيء منها بضخامة ما بنته الدولة القديمة قبلهم أو الدولة الحديثة بعدهم.',
          ],
        },
        {
          heading: 'أين موقع توت عنخ آمون؟',
          paragraphs: [
            'في الدولة الحديثة، آخر العصور الثلاثة. حكم من نحو 1333 إلى 1323 ق.م، أي بعد بناء الهرم الأكبر بأكثر من ألف سنة. وحكايته في مقال [[article:tutankhamun-tomb-and-treasure|توت عنخ آمون: المقبرة والاكتشاف وأين الكنز اليوم]].',
          ],
          figures: [
            {
              type: 'table',
              title: 'الدول الثلاث في نظرة واحدة',
              columns: ['العصر', 'التاريخ (نحو)', 'تُعرف بـ', 'ملك تتذكره'],
              rows: [
                ['الدولة القديمة', '2649–2130 ق.م', 'الأهرامات', 'خوفو، باني الهرم الأكبر'],
                [
                  'الدولة الوسطى',
                  '2030–1650 ق.م',
                  'إعادة توحيد مصر، وعاصمتها أولًا طيبة',
                  'منتوحتب الثاني، الذي أعاد توحيد البلاد',
                ],
                ['الدولة الحديثة', '1550–1070 ق.م', 'عصر توت عنخ آمون', 'توت عنخ آمون'],
              ],
            },
          ],
        },
        {
          heading: 'لماذا تختلف التواريخ قليلًا من كتاب إلى آخر؟',
          paragraphs: [
            'لأن التواريخ مُستنتَجة وليست مدوَّنة. يبني علماء المصريات التسلسل الزمني من الآثار المؤرخة وقوائم الملوك والأدلة الأثرية. أغلبه ثابت، لكن العلماء يختلفون في بعض التفاصيل.',
            'مثال: متحف المتروبوليتان يبدأ الدولة الوسطى نحو 2030 ق.م، بينما التسلسل الذي يعتمده معهد شيكاغو للفنون يبدؤها نحو 2055 ق.م. ولهذا نكتب «نحو» قبل كل تاريخ هنا.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'كم دام كل عصر، بحسب التواريخ في هذه الصفحة',
              unit: 'سنة تقريبًا',
              items: [
                { label: 'الدولة القديمة', value: 520 },
                { label: 'الدولة الوسطى', value: 380 },
                { label: 'الدولة الحديثة', value: 480 },
              ],
            },
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'هل بُنيت الأهرامات في زمن توت عنخ آمون؟',
          answer: 'لا. الهرم الأكبر من الدولة القديمة وتوت عنخ آمون من الدولة الحديثة، وبينهما أكثر من ألف سنة.',
        },
        {
          question: 'ما هي الدول الثلاث في مصر القديمة؟',
          answer:
            'الدولة القديمة (نحو 2649–2130 ق.م)، والدولة الوسطى (نحو 2030–1650 ق.م)، والدولة الحديثة (نحو 1550–1070 ق.م).',
        },
      ],
    },
  },
};
