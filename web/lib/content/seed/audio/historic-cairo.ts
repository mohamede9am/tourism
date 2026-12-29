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
            { text: 'انظر إلى المدينة: القباب والمآذن والأضواء.', say: 'بُص على المدينة. القباب، والمآدن، والنور.' },
            { text: 'والآن، تخيّلها خالية.', say: 'ودلوقتي، تخيّل المكان ده فاضي.', rewind: true },
            {
              text: 'نهر في الأمام، وتلال في الخلف، وبينهما سهل ينتظر.',
              say: 'نهر من قدام، وتلال من ورا، وبينهم أرض واسعة مستنية.',
            },
          ],
        },
        {
          title: 'البداية من الفسطاط',
          lines: [
            {
              text: 'أول مدينة هنا اسمها الفسطاط. تأسست عام 642، وبعض المصادر تذكر 641.',
              say: 'أول مدينة هنا كان اسمها الفُسطاط. اتبنت سنة ستمية اتنين وأربعين. وفي مصادر بتقول ستمية واحد وأربعين.',
            },
            {
              text: 'ثم لحقت بها مدينتان. واسم القاهرة لم يظهر بعد.',
              say: 'وبعدها جت مدينتين كمان. واسم القاهرة لسه مظهرش.',
            },
          ],
        },
        {
          title: 'أقدم من القاهرة',
          lines: [
            {
              text: 'وانظر ماذا جاء بعدها: جامع ابن طولون، بُني من 876 إلى 879.',
              say: 'وبُص إيه اللي جه بعد كده. جامع ابن طولون. اتبنى من سنة تمنمية ستة وسبعين، لسنة تمنمية تسعة وسبعين.',
            },
            {
              text: 'ما زال بإمكانك أن تدخله اليوم وترى مئذنته الحلزونية. إنه أقدم من المدينة التي حوله.',
              say: 'ولسه تقدر تدخله النهارده، وتشوف المئذنة اللي سلمها بيلف حواليها. ده أقدم من المدينة اللي حواليه.',
            },
          ],
        },
        {
          title: 'القاهرة تبدأ',
          lines: [
            {
              text: 'في عام 969 أسس الفاطميون مدينة جديدة مقرًا لخلافتهم، واسمها هذه المرة القاهرة.',
              say: 'سنة تسعمية تسعة وستين، الفاطميين بنوا مدينة جديدة، تبقى مقر الخلافة بتاعتهم. والمرة دي، اسمها القاهرة.',
            },
            {
              text: 'ثلاثة من أبوابها ما زالت قائمة: باب الفتوح، وباب النصر، وباب زويلة.',
              say: 'وتلاتة من أبوابها لسه واقفين. باب الفتوح، وباب النصر، وباب زويلة.',
            },
          ],
        },
        {
          title: 'الأزهر',
          lines: [
            { text: 'وبعد عام واحد أسسوا الجامع الأزهر.', say: 'وبعدها بسنة واحدة، بنوا الجامع الأزهر.' },
            { text: 'وصار من أبرز مراكز العلوم الإسلامية.', say: 'وبقى من أهم مراكز العلم في العالم الإسلامي.' },
          ],
        },
        {
          title: 'قلعة فوق التل',
          lines: [
            {
              text: 'والآن ارفع عينيك. في عام 1176، في عهد الأيوبيين، أُنشئت القلعة فوق التل.',
              say: 'ارفع عينك بقى لفوق. سنة ألف مية ستة وسبعين، أيام الأيوبيين، اتبنت القلعة فوق التل.',
            },
            { text: 'ومن هناك كانت البلاد تُحكم.', say: 'ومن هناك، كانت البلد بتتحكم.' },
          ],
        },
        {
          title: 'مدينة المآذن',
          lines: [
            {
              text: 'ثم جاء المماليك، من 1250 إلى 1517. وأغلب ما تراه في الأفق من عملهم.',
              say: 'وبعدين جم المماليك. من سنة ألف ميتين وخمسين، لسنة ألف خمسمية وسبعتاشر. وأغلب المآدن والقباب اللي شايفها، شغلهم.',
            },
            { text: 'ومن أعمالهم مدرسة السلطان حسن العظيمة.', say: 'ومن أعمالهم، مدرسة السلطان حسن.' },
            { text: 'والقرن الرابع عشر هو العصر الذهبي للمدينة.', say: 'والقرن الأربعتاشر، كان العصر الدهبي للمدينة.' },
          ],
        },
        {
          title: 'مدينة جديدة بجوارها',
          lines: [
            { text: 'حافظ العثمانيون على الشوارع القديمة كما هي.', say: 'العثمانيين سابوا الشوارع القديمة زي ما هي.' },
            {
              text: 'وفي القرن التاسع عشر بُنيت قاهرة جديدة بجوار القديمة، لا فوقها.',
              say: 'وفي القرن التسعتاشر، اتبنت قاهرة جديدة جنب القديمة. مش فوقها.',
            },
            { text: 'ولهذا بقيت المدينة القديمة إلى اليوم.', say: 'وعشان كده، القديمة لسه موجودة لحد النهارده.' },
          ],
        },
        {
          title: 'دورك أنت',
          lines: [
            {
              text: 'في عام 1979 سجلت اليونسكو القاهرة التاريخية في قائمة التراث العالمي.',
              say: 'سنة ألف تسعمية تسعة وسبعين، اليونسكو حطت القاهرة التاريخية في قايمة التراث العالمي.',
            },
            {
              text: 'والآن امشِ فيها. في شوارع قليلة ستعبر ألف سنة.',
              say: 'ودلوقتي دورك. امشي فيها. في كام شارع، هتعدّي ألف سنة.',
            },
          ],
        },
      ],
    },
  },
};
