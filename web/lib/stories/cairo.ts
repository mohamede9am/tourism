import type { StoryTexts } from './types';

/**
 * The words of the story of the city, one entry per scene. Every fact and date is one the article "Historic Cairo: a
 * thousand years in one walk" already gives, with its source in that article's list. The labels are the names of the
 * three gates, from north to south; the scene shows buildings only, never a person.
 */
export const cairoStory: StoryTexts = {
  en: {
    name: 'Historic Cairo, from an empty plain to a city of minarets, scene by scene',
    skip: 'Skip to the article',
    metre: 'm',
    labels: ['Bab al-Futuh', 'Bab al-Nasr', 'Bab Zuwayla'],
    steps: [
      {
        title: 'An empty plain',
        text: 'The river in front, the hills behind, and nothing between them yet. Scroll, and watch the years on the water. The drawing is simplified; north is on the left.',
      },
      {
        title: 'First comes Fustat',
        text: 'It is founded in 642 (some sources give 641). Two more towns follow beside it: Al-Askar in 750 and Al-Qata’i in 879.',
      },
      {
        title: 'Older than Cairo itself',
        text: 'The Mosque of Ibn Tulun, built from 876 to 879, with its spiral minaret. Cairo does not exist yet, and the mosque still stands today.',
      },
      {
        title: 'Cairo begins',
        text: 'In 969 the Fatimids found a new city as the seat of their caliphate. Three of its gates still stand.',
      },
      {
        title: 'Al-Azhar, a year later',
        text: 'It is founded in 970 and becomes a leading centre of Islamic learning.',
      },
      {
        title: 'A fortress on the hill',
        text: 'The Citadel is established in 1176, under the Ayyubids, as the seat of government.',
      },
      {
        title: 'The skyline rises',
        text: 'From 1250 to 1517 the Mamluks build most of the skyline you see today. The 14th century is the city’s golden age.',
      },
      {
        title: 'A new Cairo next door',
        text: 'The Ottomans keep the old streets. In the 19th century a new city is built beside the old one, and the mosque of Muhammad Ali crowns the Citadel.',
      },
      {
        title: 'Still here tonight',
        text: 'UNESCO lists Historic Cairo in 1979. One walk through it still crosses a thousand years.',
      },
    ],
  },
  ar: {
    name: 'القاهرة التاريخية، من سهل خالٍ إلى مدينة المآذن، مشهدًا بعد مشهد',
    skip: 'تخطَّ إلى المقال',
    metre: 'م',
    labels: ['باب الفتوح', 'باب النصر', 'باب زويلة'],
    steps: [
      {
        title: 'سهل خالٍ',
        text: 'النهر أمامك والتلال في الخلف، ولا شيء بينهما بعد. مرّر الصفحة وراقب السنين على الماء. الرسم مبسّط، والشمال على اليسار.',
      },
      {
        title: 'البداية من الفسطاط',
        text: 'تأسست عام 642 (وبعض المصادر تذكر 641). ثم لحقت بها مدينتان: العسكر عام 750 والقطائع عام 879.',
      },
      {
        title: 'أقدم من القاهرة نفسها',
        text: 'جامع ابن طولون، بُني من 876 إلى 879، بمئذنته الحلزونية. لم تكن القاهرة قد وُجدت بعد، والجامع قائم إلى اليوم.',
      },
      {
        title: 'القاهرة تبدأ',
        text: 'في عام 969 أسس الفاطميون مدينة جديدة مقرًا لخلافتهم. وما زالت ثلاثة من أبوابها قائمة.',
      },
      {
        title: 'الأزهر، بعد عام واحد',
        text: 'تأسس عام 970، وصار من أبرز مراكز العلوم الإسلامية.',
      },
      {
        title: 'قلعة فوق التل',
        text: 'أُنشئت القلعة عام 1176، في عهد الأيوبيين، مقرًا للحكم.',
      },
      {
        title: 'مدينة المآذن',
        text: 'من 1250 إلى 1517 بنى المماليك أغلب ما تراه اليوم في أفق المدينة. والقرن الرابع عشر عصرها الذهبي.',
      },
      {
        title: 'قاهرة جديدة بجوارها',
        text: 'حافظ العثمانيون على الشوارع القديمة. وفي القرن التاسع عشر بُنيت مدينة جديدة بجوار القديمة، وعلا مسجد محمد علي القلعة.',
      },
      {
        title: 'ما زالت هنا الليلة',
        text: 'سجلت اليونسكو القاهرة التاريخية عام 1979. وجولة واحدة فيها ما زالت تعبر ألف سنة.',
      },
    ],
  },
};
