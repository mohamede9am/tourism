import type { Attraction, AttractionFact, FaqEntry, SourceLink } from '../types';
import { DRAFT } from './shared';

/**
 * Single monuments inside the sites the tours visit: the pyramids one by one, the mosque on the Citadel, the old
 * city's main street. People search for them by name, so each has its own page; `partOf` ties it to the site it
 * stands on, whose tours are the way to see it. Every fact here is one a history article on this site already
 * gives, with the same source.
 */
const src = (label: string, labelAr: string, url: string): SourceLink => ({ label, labelAr, url });

const STEP_PYRAMID = src(
  'Live Science: Step Pyramid of Djoser, Egypt’s first pyramid',
  'لايف ساينس: هرم زوسر المدرج، أول هرم في مصر',
  'https://www.livescience.com/23050-step-pyramid-djoser.html',
);
const PYRAMID_AGES = src(
  'Live Science: How old are the Egyptian pyramids? (Imhotep, Sneferu and the first true pyramids)',
  'لايف ساينس: كم عمر الأهرامات المصرية؟ (إيمحتب وسنفرو وأول الأهرامات الحقيقية)',
  'https://www.livescience.com/archaeology/ancient-egyptians/how-old-are-the-egyptian-pyramids',
);
const STACKED_MASTABAS = src(
  'World History Encyclopedia: The Step Pyramid of Djoser at Saqqara',
  'موسوعة تاريخ العالم: هرم زوسر المدرج في سقارة',
  'https://www.worldhistory.org/article/862/the-step-pyramid-of-djoser/',
);
const TRUE_PYRAMIDS = src(
  'National Geographic Education: Pyramids (the Red Pyramid as the first planned true pyramid)',
  'ناشيونال جيوغرافيك التعليمية: الأهرامات (الهرم الأحمر أول هرم حقيقي مخطط له)',
  'https://education.nationalgeographic.org/resource/pyramids/',
);
const REIGNS = src(
  'Live Science: Pyramids of Giza and the Sphinx (reign dates after the Metropolitan Museum of Art)',
  'لايف ساينس: أهرامات الجيزة وأبو الهول (تواريخ الحكم عن متحف المتروبوليتان)',
  'https://www.livescience.com/22621-pyramids-giza-sphinx.html',
);
const GIZA_SIZES = src(
  'Discover Magazine: Everything Worth Knowing About the Giza Pyramids (heights, base areas, family)',
  'مجلة ديسكفر: كل ما يستحق المعرفة عن أهرامات الجيزة (الارتفاعات والمساحات والعائلة)',
  'https://www.discovermagazine.com/the-sciences/giza-pyramids',
);
const HIGHER_GROUND = src(
  'National Geographic: Standing Tall, Egypt’s Great Pyramids (Khafre on higher ground)',
  'ناشيونال جيوغرافيك: أهرامات مصر العظيمة (هرم خفرع على أرض أعلى)',
  'https://www.nationalgeographic.com/history/history-magazine/article/egypt-great-pyramids-giza-plateau',
);
const GIZA_DETAILS = src(
  'Dr Amy Calvert: The Great Pyramids of Giza (precision of Khufu’s base, casing on Khafre)',
  'د. إيمي كالفرت: أهرامات الجيزة العظيمة (دقة قاعدة هرم خوفو وكسوة هرم خفرع)',
  'https://brewminate.com/the-pyramids-of-khufu-khafre-menkaure-and-the-great-sphinx-at-giza/',
);
const CITADEL_PORTAL = src(
  'Cairo Governorate official portal: Salah El-Din’s Citadel, its mosque and museums',
  'البوابة الرسمية لمحافظة القاهرة: قلعة صلاح الدين ومسجدها ومتاحفها',
  'https://www.cairo.gov.eg/en/tourism/tourism-destinations/cultural/saladin-citadel/',
);
const CITADEL_ARCHNET = src(
  'Archnet: Qal‘a (Cairo), the Citadel and its mosques',
  'آرك نت: قلعة القاهرة ومساجدها',
  'https://archnet.org/sites/218',
);
const MUIZZ_MINISTRY = src(
  'Ministry of Tourism and Antiquities: Al-Mu‘izz Street',
  'وزارة السياحة والآثار: شارع المعز',
  'https://egymonuments.gov.eg/archaeological-sites/al-muizz-street/',
);
const MUIZZ_RESTORED = src(
  'Egypt Today: Al-Muizz Street, a gem in Islamic Cairo (its length; the 1997 restoration)',
  'إيجبت توداي: شارع المعز، جوهرة القاهرة الإسلامية (طوله وترميم 1997)',
  'https://www.egypttoday.com/Article/4/117456/Al-Muizz-Street-a-gem-in-Islamic-Cairo',
);

interface Page {
  readonly slug: string;
  readonly name: string;
  readonly title: string;
  readonly summary: string;
  readonly body: readonly string[];
  readonly facts: readonly (readonly [label: string, value: string])[];
  readonly faq: readonly (readonly [question: string, answer: string])[];
}

interface MonumentInput {
  readonly id: string;
  readonly partOf: string;
  readonly at: readonly [latitude: number, longitude: number];
  readonly themes: readonly string[];
  readonly sources: readonly SourceLink[];
  readonly en: Page;
  readonly ar: Page;
}

const text = (page: Page) => ({
  slug: page.slug,
  name: page.name,
  title: page.title,
  summary: page.summary,
  body: page.body,
  facts: page.facts.map(([label, value]): AttractionFact => ({ label, value })),
  faq: page.faq.map(([question, answer]): FaqEntry => ({ question, answer })),
});

const monument = (input: MonumentInput): Attraction => ({
  id: input.id,
  destinationId: 'cairo',
  partOf: input.partOf,
  latitude: input.at[0],
  longitude: input.at[1],
  themeIds: input.themes,
  sources: { en: input.sources, ar: input.sources },
  updatedAt: DRAFT,
  t: { en: text(input.en), ar: text(input.ar) },
});

export const monuments: readonly Attraction[] = [
  monument({
    id: 'step-pyramid',
    partOf: 'saqqara',
    at: [29.8713, 31.2165],
    themes: ['pharaonic'],
    sources: [STEP_PYRAMID, STACKED_MASTABAS, PYRAMID_AGES],
    en: {
      slug: 'step-pyramid-of-djoser',
      name: 'Step Pyramid of Djoser',
      title: 'Step Pyramid of Djoser at Saqqara: Egypt’s first pyramid',
      summary:
        'The first pyramid built in Egypt: six stone layers raised for King Djoser at Saqqara about 4,700 years ago.',
      body: [
        'Before this pyramid, important people in Egypt were buried under flat, rectangular tombs called mastabas. The Step Pyramid can be read as mastabas set one on top of another, each smaller than the one below. It rises in six layers above ground, with a network of tunnels beneath it.',
        'Ancient inscriptions name the man who directed the work: Imhotep. The smooth-sided pyramids came later, under King Sneferu at Dahshur, and the Great Pyramid at Giza after them, so this is where the story of the pyramids starts.',
        'It stands inside a walled enclosure at Saqqara that you enter through a corridor of stone columns. Saqqara and Dahshur lie south of Giza along the same edge of the desert and are visited together in one day.',
      ],
      facts: [
        ['Built for', 'King Djoser'],
        ['Work directed by', 'Imhotep'],
        ['Shape', 'Six layers above ground'],
        ['Age', 'About 4,700 years'],
        ['Where', 'Saqqara, south of Giza'],
      ],
      faq: [
        [
          'Is the Step Pyramid older than the pyramids of Giza?',
          'Yes. It is the first Egyptian pyramid. The pyramids with smooth sides came later, first at Dahshur and then at Giza.',
        ],
        ['Who designed the Step Pyramid?', 'Ancient inscriptions name Imhotep as the man who directed the work.'],
        [
          'Can I see it on the same day as Dahshur?',
          'Yes. Saqqara and Dahshur lie along the same edge of the desert south of Giza and are visited together.',
        ],
      ],
    },
    ar: {
      slug: 'هرم-زوسر-المدرج',
      name: 'هرم زوسر المدرج',
      title: 'هرم زوسر المدرج في سقارة: أول هرم في مصر',
      summary: 'أول هرم بُني في مصر: ست طبقات من الحجر أقيمت للملك زوسر في سقارة قبل نحو 4700 سنة.',
      body: [
        'قبل هذا الهرم كان كبار القوم في مصر يُدفنون تحت مقابر مسطحة مستطيلة تسمى المصاطب. ويمكن أن يُقرأ الهرم المدرج على أنه مصاطب وُضعت واحدة فوق أخرى، كل واحدة أصغر مما تحتها. يرتفع في ست طبقات فوق الأرض، وتحته شبكة من الأنفاق.',
        'تذكر النقوش القديمة اسم من أشرف على بنائه: إيمحتب. أما الأهرامات ملساء الجوانب فجاءت بعده في عهد الملك سنفرو في دهشور، ثم الهرم الأكبر في الجيزة، فمن هنا تبدأ قصة الأهرامات.',
        'يقع داخل مجموعة مسوّرة في سقارة تدخلها من ممر تصطف على جانبيه أعمدة حجرية. وسقارة ودهشور تقعان جنوب الجيزة على حافة الصحراء نفسها، وتُزاران معًا في يوم واحد.',
      ],
      facts: [
        ['بُني للملك', 'زوسر'],
        ['أشرف على البناء', 'إيمحتب'],
        ['الشكل', 'ست طبقات فوق الأرض'],
        ['العمر', 'نحو 4700 سنة'],
        ['المكان', 'سقارة، جنوب الجيزة'],
      ],
      faq: [
        [
          'هل الهرم المدرج أقدم من أهرامات الجيزة؟',
          'نعم. هو أول هرم مصري. أما الأهرامات ملساء الجوانب فجاءت بعده، في دهشور أولًا ثم في الجيزة.',
        ],
        ['من صمم الهرم المدرج؟', 'تذكر النقوش القديمة أن إيمحتب هو من أشرف على البناء.'],
        [
          'هل أستطيع زيارته مع دهشور في يوم واحد؟',
          'نعم. سقارة ودهشور على حافة الصحراء نفسها جنوب الجيزة، وتُزاران معًا.',
        ],
      ],
    },
  }),
  monument({
    id: 'bent-pyramid',
    partOf: 'dahshur',
    at: [29.7903, 31.2094],
    themes: ['pharaonic'],
    sources: [PYRAMID_AGES, TRUE_PYRAMIDS, REIGNS],
    en: {
      slug: 'bent-pyramid',
      name: 'Bent Pyramid',
      title: 'Bent Pyramid at Dahshur: the first smooth-sided pyramid',
      summary:
        'The first pyramid built with flat sides, raised for King Sneferu at Dahshur. Its slope changes partway up, which gave it its name.',
      body: [
        'King Sneferu reigned from about 2575 to 2551 BC and built the first true pyramids, with flat sides instead of steps, at Dahshur. The Bent Pyramid is the first of them. It is named for the way its slope changes partway up.',
        'His second pyramid at Dahshur, the Red Pyramid, followed it, and his successor Khufu built the Great Pyramid at Giza. The Bent Pyramid is the step between the stepped pyramid at Saqqara and the shape everyone knows from Giza.',
        'Dahshur is the southern end of the pyramid fields. It is visited on the same day as Saqqara and Memphis.',
      ],
      facts: [
        ['Built for', 'King Sneferu'],
        ['Sneferu’s reign', 'About 2575–2551 BC'],
        ['Known for', 'A slope that changes partway up'],
        ['Where', 'Dahshur, south of Saqqara'],
      ],
      faq: [
        ['Why is it called the Bent Pyramid?', 'Because its slope changes partway up, so its sides look bent.'],
        [
          'Which is older, the Bent Pyramid or the Red Pyramid?',
          'The Bent Pyramid. The Red Pyramid was the second pyramid Sneferu built at Dahshur.',
        ],
        [
          'Is the Bent Pyramid at Giza?',
          'No. It is at Dahshur, the southern end of the pyramid fields, south of Saqqara.',
        ],
      ],
    },
    ar: {
      slug: 'الهرم-المنحني',
      name: 'الهرم المنحني',
      title: 'الهرم المنحني في دهشور: أول هرم بجوانب ملساء',
      summary: 'أول هرم بُني بجوانب مستوية، أقيم للملك سنفرو في دهشور. يتغير ميله في أثناء الارتفاع، ومن هنا جاء اسمه.',
      body: [
        'حكم الملك سنفرو من نحو 2575 إلى 2551 ق.م، وبنى في دهشور أول الأهرامات الحقيقية، ذات الجوانب المستوية بدل الدرجات. والهرم المنحني أولها. سُمي كذلك لأن ميله يتغير في أثناء الارتفاع.',
        'بعده جاء هرمه الثاني في دهشور، الهرم الأحمر، ثم بنى خليفته خوفو الهرم الأكبر في الجيزة. فالهرم المنحني هو الخطوة بين الهرم المدرج في سقارة والشكل الذي يعرفه الجميع في الجيزة.',
        'دهشور هي الطرف الجنوبي لحقول الأهرامات، وتُزار في اليوم نفسه مع سقارة وممفيس.',
      ],
      facts: [
        ['بُني للملك', 'سنفرو'],
        ['حكم سنفرو', 'نحو 2575–2551 ق.م'],
        ['يُعرف بـ', 'ميل يتغير في أثناء الارتفاع'],
        ['المكان', 'دهشور، جنوب سقارة'],
      ],
      faq: [
        ['لماذا سُمي الهرم المنحني؟', 'لأن ميله يتغير في أثناء الارتفاع، فتبدو جوانبه منحنية.'],
        [
          'أيهما أقدم: الهرم المنحني أم الهرم الأحمر؟',
          'الهرم المنحني. أما الهرم الأحمر فهو الهرم الثاني الذي بناه سنفرو في دهشور.',
        ],
        ['هل الهرم المنحني في الجيزة؟', 'لا. هو في دهشور، الطرف الجنوبي لحقول الأهرامات، جنوب سقارة.'],
      ],
    },
  }),
  monument({
    id: 'red-pyramid',
    partOf: 'dahshur',
    at: [29.8088, 31.2061],
    themes: ['pharaonic'],
    sources: [TRUE_PYRAMIDS, PYRAMID_AGES, REIGNS],
    en: {
      slug: 'red-pyramid',
      name: 'Red Pyramid',
      title: 'Red Pyramid at Dahshur: the first planned true pyramid',
      summary:
        'King Sneferu’s second pyramid at Dahshur, named for the colour of its stone and believed to be the first designed as a true pyramid from the start.',
      body: [
        'Sneferu, who reigned from about 2575 to 2551 BC, built two pyramids at Dahshur. The first is the Bent Pyramid. The second is the Red Pyramid, named for the colour of its stone. It is believed to be the first pyramid that was designed with flat sides from the start.',
        'Sneferu’s reign ended in about 2551 BC and Khufu’s began in the same year, so the Red Pyramid and the Great Pyramid at Giza belong to two reigns that follow one another.',
        'Dahshur is visited on the same day as Saqqara and Memphis. Seeing the pyramids in the order they were built makes the Great Pyramid easier to understand when you reach it.',
      ],
      facts: [
        ['Built for', 'King Sneferu'],
        ['Sneferu’s reign', 'About 2575–2551 BC'],
        ['Named for', 'The colour of its stone'],
        ['Where', 'Dahshur, south of Saqqara'],
      ],
      faq: [
        ['Why is it called the Red Pyramid?', 'For the colour of its stone.'],
        [
          'Is the Red Pyramid older than the Great Pyramid?',
          'Yes. It was built for Sneferu, and the Great Pyramid for his successor Khufu.',
        ],
        [
          'What makes it different from the Bent Pyramid?',
          'It is believed to be the first pyramid designed with flat sides from the start, where the Bent Pyramid changes slope partway up.',
        ],
      ],
    },
    ar: {
      slug: 'الهرم-الأحمر',
      name: 'الهرم الأحمر',
      title: 'الهرم الأحمر في دهشور: أول هرم خُطط له بجوانب ملساء',
      summary: 'الهرم الثاني للملك سنفرو في دهشور، سُمي للون حجره، ويُعتقد أنه أول هرم صُمم هرمًا حقيقيًا من البداية.',
      body: [
        'بنى سنفرو، الذي حكم من نحو 2575 إلى 2551 ق.م، هرمين في دهشور. الأول هو الهرم المنحني. والثاني هو الهرم الأحمر، وسُمي كذلك للون حجره. ويُعتقد أنه أول هرم صُمم بجوانب مستوية من البداية.',
        'انتهى حكم سنفرو نحو عام 2551 ق.م وبدأ حكم خوفو في العام نفسه، فالهرم الأحمر والهرم الأكبر في الجيزة ينتميان إلى عهدين متتاليين.',
        'تُزار دهشور في اليوم نفسه مع سقارة وممفيس. ورؤية الأهرامات بترتيب بنائها تجعل الهرم الأكبر أسهل فهمًا حين تصل إليه.',
      ],
      facts: [
        ['بُني للملك', 'سنفرو'],
        ['حكم سنفرو', 'نحو 2575–2551 ق.م'],
        ['سبب التسمية', 'لون حجره'],
        ['المكان', 'دهشور، جنوب سقارة'],
      ],
      faq: [
        ['لماذا سُمي الهرم الأحمر؟', 'للون حجره.'],
        ['هل الهرم الأحمر أقدم من الهرم الأكبر؟', 'نعم. بُني لسنفرو، أما الهرم الأكبر فلخليفته خوفو.'],
        [
          'ما الفرق بينه وبين الهرم المنحني؟',
          'يُعتقد أنه أول هرم صُمم بجوانب مستوية من البداية، أما الهرم المنحني فيتغير ميله في أثناء الارتفاع.',
        ],
      ],
    },
  }),
  monument({
    id: 'great-pyramid',
    partOf: 'giza-pyramids',
    at: [29.9792, 31.1342],
    themes: ['pharaonic'],
    sources: [GIZA_SIZES, GIZA_DETAILS, REIGNS],
    en: {
      slug: 'great-pyramid-of-khufu',
      name: 'Great Pyramid of Khufu',
      title: 'Great Pyramid of Khufu: size, age and how to spot it',
      summary:
        'The oldest and the largest of the three pyramids at Giza, built for King Khufu and originally 481 feet high.',
      body: [
        'Khufu’s pyramid is the oldest and the largest of the three on the Giza plateau. It was originally 481 feet high and covers 13.1 acres. The Metropolitan Museum of Art dates Khufu’s reign to about 2551–2528 BC.',
        'It is also the most precisely built: the greatest difference in length between its four sides is 4.4 centimetres. Khufu was the successor of Sneferu, who built the first smooth-sided pyramids at Dahshur, and the father of Khafre, whose pyramid stands next to his.',
        'On the plateau, look at the tops. Khafre’s pyramid still carries a cap of smooth casing near its summit; the largest pyramid without that cap is Khufu’s.',
      ],
      facts: [
        ['Built for', 'King Khufu'],
        ['Khufu’s reign', 'About 2551–2528 BC'],
        ['Original height', '481 feet'],
        ['Ground covered', '13.1 acres'],
        ['Where', 'Giza plateau'],
      ],
      faq: [
        ['Which pyramid is the Great Pyramid?', 'Khufu’s. It is the oldest and the largest of the three at Giza.'],
        [
          'Why does Khafre’s pyramid look taller?',
          'Khafre built on higher ground, which lifts his pyramid above his father’s on the skyline. Khufu’s was ten feet taller when they were built.',
        ],
        [
          'How do I recognise it on the plateau?',
          'It is the largest pyramid that has no cap of smooth casing at its top. The one with the cap is Khafre’s.',
        ],
      ],
    },
    ar: {
      slug: 'هرم-خوفو-الأكبر',
      name: 'هرم خوفو الأكبر',
      title: 'الهرم الأكبر (هرم خوفو) في الجيزة: حجمه وعمره وكيف تميزه',
      summary: 'أقدم أهرامات الجيزة الثلاثة وأكبرها، بُني للملك خوفو وكان ارتفاعه الأصلي 481 قدمًا.',
      body: [
        'هرم خوفو أقدم الأهرامات الثلاثة على هضبة الجيزة وأكبرها. كان ارتفاعه الأصلي 481 قدمًا، ويغطي 13.1 أكر. ويؤرخ متحف المتروبوليتان حكم خوفو بنحو 2551–2528 ق.م.',
        'وهو أيضًا الأدق بناءً: أكبر فرق في الطول بين أضلاعه الأربعة 4.4 سنتيمتر. وخوفو هو خليفة سنفرو، الذي بنى أول الأهرامات ملساء الجوانب في دهشور، وهو أبو خفرع صاحب الهرم المجاور.',
        'على الهضبة انظر إلى القمم. ما زال هرم خفرع يحتفظ بجزء من كسوته الملساء قرب قمته؛ والهرم الأكبر الذي لا يحمل هذه الكسوة هو هرم خوفو.',
      ],
      facts: [
        ['بُني للملك', 'خوفو'],
        ['حكم خوفو', 'نحو 2551–2528 ق.م'],
        ['الارتفاع الأصلي', '481 قدمًا'],
        ['المساحة', '13.1 أكر'],
        ['المكان', 'هضبة الجيزة'],
      ],
      faq: [
        ['أي الأهرامات هو الهرم الأكبر؟', 'هرم خوفو، وهو أقدم الثلاثة في الجيزة وأكبرها.'],
        [
          'لماذا يبدو هرم خفرع أطول؟',
          'بنى خفرع هرمه على أرض أعلى، فارتفع في الأفق فوق هرم أبيه. وكان هرم خوفو أطول بعشر أقدام عند البناء.',
        ],
        ['كيف أميزه على الهضبة؟', 'هو أكبر هرم لا تعلو قمته كسوة ملساء. أما الذي يحمل الكسوة فهو هرم خفرع.'],
      ],
    },
  }),
  monument({
    id: 'khafre-pyramid',
    partOf: 'giza-pyramids',
    at: [29.9761, 31.1308],
    themes: ['pharaonic'],
    sources: [GIZA_SIZES, HIGHER_GROUND, GIZA_DETAILS, REIGNS],
    en: {
      slug: 'pyramid-of-khafre',
      name: 'Pyramid of Khafre',
      title: 'Pyramid of Khafre: the one that still wears its casing',
      summary:
        'The second pyramid at Giza, built for Khufu’s son Khafre. It stands on higher ground and still has smooth casing stones at its top.',
      body: [
        'Khafre was the son of Khufu and the father of Menkaure. The Metropolitan Museum of Art dates his reign to about 2520–2494 BC. His pyramid was originally 471 feet high, ten feet lower than his father’s, and covers 11.5 acres.',
        'It often looks like the biggest pyramid in photographs. Khafre built on higher ground, which lifts his pyramid above Khufu’s on the skyline.',
        'It is the easiest of the three to recognise: it still carries a cap of its smooth outer casing near the summit, and the other two do not.',
      ],
      facts: [
        ['Built for', 'King Khafre, son of Khufu'],
        ['Khafre’s reign', 'About 2520–2494 BC'],
        ['Original height', '471 feet'],
        ['Ground covered', '11.5 acres'],
        ['Known for', 'Casing stones still in place at the top'],
      ],
      faq: [
        [
          'Is Khafre’s pyramid taller than the Great Pyramid?',
          'No. It was ten feet lower when they were built. It looks taller because it stands on higher ground.',
        ],
        [
          'What is the smooth part at the top?',
          'What remains of the pyramid’s outer casing. Khafre’s is the only one of the three that still has it near the summit.',
        ],
        ['How is Khafre related to Khufu?', 'He was his son. Menkaure, who built the third pyramid, was Khafre’s son.'],
      ],
    },
    ar: {
      slug: 'هرم-خفرع',
      name: 'هرم خفرع',
      title: 'هرم خفرع في الجيزة: الهرم الذي ما زال يحتفظ بكسوته',
      summary: 'الهرم الثاني في الجيزة، بُني لخفرع ابن خوفو. يقف على أرض أعلى وما زالت في قمته أحجار من كسوته الملساء.',
      body: [
        'خفرع هو ابن خوفو وأبو منكاورع. يؤرخ متحف المتروبوليتان حكمه بنحو 2520–2494 ق.م. كان ارتفاع هرمه الأصلي 471 قدمًا، أي أقل من هرم أبيه بعشر أقدام، ويغطي 11.5 أكر.',
        'يبدو في كثير من الصور أكبر الأهرامات. فقد بنى خفرع هرمه على أرض أعلى، فارتفع في الأفق فوق هرم خوفو.',
        'وهو أسهل الثلاثة تمييزًا: ما زال يحتفظ بجزء من كسوته الخارجية الملساء قرب قمته، وليس للهرمين الآخرين مثله.',
      ],
      facts: [
        ['بُني للملك', 'خفرع، ابن خوفو'],
        ['حكم خفرع', 'نحو 2520–2494 ق.م'],
        ['الارتفاع الأصلي', '471 قدمًا'],
        ['المساحة', '11.5 أكر'],
        ['يُعرف بـ', 'أحجار الكسوة الباقية في قمته'],
      ],
      faq: [
        [
          'هل هرم خفرع أطول من الهرم الأكبر؟',
          'لا. كان أقل منه بعشر أقدام عند البناء. ويبدو أطول لأنه يقف على أرض أعلى.',
        ],
        [
          'ما الجزء الأملس في قمته؟',
          'ما بقي من الكسوة الخارجية للهرم. وهرم خفرع هو الوحيد بين الثلاثة الذي ما زال يحتفظ بها قرب القمة.',
        ],
        ['ما صلة خفرع بخوفو؟', 'هو ابنه. ومنكاورع، صاحب الهرم الثالث، هو ابن خفرع.'],
      ],
    },
  }),
  monument({
    id: 'menkaure-pyramid',
    partOf: 'giza-pyramids',
    at: [29.9725, 31.128],
    themes: ['pharaonic'],
    sources: [GIZA_SIZES, REIGNS],
    en: {
      slug: 'pyramid-of-menkaure',
      name: 'Pyramid of Menkaure',
      title: 'Pyramid of Menkaure at Giza: the smallest of the three',
      summary: 'The third and smallest pyramid at Giza, built for Khafre’s son Menkaure and originally 218 feet high.',
      body: [
        'Menkaure was the son of Khafre and the grandson of Khufu, so the three pyramids of Giza were built by a father, his son and his grandson. The Metropolitan Museum of Art dates Menkaure’s reign to about 2490–2472 BC.',
        'His pyramid is far smaller than the other two. It was originally 218 feet high, less than half the height of either, and it covers 2.9 acres, less than a quarter of the ground Khufu’s pyramid does.',
        'On the plateau it is the small pyramid at the end of the line of three.',
      ],
      facts: [
        ['Built for', 'King Menkaure, son of Khafre'],
        ['Menkaure’s reign', 'About 2490–2472 BC'],
        ['Original height', '218 feet'],
        ['Ground covered', '2.9 acres'],
      ],
      faq: [
        [
          'Which is the smallest pyramid at Giza?',
          'Menkaure’s. It was originally 218 feet high, less than half the height of the other two.',
        ],
        ['How is Menkaure related to the other two kings?', 'He was the son of Khafre and the grandson of Khufu.'],
      ],
    },
    ar: {
      slug: 'هرم-منكاورع',
      name: 'هرم منكاورع',
      title: 'هرم منكاورع في الجيزة: أصغر الأهرامات الثلاثة',
      summary: 'الهرم الثالث والأصغر في الجيزة، بُني لمنكاورع ابن خفرع وكان ارتفاعه الأصلي 218 قدمًا.',
      body: [
        'منكاورع هو ابن خفرع وحفيد خوفو، فأهرامات الجيزة الثلاثة بناها أب وابنه وحفيده. يؤرخ متحف المتروبوليتان حكم منكاورع بنحو 2490–2472 ق.م.',
        'هرمه أصغر بكثير من الهرمين الآخرين. كان ارتفاعه الأصلي 218 قدمًا، أي أقل من نصف ارتفاع أي منهما، ويغطي 2.9 أكر، أي أقل من ربع مساحة هرم خوفو.',
        'على الهضبة هو الهرم الصغير في نهاية صف الثلاثة.',
      ],
      facts: [
        ['بُني للملك', 'منكاورع، ابن خفرع'],
        ['حكم منكاورع', 'نحو 2490–2472 ق.م'],
        ['الارتفاع الأصلي', '218 قدمًا'],
        ['المساحة', '2.9 أكر'],
      ],
      faq: [
        ['ما أصغر أهرامات الجيزة؟', 'هرم منكاورع. كان ارتفاعه الأصلي 218 قدمًا، أي أقل من نصف ارتفاع الهرمين الآخرين.'],
        ['ما صلة منكاورع بالملكين الآخرين؟', 'هو ابن خفرع وحفيد خوفو.'],
      ],
    },
  }),
  monument({
    id: 'muhammad-ali-mosque',
    partOf: 'citadel',
    at: [30.0287, 31.2599],
    themes: ['islamic'],
    sources: [CITADEL_PORTAL, CITADEL_ARCHNET],
    en: {
      slug: 'mosque-of-muhammad-ali',
      name: 'Mosque of Muhammad Ali',
      title: 'Mosque of Muhammad Ali at the Citadel: the Alabaster Mosque',
      summary:
        'The large mosque on top of the Cairo Citadel and its best-known landmark, begun by Muhammad Ali in 1830.',
      body: [
        'The Mosque of Muhammad Ali is the best-known landmark of the Citadel. It is also called the Alabaster Mosque, after the stone that covers it. Muhammad Ali began it in 1830, and work went on until his death in 1849. He is buried inside.',
        'It is a late building in an old place. Salah al-Din began the Citadel in 1176, so the mosque was started more than six centuries after the walls around it. Egypt’s rulers lived and governed at the Citadel for about 700 years, and Muhammad Ali was the last of them.',
        'Most visitors walk straight to it and past two older mosques inside the same walls: the mosque of the Mamluk sultan al-Nasir Muhammad and the 16th-century mosque of Suleyman Pasha.',
      ],
      facts: [
        ['Begun', '1830'],
        ['Work continued until', '1849'],
        ['Also called', 'The Alabaster Mosque'],
        ['Buried inside', 'Muhammad Ali'],
        ['Where', 'The Citadel, on the Mokattam hills'],
      ],
      faq: [
        [
          'Is the Mosque of Muhammad Ali the same as the Citadel?',
          'No. The mosque is one building inside the Citadel, and a late one: it was begun in 1830, more than six centuries after the Citadel.',
        ],
        ['Why is it called the Alabaster Mosque?', 'After the stone that covers it.'],
        ['Who is buried in the mosque?', 'Muhammad Ali, who began it in 1830 and died in 1849.'],
      ],
    },
    ar: {
      slug: 'مسجد-محمد-علي',
      name: 'مسجد محمد علي',
      title: 'مسجد محمد علي بالقلعة: مسجد المرمر',
      summary: 'المسجد الكبير أعلى قلعة القاهرة وأشهر معالمها، بدأه محمد علي عام 1830.',
      body: [
        'مسجد محمد علي أشهر معالم القلعة. ويسمى أيضًا مسجد المرمر، نسبة إلى الحجر الذي يكسوه. بدأه محمد علي عام 1830، واستمر العمل فيه حتى وفاته عام 1849. وهو مدفون داخله.',
        'هو بناء متأخر في مكان قديم. بدأ صلاح الدين القلعة عام 1176، فالمسجد بدأ بعد الأسوار المحيطة به بأكثر من ستة قرون. سكن حكام مصر القلعة وحكموا منها نحو 700 سنة، وكان محمد علي آخرهم.',
        'يتجه أغلب الزوار إليه مباشرة ويمرون بمسجدين أقدم داخل الأسوار نفسها: مسجد السلطان المملوكي الناصر محمد، ومسجد سليمان باشا من القرن السادس عشر.',
      ],
      facts: [
        ['بداية البناء', '1830'],
        ['استمر العمل حتى', '1849'],
        ['يسمى أيضًا', 'مسجد المرمر'],
        ['المدفون داخله', 'محمد علي'],
        ['المكان', 'القلعة، على تلال المقطم'],
      ],
      faq: [
        [
          'هل مسجد محمد علي هو القلعة نفسها؟',
          'لا. المسجد مبنى واحد داخل القلعة، وهو متأخر: بدأ بناؤه عام 1830، بعد القلعة بأكثر من ستة قرون.',
        ],
        ['لماذا يسمى مسجد المرمر؟', 'نسبة إلى الحجر الذي يكسوه.'],
        ['من المدفون في المسجد؟', 'محمد علي، الذي بدأه عام 1830 وتوفي عام 1849.'],
      ],
    },
  }),
  monument({
    id: 'al-muizz-street',
    partOf: 'khan-el-khalili',
    at: [30.05, 31.2617],
    themes: ['islamic'],
    sources: [MUIZZ_MINISTRY, MUIZZ_RESTORED],
    en: {
      slug: 'al-muizz-street',
      name: 'Al-Muizz Street',
      title: 'Al-Muizz Street in Islamic Cairo: the old city’s main street',
      summary:
        'The main street of the old walled city of Cairo, about one kilometre between the gates of Bab al-Futuh and Bab Zuwayla.',
      body: [
        'Al-Muizz Street is the spine of the old walled city. It is named after the Fatimid caliph al-Muizz li-Din Allah, who reigned from 953 to 975 and first laid it out.',
        'It runs for about one kilometre between two gates of the old city walls: Bab al-Futuh in the north and Bab Zuwayla in the south. On the way it passes Khan el-Khalili and al-Ghuriyya.',
        'It is seen on foot, together with the bazaar, which opens off the street. A restoration that began in 1997 turned it into what is often called an open-air museum.',
      ],
      facts: [
        ['Named after', 'The Fatimid caliph al-Muizz li-Din Allah'],
        ['His reign', '953–975'],
        ['Length', 'About one kilometre'],
        ['From', 'Bab al-Futuh in the north'],
        ['To', 'Bab Zuwayla in the south'],
      ],
      faq: [
        [
          'Who is al-Muizz Street named after?',
          'The Fatimid caliph al-Muizz li-Din Allah, who reigned from 953 to 975 and first laid the street out.',
        ],
        ['How long is al-Muizz Street?', 'About one kilometre, between the gates of Bab al-Futuh and Bab Zuwayla.'],
        ['Can I see it with Khan el-Khalili?', 'Yes. The bazaar opens off the street, so one walk takes in both.'],
      ],
    },
    ar: {
      slug: 'شارع-المعز',
      name: 'شارع المعز',
      title: 'شارع المعز لدين الله الفاطمي: الشارع الرئيسي للقاهرة القديمة',
      summary: 'الشارع الرئيسي للمدينة القديمة المسوّرة في القاهرة، ويمتد نحو كيلومتر بين باب الفتوح وباب زويلة.',
      body: [
        'شارع المعز هو عمود المدينة القديمة المسوّرة. سُمي باسم الخليفة الفاطمي المعز لدين الله، الذي حكم من 953 إلى 975 وهو أول من خططه.',
        'يمتد نحو كيلومتر واحد بين بابين من أبواب سور المدينة القديمة: باب الفتوح في الشمال وباب زويلة في الجنوب. ويمر في طريقه بخان الخليلي والغورية.',
        'يُزار سيرًا على الأقدام مع السوق، فالسوق يتفرع من الشارع. وقد حوّله ترميم بدأ عام 1997 إلى ما يوصف كثيرًا بأنه متحف مفتوح.',
      ],
      facts: [
        ['سُمي باسم', 'الخليفة الفاطمي المعز لدين الله'],
        ['حكمه', '953–975'],
        ['الطول', 'نحو كيلومتر واحد'],
        ['من', 'باب الفتوح في الشمال'],
        ['إلى', 'باب زويلة في الجنوب'],
      ],
      faq: [
        [
          'باسم من سُمي شارع المعز؟',
          'باسم الخليفة الفاطمي المعز لدين الله، الذي حكم من 953 إلى 975 وهو أول من خطط الشارع.',
        ],
        ['كم طول شارع المعز؟', 'نحو كيلومتر واحد، بين باب الفتوح وباب زويلة.'],
        ['هل أزوره مع خان الخليلي؟', 'نعم. السوق يتفرع من الشارع، فجولة واحدة سيرًا تشملهما.'],
      ],
    },
  }),
];
