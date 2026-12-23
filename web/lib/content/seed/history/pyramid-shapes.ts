import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { LS_AGE, LS_GIZA, LS_STEP, NATGEO_EDU, WHE_DJOSER } from './sources';
import { MAP_NOTE, mapOfPlaces } from '../place-map';

export const pyramidShapes: Article = {
  id: 'from-saqqara-to-giza',
  kind: 'history',
  topicIds: ['pyramids-age'],
  attractionIds: ['saqqara', 'dahshur', 'giza-pyramids'],
  primaryTourId: 'pyramid-fields',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'from-step-pyramid-to-great-pyramid',
      title: 'From Saqqara to Giza: how the pyramid got its shape',
      description:
        'The pyramid was not invented in one go. Follow it from the Step Pyramid at Saqqara to the Bent and Red pyramids at Dahshur and on to Giza.',
      answer:
        'The first Egyptian pyramid was the Step Pyramid of Djoser at Saqqara, built about 4,700 years ago in six layers. Smooth-sided pyramids came later, under King Sneferu at Dahshur: first the Bent Pyramid, then the Red Pyramid. His successor Khufu built the Great Pyramid at Giza.',
      sections: [
        {
          heading: 'What was the first pyramid?',
          paragraphs: [
            'The Step Pyramid of Djoser at Saqqara, built about 4,700 years ago. It rises in six layers above ground, with a network of tunnels beneath it. Ancient inscriptions name the man who directed the work: Imhotep.',
            'Before it, important people were buried under flat, rectangular tombs called mastabas. The Step Pyramid can be read as mastabas set one on top of another, each smaller than the one below.',
          ],
        },
        {
          heading: 'When did the sides become smooth?',
          paragraphs: [
            'Under Sneferu, who reigned from about 2575 to 2551 BC. He built the first true pyramids, with flat sides, at Dahshur.',
            'The first is the Bent Pyramid, named for the way its slope changes partway up. The second is the Red Pyramid, named for the colour of its stone, and believed to be the first that was designed as a true pyramid from the start.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Five stages from a flat tomb to the Great Pyramid',
              items: [
                { title: 'Mastaba', text: 'A flat, rectangular tomb.' },
                { title: 'Step Pyramid, Saqqara', text: 'Six layers, built for Djoser. The first pyramid.' },
                { title: 'Bent Pyramid, Dahshur', text: 'Smooth sides, with a slope that changes partway up.' },
                { title: 'Red Pyramid, Dahshur', text: 'Planned as a true pyramid from the start.' },
                { title: 'Great Pyramid, Giza', text: 'Built for Khufu, Sneferu’s successor.' },
              ],
            },
          ],
        },
        {
          heading: 'How quickly did it happen?',
          paragraphs: [
            'Quickly. Sneferu’s reign ended in about 2551 BC, and Khufu’s began in the same year. The Bent Pyramid, the Red Pyramid and the Great Pyramid belong to two reigns that follow one another.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Two reigns took the pyramid from Dahshur to Giza',
              items: [
                { label: 'Step Pyramid of Djoser', period: 'about 4,700 years ago', note: 'Saqqara' },
                { label: 'Sneferu', period: 'c. 2575–2551 BC', note: 'Bent and Red pyramids, Dahshur' },
                { label: 'Khufu', period: 'c. 2551–2528 BC', note: 'Great Pyramid, Giza' },
              ],
            },
          ],
        },
        {
          heading: 'Can I see all of them in one day?',
          paragraphs: [
            'Yes. Dahshur and Saqqara lie south of Giza along the same edge of the desert, and they are visited together. Seeing them in the order they were built makes the Great Pyramid easier to understand when you reach it.',
          ],
          figures: [
            mapOfPlaces({
              title: 'Three pyramid fields along one edge of the desert',
              stops: [
                { id: 'dahshur', label: 'Dahshur', note: 'The Bent and Red pyramids' },
                { id: 'saqqara', label: 'Saqqara', note: 'The Step Pyramid' },
                { id: 'giza-pyramids', label: 'Giza', note: 'The Great Pyramid' },
              ],
              routes: [
                [0, 1],
                [1, 2],
              ],
              caption: MAP_NOTE.en,
            }),
          ],
        },
      ],
      sources: [LS_STEP, LS_AGE, WHE_DJOSER, NATGEO_EDU, LS_GIZA],
      faq: [
        {
          question: 'Who designed the first pyramid?',
          answer:
            'Ancient inscriptions name Imhotep as the man who directed the building of the Step Pyramid of Djoser.',
        },
        {
          question: 'Why is the Bent Pyramid bent?',
          answer: 'Its slope changes partway up, which gives it the shape it is named for.',
        },
      ],
    },
    ar: {
      slug: 'من-الهرم-المدرج-إلى-الهرم-الأكبر',
      title: 'من سقارة إلى الجيزة: كيف اكتمل شكل الهرم',
      description:
        'لم يُخترع الهرم دفعة واحدة. تتبّع رحلته من الهرم المدرج في سقارة إلى الهرم المنحني والهرم الأحمر في دهشور ثم إلى الجيزة.',
      answer:
        'أول هرم مصري هو هرم زوسر المدرج في سقارة، بُني قبل نحو 4700 سنة من ست طبقات. أما الأهرامات ملساء الجوانب فجاءت بعده في عهد الملك سنفرو في دهشور: الهرم المنحني أولًا ثم الهرم الأحمر. ثم بنى خليفته خوفو الهرم الأكبر في الجيزة.',
      sections: [
        {
          heading: 'ما أول هرم؟',
          paragraphs: [
            'هرم زوسر المدرج في سقارة، وقد بُني قبل نحو 4700 سنة. يرتفع في ست طبقات فوق الأرض، وتحته شبكة من الأنفاق. وتذكر النقوش القديمة اسم من أشرف على بنائه: إيمحتب.',
            'قبله كان كبار القوم يُدفنون تحت مقابر مسطحة مستطيلة تسمى المصاطب. ويمكن أن يُقرأ الهرم المدرج على أنه مصاطب وُضعت واحدة فوق أخرى، كل واحدة أصغر مما تحتها.',
          ],
        },
        {
          heading: 'متى صارت الجوانب ملساء؟',
          paragraphs: [
            'في عهد سنفرو، الذي حكم من نحو 2575 إلى 2551 ق.م. بنى أول الأهرامات الحقيقية، ذات الجوانب المستوية، في دهشور.',
            'أولها الهرم المنحني، وسُمي كذلك لأن ميله يتغير في منتصف ارتفاعه. وثانيها الهرم الأحمر، وسُمي بلون حجره، ويُعتقد أنه أول هرم صُمم هرمًا حقيقيًا من البداية.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'خمس مراحل من المقبرة المسطحة إلى الهرم الأكبر',
              items: [
                { title: 'المصطبة', text: 'مقبرة مسطحة مستطيلة.' },
                { title: 'الهرم المدرج، سقارة', text: 'ست طبقات، بُني لزوسر. أول هرم.' },
                { title: 'الهرم المنحني، دهشور', text: 'جوانب ملساء، بميل يتغير في منتصف الارتفاع.' },
                { title: 'الهرم الأحمر، دهشور', text: 'صُمم هرمًا حقيقيًا من البداية.' },
                { title: 'الهرم الأكبر، الجيزة', text: 'بُني لخوفو، خليفة سنفرو.' },
              ],
            },
          ],
        },
        {
          heading: 'كم استغرق هذا التطور؟',
          paragraphs: [
            'وقتًا قصيرًا. انتهى حكم سنفرو نحو 2551 ق.م، وبدأ حكم خوفو في السنة نفسها. فالهرم المنحني والهرم الأحمر والهرم الأكبر تنتمي إلى عهدين متتاليين.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'عهدان نقلا الهرم من دهشور إلى الجيزة',
              items: [
                { label: 'هرم زوسر المدرج', period: 'قبل نحو 4700 سنة', note: 'سقارة' },
                { label: 'سنفرو', period: 'نحو 2575–2551 ق.م', note: 'الهرم المنحني والهرم الأحمر، دهشور' },
                { label: 'خوفو', period: 'نحو 2551–2528 ق.م', note: 'الهرم الأكبر، الجيزة' },
              ],
            },
          ],
        },
        {
          heading: 'هل يمكن أن أراها كلها في يوم واحد؟',
          paragraphs: [
            'نعم. تقع دهشور وسقارة جنوب الجيزة على حافة الصحراء نفسها، وتُزاران معًا. ورؤيتها بترتيب بنائها تجعل الهرم الأكبر أسهل فهمًا حين تصل إليه.',
          ],
          figures: [
            mapOfPlaces({
              title: 'ثلاث مناطق أهرامات على حافة واحدة من الصحراء',
              stops: [
                { id: 'dahshur', label: 'دهشور', note: 'الهرم المنحني والهرم الأحمر' },
                { id: 'saqqara', label: 'سقارة', note: 'الهرم المدرج' },
                { id: 'giza-pyramids', label: 'الجيزة', note: 'الهرم الأكبر' },
              ],
              routes: [
                [0, 1],
                [1, 2],
              ],
              caption: MAP_NOTE.ar,
            }),
          ],
        },
      ],
      sources: [LS_STEP, LS_AGE, WHE_DJOSER, NATGEO_EDU, LS_GIZA],
      faq: [
        {
          question: 'من صمم أول هرم؟',
          answer: 'تذكر النقوش القديمة أن إيمحتب هو من أشرف على بناء هرم زوسر المدرج.',
        },
        {
          question: 'لماذا سُمي الهرم المنحني بهذا الاسم؟',
          answer: 'لأن ميله يتغير في منتصف ارتفاعه، فأخذ الشكل الذي سُمي به.',
        },
      ],
    },
  },
};
