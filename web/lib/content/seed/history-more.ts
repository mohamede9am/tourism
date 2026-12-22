import type { Article, SourceLink } from '../types';
import { DRAFT } from './shared';

/** More history articles, under the same rule as `history.ts`: every figure is covered by a listed source. */
const AUTHOR = 'Siyaha editorial team';

const LS_STEP: SourceLink = {
  label: 'Live Science: Step Pyramid of Djoser, Egypt’s first pyramid',
  url: 'https://www.livescience.com/23050-step-pyramid-djoser.html',
};
const LS_AGE: SourceLink = {
  label: 'Live Science: How old are the Egyptian pyramids? (Imhotep, Sneferu and the first true pyramids)',
  url: 'https://www.livescience.com/archaeology/ancient-egyptians/how-old-are-the-egyptian-pyramids',
};
const WHE_DJOSER: SourceLink = {
  label: 'World History Encyclopedia: The Step Pyramid of Djoser at Saqqara (stacked mastabas)',
  url: 'https://www.worldhistory.org/article/862/the-step-pyramid-of-djoser/',
};
const NATGEO_EDU: SourceLink = {
  label: 'National Geographic Education: Pyramids (the Red Pyramid as the first planned true pyramid)',
  url: 'https://education.nationalgeographic.org/resource/pyramids/',
};
const LS_GIZA: SourceLink = {
  label: 'Live Science: Pyramids of Giza and the Sphinx (reign dates after the Metropolitan Museum of Art)',
  url: 'https://www.livescience.com/22621-pyramids-giza-sphinx.html',
};
const MEMPHIS_EDU: SourceLink = {
  label: 'University of Memphis, Institute of Egyptian Art and Archaeology: Great Sphinx of Khafra',
  url: 'https://www.memphis.edu/egypt/resources/colortour/giza4.php',
};
const NATGEO_SPHINX: SourceLink = {
  label: 'National Geographic: the Great Sphinx of Giza (carved from the bedrock, finished with blocks)',
  url: 'https://www.nationalgeographic.com/premium/article/great-sphinx-giza-pyramids-pharaoh-ancient-egypt',
};
const EBSCO_SPHINX: SourceLink = {
  label: 'EBSCO Research Starters: Great Sphinx of Giza (attribution to Khafre, the name Hor-em-akhet)',
  url: 'https://www.ebsco.com/research-starters/anthropology/great-sphinx-giza',
};

const pyramidShapes: Article = {
  id: 'from-saqqara-to-giza',
  kind: 'history',
  topicIds: ['pyramids-age'],
  attractionIds: ['saqqara', 'dahshur', 'giza-pyramids'],
  primaryTourId: 'pyramid-fields',
  author: AUTHOR,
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

const sphinx: Article = {
  id: 'great-sphinx-story',
  kind: 'history',
  topicIds: ['pyramids-age'],
  attractionIds: ['sphinx', 'giza-pyramids'],
  primaryTourId: 'pyramids-gem',
  author: AUTHOR,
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

const UNESCO_CAIRO: SourceLink = {
  label: 'UNESCO World Heritage Centre: Historic Cairo',
  url: 'https://whc.unesco.org/en/list/89',
};
const CAIRO_GOV_CITADEL: SourceLink = {
  label: 'Cairo Governorate official portal: Saladin Citadel',
  url: 'https://cairo.gov.eg/en/culture/cairo-history/ancient-landmarks/salah-el-din-citadel/',
};
const CAIRO_GOV_CITADEL_VISIT: SourceLink = {
  label: 'Cairo Governorate official portal: Salah El-Din’s Citadel, its mosque and museums',
  url: 'https://www.cairo.gov.eg/en/tourism/tourism-destinations/cultural/saladin-citadel/',
};
const ARCHNET_CITADEL: SourceLink = {
  label: 'Archnet: Qal‘a (Cairo), the Citadel and its mosques',
  url: 'https://archnet.org/sites/218',
};

const citadel: Article = {
  id: 'cairo-citadel-history',
  kind: 'history',
  topicIds: ['islamic-cairo-history'],
  attractionIds: ['citadel', 'sultan-hassan'],
  primaryTourId: 'old-city',
  author: AUTHOR,
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'cairo-citadel-history',
      title: 'The Citadel of Cairo: seven centuries on one hill',
      description:
        'Who built the Citadel of Cairo, why it stands where it does, and what the mosques and museums inside it tell you about who ruled Egypt.',
      answer:
        'Salah al-Din began the Citadel in 1176, on the Mokattam hills, to join Cairo and Fustat and defend them against the Crusaders. It was finished after his death. Egypt’s rulers lived and governed there for about 700 years, and each age left a mosque: Mamluk, Ottoman and, last, Muhammad Ali’s.',
      sections: [
        {
          heading: 'Who built the Citadel, and why?',
          paragraphs: [
            'Salah al-Din, the founder of the Ayyubid dynasty, began it in 1176. The first building was carried out between 1176 and 1183, as a royal residence and a barracks.',
            'He wanted to join Cairo and Fustat, the two largest cities of Egypt at the time, and to defend them against the Crusaders. The work was not finished in his lifetime; it was completed under Sultan al-Kamil.',
          ],
        },
        {
          heading: 'Why does it stand on a hill?',
          paragraphs: [
            'The Citadel sits on the Mokattam hills, above the old city. Its northern part, known as the Fortress, was the military garrison, and it still has the round and square towers built by Salah al-Din and al-Kamil.',
          ],
        },
        {
          heading: 'How long was it the seat of power?',
          paragraphs: [
            'About 700 years. Most of Egypt’s rulers lived there, and Muhammad Ali was the last of them. The Citadel saw the end of Mamluk rule, the arrival of the Ottomans and the start of Muhammad Ali’s dynasty.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Each age of rule left a building inside the walls',
              items: [
                { label: 'Salah al-Din begins the Citadel', period: '1176' },
                { label: 'First residence and barracks built', period: '1176–1183' },
                { label: 'Mosque of al-Nasir Muhammad', period: '13th–14th century', note: 'Mamluk' },
                {
                  label: 'Mosque of Suleyman Pasha',
                  period: '16th century',
                  note: 'The first Ottoman-style mosque here',
                },
                { label: 'Mosque of Muhammad Ali', period: '1830–1849' },
                { label: 'Military Museum opens', period: '1949' },
              ],
            },
          ],
        },
        {
          heading: 'What is the large mosque on top?',
          paragraphs: [
            'The Mosque of Muhammad Ali, the best-known landmark of the Citadel. It is also called the Alabaster Mosque, after the stone that covers it. Muhammad Ali began it in 1830, and work went on until his death in 1849. He is buried inside.',
          ],
        },
        {
          heading: 'What else is inside the walls?',
          paragraphs: [
            'Two older mosques, which most visitors walk past: the mosque of the Mamluk sultan al-Nasir Muhammad, and the 16th-century mosque of Suleyman Pasha. There is also the Military Museum, opened in 1949 in what had been a residence of Muhammad Ali and his family.',
          ],
        },
      ],
      sources: [CAIRO_GOV_CITADEL, CAIRO_GOV_CITADEL_VISIT, ARCHNET_CITADEL, UNESCO_CAIRO],
      faq: [
        {
          question: 'Is the Citadel the same as the Mosque of Muhammad Ali?',
          answer:
            'No. The mosque is one building inside the Citadel, and a late one: it was begun in 1830, more than six centuries after the Citadel.',
        },
        {
          question: 'Did Salah al-Din finish the Citadel?',
          answer: 'No. It was not finished in his lifetime and was completed under Sultan al-Kamil.',
        },
      ],
    },
    ar: {
      slug: 'تاريخ-قلعة-صلاح-الدين',
      title: 'قلعة صلاح الدين: سبعة قرون على تل واحد',
      description: 'من بنى قلعة القاهرة، ولماذا تقوم في مكانها، وماذا تخبرك مساجدها ومتاحفها عمن حكموا مصر.',
      answer:
        'بدأ صلاح الدين بناء القلعة عام 1176 على تلال المقطم، ليصل بين القاهرة والفسطاط ويحميهما من الصليبيين، واكتمل بناؤها بعد وفاته. سكنها حكام مصر وحكموا منها نحو 700 سنة، وترك كل عصر فيها مسجدًا: المملوكي ثم العثماني ثم مسجد محمد علي.',
      sections: [
        {
          heading: 'من بنى القلعة ولماذا؟',
          paragraphs: [
            'بدأها صلاح الدين، مؤسس الدولة الأيوبية، عام 1176. وجرى البناء الأول بين عامي 1176 و1183، مقرًا للحاكم وثكنة للجند.',
            'أراد أن يصل بين القاهرة والفسطاط، أكبر مدينتين في مصر حينها، وأن يحميهما من الصليبيين. ولم يكتمل العمل في حياته، بل اكتمل في عهد السلطان الكامل.',
          ],
        },
        {
          heading: 'لماذا تقوم على تل؟',
          paragraphs: [
            'تقع القلعة على تلال المقطم، فوق المدينة القديمة. قسمها الشمالي، المعروف بالحصن، كان مقر الحامية العسكرية، وما زالت فيه الأبراج المستديرة والمربعة التي بناها صلاح الدين والكامل.',
          ],
        },
        {
          heading: 'كم بقيت مقرًا للحكم؟',
          paragraphs: [
            'نحو 700 سنة. سكنها أغلب حكام مصر، وكان محمد علي آخرهم. وشهدت القلعة نهاية حكم المماليك ومجيء العثمانيين وبداية أسرة محمد علي.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'ترك كل عصر من عصور الحكم بناءً داخل الأسوار',
              items: [
                { label: 'صلاح الدين يبدأ القلعة', period: '1176' },
                { label: 'بناء المقر والثكنة', period: '1176–1183' },
                { label: 'جامع الناصر محمد', period: 'القرن 13–14', note: 'مملوكي' },
                { label: 'جامع سليمان باشا', period: 'القرن 16', note: 'أول مسجد على الطراز العثماني هنا' },
                { label: 'جامع محمد علي', period: '1830–1849' },
                { label: 'افتتاح المتحف الحربي', period: '1949' },
              ],
            },
          ],
        },
        {
          heading: 'ما المسجد الكبير في أعلاها؟',
          paragraphs: [
            'جامع محمد علي، أشهر معالم القلعة. ويُعرف كذلك بجامع المرمر، نسبة إلى الحجر الذي يكسوه. بدأه محمد علي عام 1830، واستمر العمل فيه حتى وفاته عام 1849، ودُفن بداخله.',
          ],
        },
        {
          heading: 'ماذا يوجد أيضًا داخل الأسوار؟',
          paragraphs: [
            'مسجدان أقدم يمر بهما أغلب الزوار دون توقف: جامع السلطان المملوكي الناصر محمد، وجامع سليمان باشا من القرن السادس عشر. وهناك المتحف الحربي، الذي افتُتح عام 1949 في مبنى كان مقرًا لإقامة محمد علي وأسرته.',
          ],
        },
      ],
      sources: [CAIRO_GOV_CITADEL, CAIRO_GOV_CITADEL_VISIT, ARCHNET_CITADEL, UNESCO_CAIRO],
      faq: [
        {
          question: 'هل القلعة هي نفسها جامع محمد علي؟',
          answer: 'لا. الجامع مبنى واحد داخل القلعة، وهو متأخر: بدأ بناؤه عام 1830، بعد القلعة بأكثر من ستة قرون.',
        },
        {
          question: 'هل أكمل صلاح الدين بناء القلعة؟',
          answer: 'لا. لم تكتمل في حياته، واكتملت في عهد السلطان الكامل.',
        },
      ],
    },
  },
};

const PAST_KV62: SourceLink = {
  label: 'Ancient Egypt magazine (The Past): the discovery and clearance of KV62, the tomb of Tutankhamun',
  url: 'https://the-past.com/ancient-egypt/134/the-picture-desk/milestones-in-egyptology-the-discovery-and-clearance-of-kv62-the-tomb-of-tutankhamun/',
};
const NATGEO_TUT: SourceLink = {
  label: 'National Geographic: 10 things to know about the discovery of King Tut’s tomb',
  url: 'https://www.nationalgeographic.com/history/article/10-things-to-know-about-the-discovery-of-king-tuts-tomb',
};
const NATGEO_KIDS_TUT: SourceLink = {
  label: 'National Geographic Kids: The discovery of King Tut’s tomb (reign, 26 November 1922)',
  url: 'https://kids.nationalgeographic.com/history/article/the-discovery-of-king-tuts-tomb',
};
const PAST_GEM: SourceLink = {
  label: 'Ancient Egypt magazine (The Past): The Grand Egyptian Museum (Tutankhamun Galleries, the gold mask)',
  url: 'https://the-past.com/feature/the-grand-egyptian-museum/',
};
const LP_GEM: SourceLink = {
  label: 'Lonely Planet: Grand Egyptian Museum (objects in the Tutankhamun Galleries, full opening)',
  url: 'https://www.lonelyplanet.com/points-of-interest/grand-egyptian-museum/1664029',
};

const tutankhamun: Article = {
  id: 'tutankhamun-tomb-and-treasure',
  kind: 'history',
  topicIds: [],
  attractionIds: ['gem'],
  primaryTourId: 'pyramids-gem',
  author: AUTHOR,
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
        },
        {
          heading: 'Where is the treasure now?',
          paragraphs: [
            'In the Grand Egyptian Museum, beside the pyramids of Giza. Its Tutankhamun Galleries show the objects found in the tomb together, more than 5,000 of them, and they opened with the museum’s full opening in November 2025.',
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
        },
        {
          heading: 'أين الكنز اليوم؟',
          paragraphs: [
            'في المتحف المصري الكبير بجوار أهرامات الجيزة. تعرض قاعات توت عنخ آمون فيه القطع التي وُجدت في المقبرة مجتمعة، وهي أكثر من 5000 قطعة، وقد فُتحت مع الافتتاح الكامل للمتحف في نوفمبر 2025.',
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

const ARCHNET_AZHAR: SourceLink = {
  label: 'Archnet: Jami‘ al-Azhar (founded in 970 for the new city)',
  url: 'https://archnet.org/sites/2311',
};
const MIT_AZHAR: SourceLink = {
  label: 'MIT, The Architecture of Cairo: Fatimid mosques (first Friday prayer, first teaching at al-Azhar)',
  url: 'https://web.mit.edu/4.615/www/handout05.htm',
};
const ARCHNET_HASAN: SourceLink = {
  label: 'Archnet: Masjid al-Sultan Hasan (built 1356–1363; madrasa, mosque and mausoleum)',
  url: 'https://archnet.org/sites/1549',
};
const SMARTHISTORY_HASAN: SourceLink = {
  label: 'Smarthistory: Madrasa and Friday Mosque of Sultan Hasan (four schools of law, four iwans)',
  url: 'https://smarthistory.org/madrasa-and-friday-mosque-of-sultan-hasan-cairo',
};

const threeMosques: Article = {
  id: 'three-mosques-three-ages',
  kind: 'history',
  topicIds: ['islamic-cairo-history'],
  attractionIds: ['ibn-tulun', 'al-azhar', 'sultan-hassan'],
  primaryTourId: 'old-city',
  author: AUTHOR,
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'ibn-tulun-al-azhar-sultan-hasan-mosques',
      title: 'Three mosques, three ages of Cairo',
      description:
        'Ibn Tulun, al-Azhar and Sultan Hasan: when each mosque was built, by whom, and what to look for in each one.',
      answer:
        'Three mosques tell most of Cairo’s story. Ibn Tulun’s, built in 876–879, is older than the city itself. Al-Azhar was founded in 970 as the mosque of the new Fatimid city. Sultan Hasan’s complex, built in 1356–1363, is the great work of the Mamluks. Nearly five centuries separate the first from the last.',
      sections: [
        {
          heading: 'Which is the oldest?',
          paragraphs: [
            'The Mosque of Ibn Tulun, built between 876 and 879, before Cairo was founded. Look for two things: the spiral minaret, and the arcades set evenly around a large square court.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Nearly five centuries from the first mosque to the last',
              items: [
                { label: 'Mosque of Ibn Tulun', period: '876–879', note: 'Before Cairo was founded' },
                { label: 'Cairo founded', period: '969' },
                { label: 'Al-Azhar founded', period: '970', note: 'Fatimid' },
                { label: 'First Friday prayer at al-Azhar', period: '972' },
                { label: 'First organised teaching at al-Azhar', period: '988' },
                { label: 'Complex of Sultan Hasan', period: '1356–1363', note: 'Mamluk' },
              ],
            },
          ],
        },
        {
          heading: 'Why does al-Azhar matter so much?',
          paragraphs: [
            'It was built for the new city. Jawhar al-Siqilli, the Fatimid general who conquered Egypt, founded it in 970 as the congregational mosque of al-Qahira, the city we call Cairo. The first Friday prayer was held there in 972.',
            'Teaching began soon after. The first organised teaching at al-Azhar dates from 988, when 35 scholars were housed nearby and paid to teach. It went on to become a leading centre of Islamic learning.',
          ],
        },
        {
          heading: 'What makes Sultan Hasan’s mosque different?',
          paragraphs: [
            'Its scale, and what it combines. The complex was built between 1356 and 1363 and held a madrasa, a congregational mosque and a mausoleum in one building. It stands across from the Citadel.',
            'Inside, four great vaulted halls open onto the central courtyard, and the madrasa housed four separate schools of Sunni law, each in its own corner of the building.',
          ],
        },
        {
          heading: 'Can I see all three in one day?',
          paragraphs: [
            'Yes. Ibn Tulun and Sultan Hasan are close to the Citadel, and al-Azhar stands beside Khan el-Khalili. Seen in the order they were built, they take you from the city before Cairo to the height of Mamluk rule.',
          ],
        },
      ],
      sources: [UNESCO_CAIRO, ARCHNET_AZHAR, MIT_AZHAR, ARCHNET_HASAN, SMARTHISTORY_HASAN],
      faq: [
        {
          question: 'Is al-Azhar the oldest mosque in Cairo?',
          answer:
            'No. The Mosque of Ibn Tulun, built in 876–879, is about a century older. Al-Azhar was founded in 970.',
        },
        {
          question: 'Who built the Mosque of Sultan Hasan?',
          answer: 'The Mamluk sultan Hasan. The complex was built between 1356 and 1363.',
        },
      ],
    },
    ar: {
      slug: 'ابن-طولون-والأزهر-والسلطان-حسن',
      title: 'ثلاثة مساجد وثلاثة عصور من تاريخ القاهرة',
      description: 'ابن طولون والأزهر والسلطان حسن: متى بُني كل مسجد، ومن بناه، وما الذي تبحث عنه في كل واحد.',
      answer:
        'ثلاثة مساجد تحكي أغلب تاريخ القاهرة. جامع ابن طولون، المبني في 876–879، أقدم من المدينة نفسها. والأزهر تأسس عام 970 جامعًا للمدينة الفاطمية الجديدة. ومجموعة السلطان حسن، المبنية في 1356–1363، أعظم أعمال المماليك. ويفصل بين الأول والأخير نحو خمسة قرون.',
      sections: [
        {
          heading: 'أيها الأقدم؟',
          paragraphs: [
            'جامع ابن طولون، المبني بين عامي 876 و879، قبل تأسيس القاهرة. ابحث فيه عن شيئين: المئذنة الحلزونية، والأروقة المتناسقة حول صحن مربع واسع.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'نحو خمسة قرون من أول مسجد إلى آخرها',
              items: [
                { label: 'جامع ابن طولون', period: '876–879', note: 'قبل تأسيس القاهرة' },
                { label: 'تأسيس القاهرة', period: '969' },
                { label: 'تأسيس الأزهر', period: '970', note: 'فاطمي' },
                { label: 'أول صلاة جمعة في الأزهر', period: '972' },
                { label: 'أول تدريس منتظم في الأزهر', period: '988' },
                { label: 'مجموعة السلطان حسن', period: '1356–1363', note: 'مملوكي' },
              ],
            },
          ],
        },
        {
          heading: 'لماذا للأزهر هذه المكانة؟',
          paragraphs: [
            'بُني للمدينة الجديدة. أسسه جوهر الصقلي، القائد الفاطمي الذي فتح مصر، عام 970 جامعًا للقاهرة. وأقيمت فيه أول صلاة جمعة عام 972.',
            'وبدأ التدريس بعد ذلك بقليل. يعود أول تدريس منتظم في الأزهر إلى عام 988، حين أُسكن 35 عالمًا بالقرب منه وأُجريت لهم رواتب للتدريس. ثم صار من أبرز مراكز العلوم الإسلامية.',
          ],
        },
        {
          heading: 'ما الذي يميز مسجد السلطان حسن؟',
          paragraphs: [
            'حجمه، وما يجمعه. بُنيت المجموعة بين عامي 1356 و1363، وضمت مدرسة وجامعًا وضريحًا في مبنى واحد. وهي تقوم في مواجهة القلعة.',
            'في الداخل أربعة إيوانات كبيرة تنفتح على الصحن الأوسط، وكانت المدرسة تضم أربع مدارس مستقلة للمذاهب السنية، كل واحدة في ركن من المبنى.',
          ],
        },
        {
          heading: 'هل يمكن أن أرى الثلاثة في يوم واحد؟',
          paragraphs: [
            'نعم. ابن طولون والسلطان حسن قريبان من القلعة، والأزهر بجوار خان الخليلي. وإذا رأيتها بترتيب بنائها انتقلت من المدينة التي سبقت القاهرة إلى أوج حكم المماليك.',
          ],
        },
      ],
      sources: [UNESCO_CAIRO, ARCHNET_AZHAR, MIT_AZHAR, ARCHNET_HASAN, SMARTHISTORY_HASAN],
      faq: [
        {
          question: 'هل الأزهر أقدم مساجد القاهرة؟',
          answer: 'لا. جامع ابن طولون، المبني في 876–879، أقدم منه بنحو قرن. وتأسس الأزهر عام 970.',
        },
        {
          question: 'من بنى مسجد السلطان حسن؟',
          answer: 'السلطان المملوكي حسن. وبُنيت المجموعة بين عامي 1356 و1363.',
        },
      ],
    },
  },
};

export const moreHistory: readonly Article[] = [pyramidShapes, sphinx, citadel, tutankhamun, threeMosques];
