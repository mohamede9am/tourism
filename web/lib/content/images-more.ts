import { unsplash, type Photo } from './photo-kit';

/**
 * Photos added after the first set, by place id; `tour:` and a tour's id for a tour that has no place pages yet.
 * The same rule as `images.ts`: only photos that may be used with no credit, each one looked at before it was
 * described, and a place shown only when the picture itself shows that place.
 */
const STEP_PYRAMID = [
  unsplash(
    '1636020895075-5e598638375e',
    [1600, 1067],
    'The Step Pyramid of Djoser standing alone on the desert plateau',
    'هرم زوسر المدرج وحده على هضبة الصحراء',
  ),
  unsplash(
    '1644517654182-371b774f4667',
    [1600, 1067],
    'The panelled limestone wall and the entrance of the Step Pyramid enclosure',
    'السور الحجري ذو الدخلات ومدخل مجموعة الهرم المدرج',
  ),
  unsplash(
    '1622962522206-7b7aa3dc5067',
    [1600, 1067],
    'The entrance corridor of the Step Pyramid enclosure, lined with ribbed stone columns',
    'ممر الدخول إلى مجموعة الهرم المدرج وعلى جانبيه أعمدة حجرية مضلعة',
  ),
];
const BENT_PYRAMID = [
  unsplash(
    '1634464905162-68ba20cb9a06',
    [1600, 800],
    'The Bent Pyramid at Dahshur, its sides changing angle partway up',
    'الهرم المنحني في دهشور وجوانبه تغيّر زاويتها في أثناء الارتفاع',
  ),
];
const KHAFRE = [
  unsplash(
    '1647442041245-a3858d75c135',
    [1600, 1067],
    'The pyramid of Khafre, with smooth casing stones still covering its tip',
    'هرم خفرع وما زالت أحجار الكسوة الملساء تغطي قمته',
  ),
  unsplash(
    '1723992275974-19b07d4f7274',
    [1600, 759],
    'The upper part of Khafre’s pyramid seen from its base, the casing stones still in place near the top',
    'أعلى هرم خفرع من عند قاعدته وأحجار الكسوة باقية قرب القمة',
  ),
];

export const MORE_PHOTOS: Readonly<Record<string, readonly Photo[]>> = {
  // A monument's own page shows the same pictures as the site it stands on.
  'step-pyramid': STEP_PYRAMID,
  'bent-pyramid': BENT_PYRAMID,
  'khafre-pyramid': KHAFRE,
  'hanging-church': [
    unsplash(
      '1709485400031-6094ea4f0bad',
      [1600, 1878],
      'The twin bell towers and pale facade of the Hanging Church above a wooden balcony',
      'برجا الجرس والواجهة الفاتحة للكنيسة المعلقة فوق شرفة خشبية',
    ),
  ],
  'egyptian-museum': [
    unsplash(
      '1707068226685-27a15039f19b',
      [1600, 1067],
      'The red facade of the Egyptian Museum in Tahrir, with its arched entrance, flags and visitors in the garden',
      'الواجهة الحمراء للمتحف المصري بالتحرير بمدخلها المقوس والأعلام والزوار في الحديقة',
    ),
    unsplash(
      '1710659077496-56e21148f7fb',
      [1600, 1503],
      'A colossal seated statue of a king and a queen in the museum’s central hall',
      'تمثال ضخم لملك وملكة جالسين في البهو الأوسط للمتحف',
    ),
  ],
  dahshur: BENT_PYRAMID,
  saqqara: STEP_PYRAMID,
  memphis: [
    unsplash(
      '1723282164805-8d7fa76d38cb',
      [1600, 1162],
      'The stone sphinx of Memphis on its base, with trees behind it',
      'تمثال أبو الهول الحجري في ممفيس على قاعدته وخلفه الأشجار',
    ),
    unsplash(
      '1704643764232-dc7441b811d1',
      [1600, 1067],
      'The sphinx in the open-air museum at Memphis, with palm trees around the yard',
      'أبو الهول في المتحف المفتوح بممفيس والنخيل حول الساحة',
    ),
  ],
  'giza-pyramids': [
    ...KHAFRE,
    unsplash(
      '1761561044700-4262beec7d63',
      [1600, 1067],
      'The three pyramids of Giza far off across the open desert',
      'أهرامات الجيزة الثلاثة من بعيد عبر الصحراء المفتوحة',
    ),
    unsplash(
      '1643667996984-fcc69743449d',
      [1600, 1200],
      'The pyramids of Giza in a row, with visitors small on the sand in front of them',
      'أهرامات الجيزة مصطفة والزوار صغار على الرمال أمامها',
    ),
    unsplash(
      '1570026517541-258404ea3bfc',
      [1600, 1067],
      'The three pyramids of Giza in warm, low light',
      'أهرامات الجيزة الثلاثة في ضوء دافئ منخفض',
    ),
  ],
  sphinx: [
    unsplash(
      '1628503218283-6ddeac69dfea',
      [1600, 1067],
      'The Great Sphinx seen from the front, with Khafre’s pyramid rising behind it',
      'أبو الهول من الأمام وخلفه هرم خفرع',
    ),
  ],
  'ibn-tulun': [
    unsplash(
      '1616509754173-f3c54706127d',
      [1600, 1067],
      'The spiral minaret and the domed fountain of the Mosque of Ibn Tulun, seen from its courtyard',
      'المئذنة الملوية وقبة الميضأة في جامع ابن طولون من الصحن',
    ),
    unsplash(
      '1600790258862-5ed166ad35a2',
      [1600, 1067],
      'The courtyard of the Mosque of Ibn Tulun, with its arcades and the domed fountain at one side',
      'صحن جامع ابن طولون بأروقته وقبة الميضأة في جانبه',
    ),
    unsplash(
      '1761421879470-c64e00d70b5c',
      [1600, 1067],
      'The domed fountain of the Mosque of Ibn Tulun under a blue sky, the minaret behind it',
      'قبة الميضأة في جامع ابن طولون تحت سماء زرقاء وخلفها المئذنة',
    ),
  ],
  'khan-el-khalili': [
    unsplash(
      '1729956816147-92d4d2ef48ac',
      [1600, 2133],
      'Two men walking through an arched stone lane in Khan el-Khalili, lined with lantern shops',
      'رجلان يسيران في ممر حجري مقوّس في خان الخليلي تصطف على جانبيه محال الفوانيس',
    ),
  ],
  'sultan-hassan': [
    unsplash(
      '1595979904086-471704dc0e81',
      [1600, 2400],
      'The mosques of Sultan Hasan and al-Rifa‘i facing each other, seen from above with the city behind',
      'جامعا السلطان حسن والرفاعي متقابلان من أعلى وخلفهما المدينة',
    ),
  ],
  'al-azhar': [
    unsplash(
      '1680319287237-6a36b44ceba3',
      [1600, 1200],
      'The minarets and a dome of al-Azhar Mosque against the sky, one minaret ending in two heads',
      'مآذن الجامع الأزهر وإحدى قبابه، وإحدى المآذن تنتهي برأسين',
    ),
  ],
  'tour:alexandria-day': [
    unsplash(
      '1594808815295-52034d585f56',
      [1600, 1200],
      'Fishing boats in Alexandria’s Eastern Harbour with the seafront buildings behind',
      'قوارب الصيد في الميناء الشرقي بالإسكندرية وخلفها مباني الكورنيش',
    ),
    unsplash(
      '1779366242602-014a826e3907',
      [1600, 1067],
      'Traffic on Stanley Bridge in Alexandria, between its towers',
      'السيارات على كوبري ستانلي في الإسكندرية بين أبراجه',
    ),
  ],
};
