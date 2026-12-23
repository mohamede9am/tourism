import type { Article, SourceLink } from '../types';
import { DRAFT } from './shared';
import { MAP_NOTE, mapOfPlaces } from './place-map';

const SOURCES: readonly SourceLink[] = [
  {
    label: 'UNESCO World Heritage Centre: Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur',
    labelAr: 'مركز التراث العالمي باليونسكو: ممفيس ومقبرتها، حقول الأهرامات من الجيزة إلى دهشور',
    url: 'https://whc.unesco.org/en/list/86',
  },
  {
    label: 'UNESCO World Heritage Centre: Historic Cairo',
    labelAr: 'مركز التراث العالمي باليونسكو: القاهرة التاريخية',
    url: 'https://whc.unesco.org/en/list/89',
  },
];

/** A planning guide. Its day counts are our own suggested plans (seed/itineraries.ts), not measured facts. */
export const howManyDays: Article = {
  id: 'how-many-days-in-cairo',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['giza-pyramids', 'gem', 'saqqara'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'how-many-days-in-cairo',
      title: 'How many days do you need in Cairo?',
      description:
        'One day covers the Giza pyramids and the Grand Egyptian Museum, two add the old city, and three add Saqqara and Dahshur. How to choose between them.',
      answer:
        'Two full days is the plan we suggest for a first visit: one for the Giza pyramids and the Grand Egyptian Museum, and one for the old Islamic and Coptic city. With one day, keep to Giza. With three, add the older pyramid fields at Saqqara and Dahshur.',
      sections: [
        {
          heading: 'What does each extra day add?',
          paragraphs: [
            'Each plan is laid out day by day with its map: [[itinerary:cairo-1-day|one day in Cairo]], [[itinerary:cairo-2-days|two days]] and [[itinerary:cairo-3-days|three days]].',
            'Cairo holds two World Heritage sites, and they lie on opposite sides of the Nile: the pyramid fields from Giza to Dahshur on the west, and Historic Cairo on the east. Each one fills a day, which is why the days below do not mix them.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'What you see with one, two and three days',
              items: [
                { title: 'One day', text: 'The Giza pyramids, the Sphinx and the Grand Egyptian Museum.' },
                {
                  title: 'Two days',
                  text: 'Add the old city: Coptic Cairo, the Citadel, the great mosques and the bazaar.',
                },
                {
                  title: 'Three days',
                  text: 'Add the older pyramid fields south of Giza: Dahshur, Saqqara and Memphis.',
                },
              ],
            },
          ],
        },
        {
          heading: 'Is one day in Cairo enough?',
          paragraphs: [
            'It is enough for the pyramids and the Grand Egyptian Museum, which stand close to each other at Giza. It is not enough for the old city as well: that is on the other side of the river and is a day of its own.',
          ],
          figures: [
            mapOfPlaces({
              title: 'Where each day goes: the west bank and the east bank',
              stops: [
                { id: 'giza-pyramids', label: 'Giza', note: 'A day, with the Grand Egyptian Museum beside it' },
                { id: 'citadel', label: 'The old city', note: 'A day of its own, on the other side of the Nile' },
                { id: 'saqqara', label: 'Saqqara', note: 'Shares a day with Dahshur' },
                { id: 'dahshur', label: 'Dahshur', note: 'Shares a day with Saqqara' },
              ],
              routes: [
                [0, 1],
                [0, 2],
                [2, 3],
              ],
              caption: MAP_NOTE.en,
            }),
          ],
        },
        {
          heading: 'What if I have more than three days?',
          paragraphs: [
            'Then slow down rather than add stops. A day for museums in the city, or a day trip to Alexandria, both exist as private tours. Tell us your dates and what interests you, and we lay the days out for you.',
          ],
        },
        {
          heading: 'Which day should come first?',
          paragraphs: [
            'Giza. It is what most visitors came to see, and the museum explains much of what the later days show. The old city reads better once you have seen where the story starts.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Can I see the pyramids and the old city on the same day?',
          answer: 'We do not plan it that way. They are on opposite sides of the Nile, and each one fills a day.',
        },
        {
          question: 'Are Saqqara and Dahshur worth a third day?',
          answer:
            'Yes, if the pyramids are what interest you most. They are part of the same World Heritage site as Giza and show the pyramids that came before it.',
        },
      ],
    },
    ar: {
      slug: 'كم-يوم-تكفي-القاهرة',
      title: 'كم يومًا تحتاج في القاهرة؟',
      description:
        'يوم واحد يكفي لأهرامات الجيزة والمتحف المصري الكبير، ويومان يضيفان المدينة القديمة، وثلاثة تضيف سقارة ودهشور. كيف تختار بينها.',
      answer:
        'يومان كاملان هما الخطة التي نقترحها لأول زيارة: يوم لأهرامات الجيزة والمتحف المصري الكبير، ويوم للمدينة الإسلامية والقبطية القديمة. إذا كان لديك يوم واحد فاكتفِ بالجيزة. وإذا كان لديك ثلاثة فأضف حقول الأهرامات الأقدم في سقارة ودهشور.',
      sections: [
        {
          heading: 'ماذا يضيف كل يوم زائد؟',
          paragraphs: [
            'كل خطة معروضة يومًا بيوم مع خريطتها: [[itinerary:cairo-1-day|يوم واحد في القاهرة]]، و[[itinerary:cairo-2-days|يومان]]، و[[itinerary:cairo-3-days|ثلاثة أيام]].',
            'في القاهرة موقعان للتراث العالمي، وهما على ضفتين متقابلتين من النيل: حقول الأهرامات من الجيزة إلى دهشور في الغرب، والقاهرة التاريخية في الشرق. كل موقع يملأ يومًا كاملًا، ولهذا لا تخلط الأيام التالية بينهما.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'ما تراه في يوم ويومين وثلاثة أيام',
              items: [
                { title: 'يوم واحد', text: 'أهرامات الجيزة وأبو الهول والمتحف المصري الكبير.' },
                { title: 'يومان', text: 'أضف المدينة القديمة: القاهرة القبطية والقلعة والمساجد الكبرى والسوق.' },
                { title: 'ثلاثة أيام', text: 'أضف حقول الأهرامات الأقدم جنوب الجيزة: دهشور وسقارة وممفيس.' },
              ],
            },
          ],
        },
        {
          heading: 'هل يكفي يوم واحد في القاهرة؟',
          paragraphs: [
            'يكفي للأهرامات والمتحف المصري الكبير، وهما متجاوران في الجيزة. ولا يكفي للمدينة القديمة معهما: فهي على الضفة الأخرى من النهر، ولها يوم وحدها.',
          ],
          figures: [
            mapOfPlaces({
              title: 'أين يذهب كل يوم: الضفة الغربية والضفة الشرقية',
              stops: [
                { id: 'giza-pyramids', label: 'الجيزة', note: 'يوم، وبجوارها المتحف المصري الكبير' },
                { id: 'citadel', label: 'المدينة القديمة', note: 'يوم وحدها، على الضفة الأخرى من النيل' },
                { id: 'saqqara', label: 'سقارة', note: 'مع دهشور في يوم واحد' },
                { id: 'dahshur', label: 'دهشور', note: 'مع سقارة في يوم واحد' },
              ],
              routes: [
                [0, 1],
                [0, 2],
                [2, 3],
              ],
              caption: MAP_NOTE.ar,
            }),
          ],
        },
        {
          heading: 'وماذا لو كان لدي أكثر من ثلاثة أيام؟',
          paragraphs: [
            'تمهّل بدل أن تزيد المحطات. يوم لمتاحف المدينة، أو رحلة يوم إلى الإسكندرية، وكلاهما متاح كجولة خاصة. أخبرنا بتواريخك وما يهمك ونرتب لك الأيام.',
          ],
        },
        {
          heading: 'بأي يوم أبدأ؟',
          paragraphs: [
            'بالجيزة. هي ما جاء أغلب الزوار لرؤيته، والمتحف يشرح كثيرًا مما تراه في الأيام التالية. والمدينة القديمة تُفهم أفضل بعد أن ترى من أين تبدأ الحكاية.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'هل أستطيع رؤية الأهرامات والمدينة القديمة في يوم واحد؟',
          answer: 'لا نخطط اليوم بهذه الطريقة. هما على ضفتين متقابلتين من النيل، وكل منهما يملأ يومًا.',
        },
        {
          question: 'هل تستحق سقارة ودهشور يومًا ثالثًا؟',
          answer:
            'نعم، إذا كانت الأهرامات أكثر ما يهمك. هما جزء من موقع التراث العالمي نفسه الذي يضم الجيزة، وفيهما الأهرامات التي سبقتها.',
        },
      ],
    },
  },
};
