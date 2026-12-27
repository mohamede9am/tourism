import type { AudioStop } from '../../../audio/types';

/** The Great Pyramid, in eight short chapters: one for each scene of the pyramid story. */
export const greatPyramidStop: AudioStop = {
  id: 'great-pyramid',
  attractionIds: ['giza-pyramids'],
  articleIds: ['how-pyramids-built', 'three-pyramids-compared'],
  story: 'how-pyramids-built',
  primaryTourId: 'pyramids-gem',
  updatedAt: '2026-12-27T00:00:00.000Z',
  t: {
    en: {
      slug: 'great-pyramid-of-giza',
      title: 'Great Pyramid of Giza audio guide',
      name: 'The Great Pyramid',
      description:
        'A free audio guide to the Great Pyramid of Giza: how it was built, who built it and what to look for, with moving pictures and the full text.',
      stand: 'Stand far enough back to see the whole pyramid, from its base to its top.',
      chapters: [
        {
          title: 'Take it away',
          lines: [
            { text: 'Look at it for a moment. All of it, from the ground to the very top.' },
            { text: 'Now take it away.', rewind: true },
            {
              text: 'It is the 26th century BC, and no pyramid stands here yet. Only rock and wind.',
              say: 'It is the twenty-sixth century B C, and no pyramid stands here yet. Only rock and wind.',
            },
            { text: 'A king named Khufu is about to build on it.' },
          ],
        },
        {
          title: 'Stone from three places',
          lines: [
            {
              text: 'Start with the stone. Most of it did not travel far: it was cut from the rock close to where you stand.',
            },
            { text: 'The fine white limestone for the outside came from Tura, across the Nile.' },
            {
              text: 'And the granite came from Aswan, about 500 miles to the south.',
              say: 'And the granite came from Aswan, about five hundred miles to the south.',
            },
          ],
        },
        {
          title: 'The man who wrote it down',
          lines: [
            { text: 'How do we know? Because one of the men who carried it kept a diary.' },
            {
              text: 'His name was Merer. He led a crew of about 200 men.',
              say: 'His name was Merrer. He led a crew of about two hundred men.',
            },
            { text: 'He wrote down their trips: load the white stone at Tura, sail along the Nile, unload at Giza.' },
            {
              text: 'His pages were found in 2013, hidden in caves near the Red Sea. They are the oldest known papyri in the world.',
              say: 'His pages were found in twenty thirteen, hidden in caves near the Red Sea. They are the oldest known papyri in the world.',
            },
          ],
        },
        {
          title: 'Up the ramp',
          lines: [
            { text: 'From the harbour, the blocks were dragged on sledges. No wheels.' },
            { text: 'Then up, on ramps built against the pyramid as it grew.' },
            {
              text: 'And here is the honest part: nobody knows exactly what those ramps looked like. It is still debated today.',
            },
          ],
        },
        {
          title: 'As high as it goes',
          lines: [
            {
              text: 'Layer after layer, until it stood 481 feet high. That is about 147 metres.',
              say: 'Layer after layer, until it stood four hundred and eighty-one feet high. That is about one hundred and forty-seven metres.',
            },
            {
              text: 'Now look along its base. Between the longest side and the shortest, the difference is 4.4 centimetres.',
              say: 'Now look along its base. Between the longest side and the shortest, the difference is four point four centimetres.',
            },
            { text: 'Less than the width of your hand.' },
          ],
        },
        {
          title: 'Then it was white',
          lines: [
            { text: 'The steps you see were never meant to be seen.' },
            { text: 'They were covered with that smooth white stone from Tura, from the bottom to the top.' },
          ],
        },
        {
          title: 'A family of three',
          lines: [
            { text: 'Khufu’s son Khafre built the one beside it, and his grandson Menkaure built the small one.' },
            { text: 'Khafre’s looks taller. It is not. It stands on higher ground.' },
            {
              text: 'Now look at its top. That smooth cap is what is left of the casing. Once, smooth stone covered all of it.',
            },
          ],
        },
        {
          title: 'The people who did this',
          lines: [
            { text: 'One last thing. You may have heard that slaves built this.' },
            {
              text: 'Archaeologists found the town where the workers lived, beside this plateau. They were organised crews, and they were fed.',
            },
            { text: 'So look at it again, from the ground to the top. People did this, block by block.' },
          ],
        },
      ],
    },
    ar: {
      slug: 'الهرم-الأكبر',
      title: 'دليل صوتي للهرم الأكبر في الجيزة',
      name: 'الهرم الأكبر',
      description:
        'دليل صوتي مجاني للهرم الأكبر في الجيزة: كيف بُني، ومن بناه، وإلى ماذا تنظر وأنت أمامه، مع رسوم متحركة والنص كاملًا.',
      stand: 'قف على مسافة ترى منها الهرم كله، من قاعدته إلى قمته.',
      chapters: [
        {
          title: 'تخيّل أنه غير موجود',
          lines: [
            { text: 'انظر إليه لحظة. كله، من الأرض إلى أعلى نقطة فيه.' },
            { text: 'والآن، تخيّل أنه غير موجود.', rewind: true },
            {
              text: 'نحن في القرن السادس والعشرين قبل الميلاد، ولا هرم في هذا المكان بعد. الصخر والريح فقط.',
            },
            { text: 'وملك اسمه خوفو يستعد للبناء هنا.' },
          ],
        },
        {
          title: 'حجر من ثلاثة أماكن',
          lines: [
            { text: 'لنبدأ بالحجر. أغلبه لم يأتِ من بعيد: قُطع من الصخر قرب المكان الذي تقف فيه.' },
            {
              text: 'أما الحجر الأبيض الناعم للوجه الخارجي، فجاء من طرة على الضفة الأخرى من النيل.',
              say: 'أما الحجر الأبيض الناعم للوجه الخارجي، فجاء من طُرة على الضفة الأخرى من النيل.',
            },
            {
              text: 'وجاء الجرانيت من أسوان، على بعد نحو 500 ميل إلى الجنوب.',
              say: 'وجاء الجرانيت من أسوان، على بعد نحو خمسمئة ميل إلى الجنوب.',
            },
          ],
        },
        {
          title: 'الرجل الذي دوّن كل شيء',
          lines: [
            { text: 'كيف عرفنا ذلك؟ لأن واحدًا ممن نقلوا الحجر كتب يومياته.' },
            {
              text: 'اسمه مرر، وكان يقود فرقة من نحو 200 رجل.',
              say: 'اسمه مِرِر، وكان يقود فرقة من نحو مئتي رجل.',
            },
            {
              text: 'كتب رحلاتهم واحدة بعد أخرى: تحميل الحجر الأبيض في طرة، ثم الإبحار في النيل، ثم الوصول إلى الجيزة.',
            },
            {
              text: 'عُثر على أوراقه عام 2013، مخبأة في كهوف قرب البحر الأحمر، وهي أقدم برديات معروفة في العالم.',
              say: 'عُثر على أوراقه عام ألفين وثلاثة عشر، مخبأة في كهوف قرب البحر الأحمر، وهي أقدم برديات معروفة في العالم.',
            },
          ],
        },
        {
          title: 'صعودًا على المنحدر',
          lines: [
            { text: 'من المرسى جُرّت الأحجار على زحافات، بلا عجلات.' },
            { text: 'ثم صعدت على منحدرات بُنيت بجوار الهرم وهو يرتفع.' },
            { text: 'وهنا نكون صادقين معك: لا أحد يعرف شكل هذه المنحدرات بالضبط، وما زال العلماء يتناقشون فيه.' },
          ],
        },
        {
          title: 'حتى القمة',
          lines: [
            {
              text: 'صف فوق صف، حتى بلغ ارتفاعه 481 قدمًا، أي نحو 147 مترًا.',
              say: 'صف فوق صف، حتى بلغ ارتفاعه أربعمئة وواحدًا وثمانين قدمًا، أي نحو مئة وسبعة وأربعين مترًا.',
            },
            {
              text: 'والآن انظر إلى قاعدته. الفرق بين أطول ضلع فيها وأقصر ضلع هو 4.4 سنتيمتر.',
              say: 'والآن انظر إلى قاعدته. الفرق بين أطول ضلع فيها وأقصر ضلع هو أربعة فاصل أربعة سنتيمتر.',
            },
            { text: 'وهذا أقل من عرض يدك.' },
          ],
        },
        {
          title: 'ثم صار أبيض',
          lines: [
            { text: 'هذه الدرجات التي تراها لم يُقصد أن يراها أحد.' },
            { text: 'كان يغطيها ذلك الحجر الأبيض الأملس القادم من طرة، من أسفل الهرم إلى أعلاه.' },
          ],
        },
        {
          title: 'أب وابن وحفيد',
          lines: [
            { text: 'بنى خفرع، ابن خوفو، الهرم المجاور، وبنى حفيده منكاورع الهرم الصغير.' },
            { text: 'يبدو هرم خفرع أطول، وليس كذلك. إنه يقف على أرض أعلى.' },
            { text: 'والآن انظر إلى قمته. ذلك الجزء الأملس هو ما بقي من الكسوة. كان الحجر الأملس يغطيه كله يومًا.' },
          ],
        },
        {
          title: 'الناس الذين بنوه',
          lines: [
            { text: 'بقي شيء أخير. ربما سمعت أن العبيد هم من بنوه.' },
            {
              text: 'لكن علماء الآثار عثروا على المدينة التي عاش فيها العمال، بجوار هذه الهضبة. كانوا فرقًا منظمة، وكان الطعام يصلهم.',
            },
            { text: 'فانظر إليه مرة أخرى، من الأرض إلى القمة. بناه ناس، حجرًا فوق حجر.' },
          ],
        },
      ],
    },
  },
};
