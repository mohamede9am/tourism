import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { CALVERT, DISCOVER, LIVE_SCIENCE, NATGEO_GIZA } from './sources';

export const threePyramids: Article = {
  id: 'three-pyramids-compared',
  kind: 'history',
  topicIds: ['pyramids-age'],
  attractionIds: ['giza-pyramids'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'difference-between-the-three-pyramids-of-giza',
      title: 'What is the difference between the three pyramids of Giza?',
      description:
        'Khufu, Khafre and Menkaure compared: height, footprint, who built each one and how to tell them apart when you are standing there.',
      answer:
        'Khufu’s pyramid is the oldest and the largest, originally 481 feet high. Khafre’s is slightly smaller at 471 feet but stands on higher ground, so it looks taller, and it still has casing stones at its top. Menkaure’s is far smaller, at 218 feet. They were built by a father, his son and his grandson.',
      sections: [
        {
          heading: 'How tall is each pyramid?',
          paragraphs: [
            'Khufu’s and Khafre’s pyramids are close in height: ten feet apart when they were built. Menkaure’s is less than half the height of either.',
          ],
          figures: [
            {
              type: 'silhouettes',
              title: 'Khufu and Khafre are ten feet apart; Menkaure is less than half their height',
              unit: 'ft',
              items: [
                { label: 'Khufu', value: 481 },
                { label: 'Khafre', value: 471 },
                { label: 'Menkaure', value: 218 },
              ],
            },
          ],
        },
        {
          heading: 'Which one is really the biggest?',
          paragraphs: [
            'Khufu’s, even though Khafre’s often looks bigger in photographs. Khafre built on higher ground, which lifts his pyramid above his father’s on the skyline.',
            'The footprint shows the real difference. Khufu’s pyramid covers 13.1 acres, Khafre’s 11.5 and Menkaure’s only 2.9.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'Menkaure’s pyramid covers less than a quarter of the ground Khufu’s does',
              unit: 'acres',
              items: [
                { label: 'Khufu', value: 13.1 },
                { label: 'Khafre', value: 11.5 },
                { label: 'Menkaure', value: 2.9 },
              ],
            },
          ],
        },
        {
          heading: 'How do I tell them apart on the plateau?',
          paragraphs: [
            'Look at the top. Khafre’s pyramid still carries a cap of its smooth outer casing near the summit; the other two do not. The largest pyramid without that cap is Khufu’s, and the small one is Menkaure’s.',
            'Khufu’s pyramid is also the most precisely built: the greatest difference in length between its four sides is 4.4 centimetres.',
          ],
          figures: [
            {
              type: 'table',
              title: 'The three pyramids side by side',
              columns: ['Pyramid', 'Reign (about)', 'Height', 'Ground covered', 'How to spot it'],
              rows: [
                ['Khufu', '2551–2528 BC', '481 ft', '13.1 acres', 'The largest, with no casing left at the top'],
                [
                  'Khafre',
                  '2520–2494 BC',
                  '471 ft',
                  '11.5 acres',
                  'Smooth casing still near the summit, on higher ground',
                ],
                ['Menkaure', '2490–2472 BC', '218 ft', '2.9 acres', 'The small one'],
              ],
            },
          ],
        },
        {
          heading: 'Who were the three kings?',
          paragraphs: [
            'One family. Khufu was the father of Khafre, and Khafre was the father of Menkaure. The Metropolitan Museum of Art dates their reigns to about 2551–2528 BC, 2520–2494 BC and 2490–2472 BC.',
            'For the building itself, read [[article:how-pyramids-built|how the pyramids were built]]; for what came before Giza, [[article:from-saqqara-to-giza|how the pyramid got its shape]].',
          ],
        },
      ],
      sources: [DISCOVER, NATGEO_GIZA, CALVERT, LIVE_SCIENCE],
      faq: [
        {
          question: 'Which pyramid is the Great Pyramid?',
          answer: 'Khufu’s. It is the oldest and the largest of the three.',
        },
        {
          question: 'Why does the middle pyramid look taller?',
          answer:
            'Khafre’s pyramid stands on higher ground than Khufu’s, so it rises higher on the skyline although it is slightly smaller.',
        },
      ],
    },
    ar: {
      slug: 'الفرق-بين-أهرامات-الجيزة-الثلاثة',
      title: 'ما الفرق بين أهرامات الجيزة الثلاثة؟',
      description:
        'مقارنة بين أهرامات خوفو وخفرع ومنكاورع: الارتفاع والمساحة ومن بنى كل هرم، وكيف تميّز بينها وأنت أمامها.',
      answer:
        'هرم خوفو أقدمها وأكبرها، وكان ارتفاعه الأصلي 481 قدمًا. هرم خفرع أصغر قليلًا بارتفاع 471 قدمًا، لكنه مبني على أرض أعلى فيبدو أطول، وما زالت في قمته أحجار من كسوته. وهرم منكاورع أصغر بكثير بارتفاع 218 قدمًا. بناها أب وابنه وحفيده.',
      sections: [
        {
          heading: 'كم ارتفاع كل هرم؟',
          paragraphs: [
            'هرما خوفو وخفرع متقاربان في الارتفاع: كان الفرق بينهما عند البناء عشر أقدام. أما هرم منكاورع فأقل من نصف ارتفاع أي منهما.',
          ],
          figures: [
            {
              type: 'silhouettes',
              title: 'الفرق بين خوفو وخفرع عشر أقدام، ومنكاورع أقل من نصف ارتفاعهما',
              unit: 'قدم',
              items: [
                { label: 'خوفو', value: 481 },
                { label: 'خفرع', value: 471 },
                { label: 'منكاورع', value: 218 },
              ],
            },
          ],
        },
        {
          heading: 'أيها الأكبر فعلًا؟',
          paragraphs: [
            'هرم خوفو، مع أن هرم خفرع يبدو أكبر في كثير من الصور. بنى خفرع هرمه على أرض أعلى، فارتفع في الأفق فوق هرم أبيه.',
            'والمساحة تُظهر الفرق الحقيقي: يغطي هرم خوفو 13.1 أكر، وهرم خفرع 11.5، وهرم منكاورع 2.9 فقط.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'يغطي هرم منكاورع أقل من ربع المساحة التي يغطيها هرم خوفو',
              unit: 'أكر',
              items: [
                { label: 'خوفو', value: 13.1 },
                { label: 'خفرع', value: 11.5 },
                { label: 'منكاورع', value: 2.9 },
              ],
            },
          ],
        },
        {
          heading: 'كيف أميّز بينها في الهضبة؟',
          paragraphs: [
            'انظر إلى القمة. ما زال هرم خفرع يحتفظ بجزء من كسوته الملساء قرب قمته، وليس للهرمين الآخرين مثله. الهرم الأكبر الذي لا يحمل هذه الكسوة هو هرم خوفو، والصغير هو هرم منكاورع.',
            'وهرم خوفو أدقها بناءً: أكبر فرق في الطول بين أضلاعه الأربعة 4.4 سنتيمتر.',
          ],
          figures: [
            {
              type: 'table',
              title: 'الأهرامات الثلاثة جنبًا إلى جنب',
              columns: ['الهرم', 'الحكم (نحو)', 'الارتفاع', 'المساحة', 'كيف تعرفه'],
              rows: [
                ['خوفو', '2551–2528 ق.م', '481 قدمًا', '13.1 أكر', 'الأكبر، ولا كسوة عند قمته'],
                ['خفرع', '2520–2494 ق.م', '471 قدمًا', '11.5 أكر', 'كسوة ملساء باقية قرب القمة، وأرضه أعلى'],
                ['منكاورع', '2490–2472 ق.م', '218 قدمًا', '2.9 أكر', 'الهرم الصغير'],
              ],
            },
          ],
        },
        {
          heading: 'من هم الملوك الثلاثة؟',
          paragraphs: [
            'أسرة واحدة. خوفو والد خفرع، وخفرع والد منكاورع. ويؤرخ متحف المتروبوليتان حكمهم بنحو 2551–2528 ق.م، و2520–2494 ق.م، و2490–2472 ق.م.',
            'عن البناء نفسه اقرأ [[article:how-pyramids-built|كيف بُنيت الأهرامات]]، وعما سبق الجيزة اقرأ [[article:from-saqqara-to-giza|كيف اكتمل شكل الهرم]].',
          ],
        },
      ],
      sources: [DISCOVER, NATGEO_GIZA, CALVERT, LIVE_SCIENCE],
      faq: [
        { question: 'أي الأهرامات هو الهرم الأكبر؟', answer: 'هرم خوفو، وهو أقدم الثلاثة وأكبرها.' },
        {
          question: 'لماذا يبدو الهرم الأوسط أطول؟',
          answer: 'هرم خفرع مبني على أرض أعلى من هرم خوفو، فيرتفع أكثر في الأفق مع أنه أصغر قليلًا.',
        },
      ],
    },
  },
};
