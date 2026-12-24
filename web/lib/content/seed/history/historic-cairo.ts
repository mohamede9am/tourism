import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { CAIRO_GOV_CITADEL_VISIT, UNESCO_CAIRO } from './sources';
import { MAP_NOTE, mapOfPlaces } from '../place-map';

export const historicCairo: Article = {
  id: 'historic-cairo-thousand-years',
  kind: 'history',
  topicIds: ['islamic-cairo-history'],
  attractionIds: ['citadel', 'ibn-tulun', 'al-azhar', 'sultan-hassan', 'khan-el-khalili'],
  primaryTourId: 'old-city',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'history-of-historic-cairo',
      title: 'Historic Cairo: a thousand years in one walk',
      description:
        'How Cairo grew from Fustat to the Fatimid city, the Citadel and the Mamluk skyline, with the dates that matter and the monuments still standing.',
      answer:
        'Cairo was founded in 969 as the capital of the Fatimid caliphate, beside older towns that began with Fustat in 642. The Ayyubids added the Citadel in 1176, and the Mamluks, who ruled from 1250 to 1517, built most of the skyline you see today. UNESCO listed Historic Cairo in 1979.',
      sections: [
        {
          heading: 'When was Cairo founded?',
          paragraphs: [
            'The city called Cairo dates from 969, when the Fatimids founded it as the seat of their caliphate. A year later they founded Al-Azhar, which became a leading centre of Islamic learning.',
            'It was not the first city on the site. Fustat was founded in 642 (some sources give 641), Al-Askar in 750 and Al-Qata’i in 879. All of them were later absorbed into Cairo.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'From Fustat to the World Heritage List',
              items: [
                { label: 'Fustat founded', period: '642' },
                { label: 'Mosque of Ibn Tulun built', period: '876–879' },
                { label: 'Cairo founded by the Fatimids', period: '969' },
                { label: 'Al-Azhar founded', period: '970' },
                { label: 'Citadel established under the Ayyubids', period: '1176' },
                { label: 'Mamluk rule', period: '1250–1517' },
                { label: 'Historic Cairo inscribed by UNESCO', period: '1979' },
              ],
            },
          ],
        },
        {
          heading: 'What is the oldest thing I can still see?',
          paragraphs: [
            'The Mosque of Ibn Tulun, built between 876 and 879, is older than Cairo itself. It is known for its spiral minaret and for the arcades set evenly around a large square court.',
            'From the Fatimid city the gates survive: Bab Zuwayla, Bab al-Nasr and Bab al-Futuh still stand, along with Al-Azhar and the main street the Fatimids laid out.',
          ],
        },
        {
          heading: 'Who built the Citadel and the great mosques?',
          paragraphs: [
            '[[article:cairo-citadel-history|The Citadel]] was established in 1176, under the Ayyubids, as the seat of government. The mosque of Muhammad Ali that crowns it today is far later: it was built between 1830 and 1849.',
            'The Mamluks ruled from 1250 to 1517 and gave the city its skyline. The madrasa of Sultan Hassan and the complex of Sultan Qalawun are theirs. UNESCO places the city’s golden age in the 14th century, in the middle of their rule.',
          ],
          figures: [
            mapOfPlaces({
              title: 'Four monuments of this story, close enough for one day',
              stops: [
                { id: 'ibn-tulun', label: 'Ibn Tulun', note: 'Built 876–879, before Cairo' },
                { id: 'sultan-hassan', label: 'Sultan Hassan', note: 'Mamluk' },
                { id: 'citadel', label: 'Citadel', note: 'Established in 1176' },
                { id: 'al-azhar', label: 'Al-Azhar', note: 'Founded a year after Cairo' },
              ],
              routes: [
                [0, 1],
                [1, 2],
                [2, 3],
              ],
              caption: MAP_NOTE.en,
            }),
          ],
        },
        {
          heading: 'Why did the old city survive?',
          paragraphs: [
            'The Ottomans, who ruled from 1517, kept the medieval street pattern and added buildings in local styles. In the 19th century a new Cairo was built beside the old one, which left Historic Cairo largely intact. That is why a walk through it today still crosses a thousand years.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Who ruled, and what you can still see of them',
              columns: ['Age', 'Dates in this story', 'What is left to see'],
              rows: [
                ['Before Cairo', 'Fustat 642, Al-Askar 750, Al-Qata’i 879', 'The Mosque of Ibn Tulun, built 876–879'],
                ['Fatimid', 'Cairo founded in 969', 'Al-Azhar, three gates of the city and its main street'],
                ['Ayyubid', 'Citadel established in 1176', 'The Citadel'],
                ['Mamluk', '1250–1517', 'The madrasa of Sultan Hassan and the complex of Sultan Qalawun'],
                ['Ottoman', 'From 1517', 'The medieval street pattern, which they kept'],
              ],
            },
          ],
        },
      ],
      sources: [UNESCO_CAIRO, CAIRO_GOV_CITADEL_VISIT],
      faq: [
        {
          question: 'Is Islamic Cairo a UNESCO World Heritage site?',
          answer: 'Yes. It is listed under the name Historic Cairo and was inscribed in 1979.',
        },
        {
          question: 'Is the Mosque of Ibn Tulun older than Cairo?',
          answer: 'Yes. It was built between 876 and 879, and Cairo was founded in 969.',
        },
      ],
    },
    ar: {
      slug: 'تاريخ-القاهرة-التاريخية',
      title: 'القاهرة التاريخية: ألف سنة في جولة واحدة',
      description:
        'كيف نمت القاهرة من الفسطاط إلى المدينة الفاطمية والقلعة وعمائر المماليك، بالتواريخ المهمة والآثار الباقية.',
      answer:
        'تأسست القاهرة عام 969 عاصمةً للخلافة الفاطمية، بجوار مدن أقدم بدأت بالفسطاط عام 642. أضاف الأيوبيون القلعة عام 1176، وبنى المماليك، الذين حكموا من 1250 إلى 1517، أغلب ما تراه اليوم في أفق المدينة. وسجلت اليونسكو القاهرة التاريخية عام 1979.',
      sections: [
        {
          heading: 'متى تأسست القاهرة؟',
          paragraphs: [
            'تعود المدينة التي تحمل اسم القاهرة إلى عام 969، حين أسسها الفاطميون مقرًا لخلافتهم. وبعد عام أسسوا الأزهر، الذي صار من أبرز مراكز العلوم الإسلامية.',
            'ولم تكن أول مدينة في الموقع. تأسست الفسطاط عام 642 (وبعض المصادر تذكر 641)، والعسكر عام 750، والقطائع عام 879، وكلها اندمجت لاحقًا في القاهرة.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'من الفسطاط إلى قائمة التراث العالمي',
              items: [
                { label: 'تأسيس الفسطاط', period: '642' },
                { label: 'بناء جامع ابن طولون', period: '876–879' },
                { label: 'تأسيس القاهرة على يد الفاطميين', period: '969' },
                { label: 'تأسيس الأزهر', period: '970' },
                { label: 'إنشاء القلعة في عهد الأيوبيين', period: '1176' },
                { label: 'حكم المماليك', period: '1250–1517' },
                { label: 'تسجيل القاهرة التاريخية في اليونسكو', period: '1979' },
              ],
            },
          ],
        },
        {
          heading: 'ما أقدم ما يمكن أن أراه اليوم؟',
          paragraphs: [
            'جامع ابن طولون، المبني بين عامي 876 و879، أقدم من القاهرة نفسها. يشتهر بمئذنته الحلزونية وبأروقته المتناسقة حول صحن مربع واسع.',
            'ومن المدينة الفاطمية بقيت الأبواب: باب زويلة وباب النصر وباب الفتوح ما زالت قائمة، ومعها الأزهر والشارع الرئيسي الذي خططه الفاطميون.',
          ],
        },
        {
          heading: 'من بنى القلعة والمساجد الكبرى؟',
          paragraphs: [
            'أُنشئت [[article:cairo-citadel-history|القلعة]] عام 1176 في عهد الأيوبيين مقرًا للحكم. أما مسجد محمد علي الذي يعلوها اليوم فأحدث منها بكثير، إذ بُني بين عامي 1830 و1849.',
            'وحكم المماليك من 1250 إلى 1517 وهم من منحوا المدينة أفقها. مدرسة السلطان حسن ومجموعة السلطان قلاوون من عمائرهم. وتضع اليونسكو العصر الذهبي للمدينة في القرن الرابع عشر، في منتصف حكمهم.',
          ],
          figures: [
            mapOfPlaces({
              title: 'أربعة من معالم هذه الحكاية، متقاربة تكفيها جولة يوم واحد',
              stops: [
                { id: 'ibn-tulun', label: 'ابن طولون', note: 'بُني 876–879، قبل القاهرة' },
                { id: 'sultan-hassan', label: 'السلطان حسن', note: 'مملوكي' },
                { id: 'citadel', label: 'القلعة', note: 'أُنشئت عام 1176' },
                { id: 'al-azhar', label: 'الأزهر', note: 'تأسس بعد القاهرة بعام' },
              ],
              routes: [
                [0, 1],
                [1, 2],
                [2, 3],
              ],
              caption: MAP_NOTE.ar,
            }),
          ],
        },
        {
          heading: 'لماذا بقيت المدينة القديمة؟',
          paragraphs: [
            'حافظ العثمانيون، الذين حكموا منذ 1517، على تخطيط شوارع العصور الوسطى وأضافوا مباني بالطرز المحلية. وفي القرن التاسع عشر بُنيت قاهرة جديدة بجوار القديمة، فبقيت القاهرة التاريخية سليمة في معظمها. ولهذا ما زالت الجولة فيها اليوم تعبر ألف سنة.',
          ],
          figures: [
            {
              type: 'table',
              title: 'من حكم، وماذا بقي منهم لتراه',
              columns: ['العصر', 'تواريخ في هذه الحكاية', 'ما بقي لتراه'],
              rows: [
                ['قبل القاهرة', 'الفسطاط 642، العسكر 750، القطائع 879', 'جامع ابن طولون، المبني 876–879'],
                ['الفاطمي', 'تأسيس القاهرة عام 969', 'الأزهر وثلاثة من أبواب المدينة وشارعها الرئيسي'],
                ['الأيوبي', 'إنشاء القلعة عام 1176', 'القلعة'],
                ['المملوكي', '1250–1517', 'مدرسة السلطان حسن ومجموعة السلطان قلاوون'],
                ['العثماني', 'منذ 1517', 'تخطيط شوارع العصور الوسطى الذي حافظوا عليه'],
              ],
            },
          ],
        },
      ],
      sources: [UNESCO_CAIRO, CAIRO_GOV_CITADEL_VISIT],
      faq: [
        {
          question: 'هل القاهرة الإسلامية مسجلة في اليونسكو؟',
          answer: 'نعم. مسجلة باسم القاهرة التاريخية منذ عام 1979.',
        },
        {
          question: 'هل جامع ابن طولون أقدم من القاهرة؟',
          answer: 'نعم. بُني بين عامي 876 و879، وتأسست القاهرة عام 969.',
        },
      ],
    },
  },
};
