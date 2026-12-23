import type { StoryTexts } from './types';

const STONE = { local: '#cdb98c', white: '#f4f0e4', granite: '#b5654f' } as const;

/**
 * The words of the pyramid story, one entry per scene. Every fact and number is one the article "How were the
 * pyramids built?" or "The three pyramids compared" already gives, with its source in that article's list.
 */
export const pyramidStory: StoryTexts = {
  en: {
    name: 'How the pyramids were built, scene by scene',
    skip: 'Skip to the article',
    metre: 'm',
    labels: ['Khufu', 'Khafre', 'Menkaure'],
    steps: [
      { title: 'An empty plateau', text: 'Giza, in the 26th century BC. Scroll, and watch it being built.' },
      {
        title: 'Stone from three places',
        text: 'Most of it was cut close to the site. The rest had to travel.',
        chips: [
          { colour: STONE.local, label: 'Limestone', note: 'near the site' },
          { colour: STONE.white, label: 'White casing', note: 'Tura, across the Nile' },
          { colour: STONE.granite, label: 'Granite', note: 'Aswan, about 500 miles' },
        ],
      },
      {
        title: 'A captain who kept a diary',
        text: 'Merer led a crew of about 200 men and wrote down their trips: load white stone at Tura, sail to Giza. His papyri were found in 2013.',
      },
      {
        title: 'Up the ramp',
        text: 'No wheels. Blocks were dragged on sledges up ramps built against the pyramid. How the ramps were laid out is still debated.',
      },
      { title: 'Course by course', text: 'Khufu’s pyramid rose to 481 feet, about 147 metres.' },
      {
        title: 'Then it turned white',
        text: 'A smooth outer face of fine Tura limestone covered the steps.',
      },
      {
        title: 'Father, son, grandson',
        text: 'Khafre built slightly lower but on higher ground, so his looks taller. Menkaure’s is less than half their height.',
      },
      {
        title: 'What you see today',
        text: 'The casing is gone, except near the top of Khafre’s. That is how you tell them apart when you stand there.',
      },
    ],
  },
  ar: {
    name: 'كيف بُنيت الأهرامات، مشهدًا بعد مشهد',
    skip: 'تخطَّ إلى المقال',
    metre: 'م',
    labels: ['خوفو', 'خفرع', 'منكاورع'],
    steps: [
      { title: 'هضبة خالية', text: 'الجيزة، في القرن السادس والعشرين قبل الميلاد. مرّر لأسفل وشاهد البناء يرتفع.' },
      {
        title: 'حجر من ثلاثة أماكن',
        text: 'أغلبه قُطع قرب الموقع، والباقي جاء من بعيد.',
        chips: [
          { colour: STONE.local, label: 'حجر جيري', note: 'قرب الموقع' },
          { colour: STONE.white, label: 'كسوة بيضاء', note: 'طرة، عبر النيل' },
          { colour: STONE.granite, label: 'جرانيت', note: 'أسوان، نحو 500 ميل' },
        ],
      },
      {
        title: 'قائد كتب يومياته',
        text: 'قاد مرر فرقة من نحو 200 رجل، ودوّن رحلاتهم: تحميل الحجر الأبيض في طرة، ثم الإبحار إلى الجيزة. وعُثر على بردياته عام 2013.',
      },
      {
        title: 'صعودًا على المنحدر',
        text: 'بلا عجلات. جُرّت الأحجار على زحافات فوق منحدرات ملاصقة للهرم. وشكل المنحدرات بالضبط ما زال محل نقاش.',
      },
      { title: 'صفًّا فوق صف', text: 'ارتفع هرم خوفو إلى 481 قدمًا، أي نحو 147 مترًا.' },
      { title: 'ثم صار أبيض', text: 'غطّت الدرجات كسوة ملساء من حجر طرة الجيري الناعم.' },
      {
        title: 'أب وابن وحفيد',
        text: 'هرم خفرع أقصر قليلًا لكنه على أرض أعلى، فيبدو أطول. وهرم منكاورع أقل من نصف ارتفاعهما.',
      },
      {
        title: 'ما تراه اليوم',
        text: 'زالت الكسوة إلا قرب قمة هرم خفرع. وبها تميّز بين الأهرامات حين تقف أمامها.',
      },
    ],
  },
};
