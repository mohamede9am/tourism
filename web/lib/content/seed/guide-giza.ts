import type { Article } from '../types';
import { CALVERT, EBSCO_SPHINX, LP_GEM, MEMPHIS_EDU, NATGEO_SPHINX, PAST_GEM } from './history/sources';
import { DRAFT } from './shared';
import { MAP_NOTE, mapOfPlaces } from './place-map';

const SOURCES = [CALVERT, MEMPHIS_EDU, NATGEO_SPHINX, EBSCO_SPHINX, PAST_GEM, LP_GEM];

/**
 * A planning guide for the Giza day. The order is the one our own tour follows; the facts are the ones our history
 * articles already source. It states no opening hours and no ticket prices.
 */
export const gizaDay: Article = {
  id: 'giza-plateau-visit-order',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['giza-pyramids', 'sphinx', 'gem'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'giza-pyramids-sphinx-museum-visit-order',
      title: 'Giza in one day: pyramids, Sphinx, then the museum',
      description:
        'The order that works for a day at Giza: the three pyramids first, the Sphinx on the way down, and the Grand Egyptian Museum after lunch.',
      answer:
        'See the three pyramids first, walk down to the Sphinx, and keep the Grand Egyptian Museum for the afternoon. That is the order our own Giza day follows: you meet the monuments in the open air, then the museum shows you the objects and the story behind them.',
      sections: [
        {
          heading: 'What is the best order for the day?',
          paragraphs: [
            'Pyramids, Sphinx, lunch, museum. The plateau comes first and the museum second, so the afternoon is spent indoors. The whole day is laid out with its map in [[itinerary:cairo-1-day|one day in Cairo]].',
          ],
          figures: [
            {
              type: 'steps',
              title: 'The Giza day in four steps',
              items: [
                { title: 'The three pyramids', text: 'Khufu’s, Khafre’s and Menkaure’s, on the plateau.' },
                { title: 'The Sphinx', text: 'Below the pyramids, in front of Khafre’s.' },
                { title: 'Lunch', text: 'A break before the museum.' },
                { title: 'Grand Egyptian Museum', text: 'Beside the pyramids, with the Tutankhamun Galleries.' },
              ],
            },
          ],
        },
        {
          heading: 'What should I look for at the pyramids?',
          paragraphs: [
            'The tops. Khafre’s pyramid still carries a cap of its smooth outer casing near the summit, and the other two do not. That is the quickest way to tell them apart. The rest is in [[article:three-pyramids-compared|the three pyramids compared]].',
            'If you want to know how they were raised before you stand in front of them, read [[article:how-pyramids-built|how the pyramids were built]].',
          ],
        },
        {
          heading: 'And at the Sphinx?',
          paragraphs: [
            'Its size, and the slab between its paws. The Sphinx is 73.5 metres long and 20 metres high, carved from the rock of the plateau. The granite slab is the Dream Stela, set up by a king more than a thousand years after the Sphinx was made. Its story is in [[article:great-sphinx-story|the Great Sphinx]].',
          ],
        },
        {
          heading: 'Why keep the museum for last?',
          paragraphs: [
            'Because it answers the questions the plateau raises. The Grand Egyptian Museum stands beside the pyramids, and its Tutankhamun Galleries show the objects from his tomb together. Our guide to [[article:gem-what-to-see|what to see in the museum]] gives the parts in the order you meet them.',
          ],
          figures: [
            mapOfPlaces({
              title: 'The Giza day on a map: the plateau first, then the museum',
              stops: [
                { id: 'giza-pyramids', label: 'The pyramids', note: 'The start of the day' },
                { id: 'sphinx', label: 'The Sphinx', note: 'Below the pyramids' },
                { id: 'gem', label: 'Grand Egyptian Museum', note: 'The afternoon, indoors' },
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
      sources: SOURCES,
      faq: [
        {
          question: 'Should I visit the pyramids or the museum first?',
          answer: 'The pyramids. Our Giza day does the plateau and the Sphinx first and the museum after lunch.',
        },
        {
          question: 'Can I see the pyramids, the Sphinx and the museum in one day?',
          answer: 'Yes. They are all at Giza, and our private Giza tour covers the three in one day.',
        },
      ],
    },
    ar: {
      slug: 'ترتيب-زيارة-الأهرامات-وأبو-الهول-والمتحف-الكبير',
      title: 'الجيزة في يوم: الأهرامات ثم أبو الهول ثم المتحف',
      description:
        'الترتيب المناسب ليوم في الجيزة: الأهرامات الثلاثة أولًا، ثم أبو الهول في طريق النزول، ثم المتحف المصري الكبير بعد الغداء.',
      answer:
        'ابدأ بالأهرامات الثلاثة، ثم انزل إلى أبو الهول، واترك المتحف المصري الكبير لبعد الظهر. هذا هو ترتيب يوم الجيزة عندنا: ترى الآثار في الهواء الطلق أولًا، ثم يعرض لك المتحف القطع والحكاية التي وراءها.',
      sections: [
        {
          heading: 'ما أفضل ترتيب لليوم؟',
          paragraphs: [
            'الأهرامات، ثم أبو الهول، ثم الغداء، ثم المتحف. الهضبة أولًا والمتحف ثانيًا، فتقضي بعد الظهر في الداخل. واليوم كله معروض بخريطته في [[itinerary:cairo-1-day|يوم واحد في القاهرة]].',
          ],
          figures: [
            {
              type: 'steps',
              title: 'يوم الجيزة في أربع خطوات',
              items: [
                { title: 'الأهرامات الثلاثة', text: 'خوفو وخفرع ومنكاورع، على الهضبة.' },
                { title: 'أبو الهول', text: 'أسفل الأهرامات، أمام هرم خفرع.' },
                { title: 'الغداء', text: 'استراحة قبل المتحف.' },
                { title: 'المتحف المصري الكبير', text: 'بجوار الأهرامات، وفيه قاعات توت عنخ آمون.' },
              ],
            },
          ],
        },
        {
          heading: 'ما الذي أبحث عنه عند الأهرامات؟',
          paragraphs: [
            'القمم. هرم خفرع ما زال يحمل قرب قمته جزءًا من كسوته الملساء، والهرمان الآخران لا يحملانها. هذه أسرع طريقة للتمييز بينها. والباقي في مقال [[article:three-pyramids-compared|الفرق بين أهرامات الجيزة الثلاثة]].',
            'وإذا أردت أن تعرف كيف بُنيت قبل أن تقف أمامها فاقرأ [[article:how-pyramids-built|كيف بُنيت الأهرامات]].',
          ],
        },
        {
          heading: 'وعند أبو الهول؟',
          paragraphs: [
            'حجمه، واللوحة التي بين قدميه. طول أبو الهول 73.5 مترًا وارتفاعه 20 مترًا، وهو منحوت من صخر الهضبة. واللوحة الجرانيتية هي لوحة الحلم، أقامها ملك بعد نحت أبو الهول بأكثر من ألف سنة. وحكايتها في مقال [[article:great-sphinx-story|أبو الهول]].',
          ],
        },
        {
          heading: 'لماذا أترك المتحف للآخر؟',
          paragraphs: [
            'لأنه يجيب عن الأسئلة التي تثيرها الهضبة. المتحف المصري الكبير بجوار الأهرامات، وقاعات توت عنخ آمون فيه تعرض قطع مقبرته مجتمعة. ودليلنا [[article:gem-what-to-see|ماذا ترى في المتحف المصري الكبير]] يرتب أقسامه كما تمر بها.',
          ],
          figures: [
            mapOfPlaces({
              title: 'يوم الجيزة على الخريطة: الهضبة أولًا ثم المتحف',
              stops: [
                { id: 'giza-pyramids', label: 'الأهرامات', note: 'بداية اليوم' },
                { id: 'sphinx', label: 'أبو الهول', note: 'أسفل الأهرامات' },
                { id: 'gem', label: 'المتحف المصري الكبير', note: 'بعد الظهر، في الداخل' },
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
      sources: SOURCES,
      faq: [
        {
          question: 'هل أبدأ بالأهرامات أم بالمتحف؟',
          answer: 'بالأهرامات. يوم الجيزة عندنا يبدأ بالهضبة وأبو الهول، ثم المتحف بعد الغداء.',
        },
        {
          question: 'هل أستطيع رؤية الأهرامات وأبو الهول والمتحف في يوم واحد؟',
          answer: 'نعم. كلها في الجيزة، وجولتنا الخاصة في الجيزة تغطي الثلاثة في يوم واحد.',
        },
      ],
    },
  },
};
