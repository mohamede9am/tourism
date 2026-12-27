import type { AudioStop } from '../../../audio/types';

/** Historic Cairo from its founding to today: one chapter for each scene of the city's story. */
export const historicCairoStop: AudioStop = {
  id: 'historic-cairo',
  attractionIds: ['citadel', 'ibn-tulun', 'al-azhar', 'sultan-hassan'],
  articleIds: ['historic-cairo-thousand-years'],
  story: 'historic-cairo-thousand-years',
  primaryTourId: 'old-city',
  updatedAt: '2026-12-27T00:00:00.000Z',
  t: {
    en: {
      slug: 'historic-cairo',
      title: 'Historic Cairo audio guide: a thousand years',
      name: 'Historic Cairo',
      description:
        'A free audio guide to Historic Cairo: Fustat, the Fatimid gates, Al-Azhar, the Citadel and the Mamluk skyline, with moving pictures and the full text.',
      stand: 'Listen where you can see the minarets: from the Citadel, or at the start of your walk in the old city.',
      chapters: [
        {
          title: 'Empty the city',
          lines: [
            { text: 'Look at the city: the domes, the minarets, the lights.' },
            { text: 'Now empty it.', rewind: true },
            { text: 'A river in front. Hills behind. And a plain between them, waiting.' },
          ],
        },
        {
          title: 'First, Fustat',
          lines: [
            {
              text: 'The first town here is called Fustat. It is founded in 642, though some sources say 641.',
              say: 'The first town here is called Foostaht. It is founded in six forty-two, though some sources say six forty-one.',
            },
            { text: 'Two more towns follow beside it. The name Cairo does not exist yet.' },
          ],
        },
        {
          title: 'Older than Cairo',
          lines: [
            {
              text: 'And look what comes next: the Mosque of Ibn Tulun, built from 876 to 879.',
              say: 'And look what comes next: the Mosque of Ibn Tooloon, built from eight seventy-six to eight seventy-nine.',
            },
            {
              text: 'You can still walk into it today, and see its spiral minaret. It is older than the city around it.',
            },
          ],
        },
        {
          title: 'Cairo begins',
          lines: [
            {
              text: 'In 969, the Fatimids found a new city as the seat of their caliphate. This one is called Cairo.',
              say: 'In nine sixty-nine, the Fatimids found a new city as the seat of their caliphate. This one is called Cairo.',
            },
            { text: 'Three of its gates still stand: Bab al-Futuh, Bab al-Nasr, and Bab Zuwayla.' },
          ],
        },
        {
          title: 'Al-Azhar',
          lines: [
            { text: 'One year later they found Al-Azhar.', say: 'One year later they found Al Azz-har.' },
            { text: 'It becomes a leading centre of Islamic learning.' },
          ],
        },
        {
          title: 'A fortress on the hill',
          lines: [
            {
              text: 'Now look up. In 1176, under the Ayyubids, the Citadel is established on the hill.',
              say: 'Now look up. In eleven seventy-six, under the Ayyubids, the Citadel is established on the hill.',
            },
            { text: 'From up there, the country is governed.' },
          ],
        },
        {
          title: 'The skyline rises',
          lines: [
            {
              text: 'Then come the Mamluks, from 1250 to 1517. Most of the skyline you see is theirs.',
              say: 'Then come the Mamlooks, from twelve fifty to fifteen seventeen. Most of the skyline you see is theirs.',
            },
            { text: 'The great madrasa of Sultan Hassan is one of their works.' },
            {
              text: 'The 14th century is the city’s golden age.',
              say: 'The fourteenth century is the city’s golden age.',
            },
          ],
        },
        {
          title: 'A new city next door',
          lines: [
            { text: 'The Ottomans keep the old streets as they were.' },
            {
              text: 'And in the 19th century, a new Cairo is built beside the old one, not on top of it.',
              say: 'And in the nineteenth century, a new Cairo is built beside the old one, not on top of it.',
            },
            { text: 'That is why the old one is still here.' },
          ],
        },
        {
          title: 'Your turn',
          lines: [
            {
              text: 'In 1979, UNESCO puts Historic Cairo on its World Heritage List.',
              say: 'In nineteen seventy-nine, UNESCO puts Historic Cairo on its World Heritage List.',
            },
            { text: 'Now walk it. In a few streets you will cross a thousand years.' },
          ],
        },
      ],
    },
    ar: {
      slug: 'القاهرة-التاريخية',
      title: 'دليل صوتي للقاهرة التاريخية: ألف سنة',
      name: 'القاهرة التاريخية',
      description:
        'دليل صوتي مجاني للقاهرة التاريخية: الفسطاط وأبواب الفاطميين والأزهر والقلعة ومآذن المماليك، مع رسوم متحركة والنص كاملًا.',
      stand: 'استمع وأنت ترى المآذن: من القلعة، أو في بداية جولتك في المدينة القديمة.',
      chapters: [
        {
          title: 'أفرغ المدينة',
          lines: [
            { text: 'انظر إلى المدينة: القباب والمآذن والأضواء.' },
            { text: 'والآن، تخيّلها خالية.', rewind: true },
            { text: 'نهر في الأمام، وتلال في الخلف، وبينهما سهل ينتظر.' },
          ],
        },
        {
          title: 'البداية من الفسطاط',
          lines: [
            {
              text: 'أول مدينة هنا اسمها الفسطاط. تأسست عام 642، وبعض المصادر تذكر 641.',
              say: 'أول مدينة هنا اسمها الفُسطاط. تأسست عام ستمئة واثنين وأربعين، وبعض المصادر تذكر ستمئة وواحدًا وأربعين.',
            },
            { text: 'ثم لحقت بها مدينتان. واسم القاهرة لم يظهر بعد.' },
          ],
        },
        {
          title: 'أقدم من القاهرة',
          lines: [
            {
              text: 'وانظر ماذا جاء بعدها: جامع ابن طولون، بُني من 876 إلى 879.',
              say: 'وانظر ماذا جاء بعدها: جامع ابن طولون، بُني من عام ثمانمئة وستة وسبعين إلى عام ثمانمئة وتسعة وسبعين.',
            },
            { text: 'ما زال بإمكانك أن تدخله اليوم وترى مئذنته الحلزونية. إنه أقدم من المدينة التي حوله.' },
          ],
        },
        {
          title: 'القاهرة تبدأ',
          lines: [
            {
              text: 'في عام 969 أسس الفاطميون مدينة جديدة مقرًا لخلافتهم، واسمها هذه المرة القاهرة.',
              say: 'في عام تسعمئة وتسعة وستين أسس الفاطميون مدينة جديدة مقرًا لخلافتهم، واسمها هذه المرة القاهرة.',
            },
            { text: 'ثلاثة من أبوابها ما زالت قائمة: باب الفتوح، وباب النصر، وباب زويلة.' },
          ],
        },
        {
          title: 'الأزهر',
          lines: [{ text: 'وبعد عام واحد أسسوا الجامع الأزهر.' }, { text: 'وصار من أبرز مراكز العلوم الإسلامية.' }],
        },
        {
          title: 'قلعة فوق التل',
          lines: [
            {
              text: 'والآن ارفع عينيك. في عام 1176، في عهد الأيوبيين، أُنشئت القلعة فوق التل.',
              say: 'والآن ارفع عينيك. في عام ألف ومئة وستة وسبعين، في عهد الأيوبيين، أُنشئت القلعة فوق التل.',
            },
            { text: 'ومن هناك كانت البلاد تُحكم.' },
          ],
        },
        {
          title: 'مدينة المآذن',
          lines: [
            {
              text: 'ثم جاء المماليك، من 1250 إلى 1517. وأغلب ما تراه في الأفق من عملهم.',
              say: 'ثم جاء المماليك، من عام ألف ومئتين وخمسين إلى عام ألف وخمسمئة وسبعة عشر. وأغلب ما تراه في الأفق من عملهم.',
            },
            { text: 'ومن أعمالهم مدرسة السلطان حسن العظيمة.' },
            {
              text: 'والقرن الرابع عشر هو العصر الذهبي للمدينة.',
            },
          ],
        },
        {
          title: 'مدينة جديدة بجوارها',
          lines: [
            { text: 'حافظ العثمانيون على الشوارع القديمة كما هي.' },
            {
              text: 'وفي القرن التاسع عشر بُنيت قاهرة جديدة بجوار القديمة، لا فوقها.',
            },
            { text: 'ولهذا بقيت المدينة القديمة إلى اليوم.' },
          ],
        },
        {
          title: 'دورك أنت',
          lines: [
            {
              text: 'في عام 1979 سجلت اليونسكو القاهرة التاريخية في قائمة التراث العالمي.',
              say: 'في عام ألف وتسعمئة وتسعة وسبعين سجلت اليونسكو القاهرة التاريخية في قائمة التراث العالمي.',
            },
            { text: 'والآن امشِ فيها. في شوارع قليلة ستعبر ألف سنة.' },
          ],
        },
      ],
    },
  },
};
