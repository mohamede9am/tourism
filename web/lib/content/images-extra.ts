import { unsplash, type Photo } from './photo-kit';

/**
 * The third batch of photos (23 December 2026). The same rules as the first two: free to use without credit, and
 * each one was looked at before it was described. A key is a place's id; `article:` and an article's id holds
 * pictures that belong to an article and to no single place.
 */
const NILE_FROM_ABOVE = unsplash(
  '1561714645-2b6505711ee0',
  [1600, 1070],
  'The Nile in Cairo from above, with a bridge and the buildings along its bank',
  'نيل القاهرة من أعلى، ويظهر جسر والمباني على ضفته',
);

export const EXTRA_PHOTOS: Readonly<Record<string, readonly Photo[]>> = {
  saqqara: [
    unsplash(
      '1708785033343-cd54bbb7d2cc',
      [1600, 929],
      'Painted relief of a row of men walking, on a tomb wall at Saqqara',
      'نقش ملوّن لصف من الرجال يسيرون على جدار مقبرة في سقارة',
    ),
    unsplash(
      '1653806893537-eb9490882c40',
      [1600, 1064],
      'The carved doorway of a stone tomb at Saqqara',
      'مدخل منقوش لمقبرة حجرية في سقارة',
    ),
    unsplash(
      '1757240727819-cd422eed3406',
      [1600, 2400],
      'A stone building with columns inside the walls of Djoser’s complex at Saqqara',
      'مبنى حجري بأعمدة داخل أسوار مجموعة زوسر في سقارة',
    ),
    unsplash(
      '1708785033013-58ab42efd77b',
      [1600, 712],
      'A pyramid worn down to a mound of rubble, with the Step Pyramid behind it',
      'هرم تهدّم حتى صار كومة من الأحجار وخلفه الهرم المدرج',
    ),
    unsplash(
      '1708785033429-ad8c8dc7d6c9',
      [1600, 592],
      'Carved relief of a line of figures carrying offerings, on a tomb wall at Saqqara',
      'نقش بارز لصف من حاملي القرابين على جدار مقبرة في سقارة',
    ),
  ],
  'step-pyramid': [
    unsplash(
      '1738512156462-408182814b21',
      [1600, 1067],
      'The Step Pyramid of Djoser under a dark blue sky, with low stone buildings at its foot',
      'هرم زوسر المدرج تحت سماء زرقاء داكنة وعند سفحه مبانٍ حجرية منخفضة',
    ),
    unsplash(
      '1738512154323-3b24c3b15d0c',
      [1600, 1067],
      'The Step Pyramid of Djoser with horses standing on the slope in front of it',
      'هرم زوسر المدرج وأمامه خيول واقفة على المنحدر',
    ),
    unsplash(
      '1632836404155-271fb5bc1810',
      [1600, 1067],
      'A wall topped with a row of carved cobras, with the Step Pyramid behind it',
      'جدار يعلوه صف من حيّات الكوبرا المنحوتة وخلفه الهرم المدرج',
    ),
  ],
  'bent-pyramid': [
    unsplash(
      '1632836471674-28a2d2b132a2',
      [1600, 1067],
      'The Bent Pyramid at Dahshur, most of its smooth casing still in place',
      'الهرم المنحني في دهشور ومعظم كسوته الملساء ما زال في مكانه',
    ),
    unsplash(
      '1697453809017-4f65bd6d7f45',
      [1600, 1067],
      'The Bent Pyramid and its small satellite pyramid at sunset',
      'الهرم المنحني وهرمه الجانبي الصغير عند الغروب',
    ),
    unsplash(
      '1777189979504-ed2e4aa2710e',
      [1600, 2400],
      'Looking up the corner of the Bent Pyramid, where the smooth casing meets the rough core',
      'نظرة إلى أعلى عند ركن الهرم المنحني حيث تلتقي الكسوة الملساء بالبناء الخشن',
    ),
  ],
  'red-pyramid': [
    unsplash(
      '1681403402826-c514f373a156',
      [1600, 1067],
      'A smooth-sided pyramid at Dahshur seen from far across the desert',
      'هرم أملس الأوجه في دهشور من بعيد عبر الصحراء',
    ),
  ],
  citadel: [
    unsplash(
      '1710659765212-835adf573927',
      [1600, 1251],
      'The Mosque of Muhammad Ali above the Citadel wall, with two stone lions in front',
      'مسجد محمد علي فوق سور القلعة وأمامه أسدان من الحجر',
    ),
    unsplash(
      '1630484457829-b2dd03e22e5f',
      [1600, 1200],
      'The Mosque of Muhammad Ali seen from the garden path, with visitors walking towards it',
      'مسجد محمد علي من ممر الحديقة والزوار يسيرون نحوه',
    ),
    unsplash(
      '1668647027220-ef52ddaa4325',
      [1600, 1067],
      'The domes and a minaret of the Mosque of Muhammad Ali behind palm trees',
      'قباب مسجد محمد علي وإحدى مئذنتيه خلف أشجار النخيل',
    ),
    unsplash(
      '1710659765214-71843ff2d4b6',
      [1600, 1067],
      'The front of the Mosque of Muhammad Ali, with palm trees and visitors in the forecourt',
      'واجهة مسجد محمد علي وأمامها النخيل والزوار في الساحة',
    ),
  ],
  'sultan-hassan': [
    unsplash(
      '1640956641338-5a07e5811ca6',
      [1600, 1067],
      'The mosques of Sultan Hassan and al-Rifa‘i side by side, seen from above with the city behind them',
      'مسجدا السلطان حسن والرفاعي متجاورين من أعلى وخلفهما المدينة',
    ),
  ],
  'egyptian-museum': [
    unsplash(
      '1631713215053-cc2df30dc6e9',
      [1600, 1280],
      'The central hall of the Egyptian Museum in Tahrir, with statues and stone coffins under its arches',
      'البهو الأوسط في المتحف المصري بالتحرير وتحت عقوده تماثيل وتوابيت حجرية',
    ),
    unsplash(
      '1553835569-40485611296c',
      [1600, 2400],
      'The central hall of the Egyptian Museum seen from the upper gallery',
      'البهو الأوسط في المتحف المصري من الطابق العلوي',
    ),
    unsplash(
      '1678460425444-5ed6473f9334',
      [1600, 900],
      'Stone sarcophagi and carved blocks in a gallery of the Egyptian Museum',
      'توابيت حجرية وكتل منقوشة في إحدى قاعات المتحف المصري',
    ),
    unsplash(
      '1678199765550-23144857a1c4',
      [1600, 900],
      'A seated statue in dark stone under the skylights of the Egyptian Museum',
      'تمثال جالس من الحجر الداكن تحت النوافذ العلوية في المتحف المصري',
    ),
    unsplash(
      '1678308510962-7933731202e7',
      [1600, 900],
      'Dark stone statues in a gallery of the Egyptian Museum, behind a low railing',
      'تماثيل من الحجر الداكن في إحدى قاعات المتحف المصري خلف حاجز منخفض',
    ),
    unsplash(
      '1641388020166-3a68d31fa6e4',
      [1600, 1200],
      'The entrance of the Egyptian Museum in Tahrir, with the pool in front of it',
      'مدخل المتحف المصري بالتحرير وأمامه الحوض',
    ),
  ],
  gem: [
    unsplash(
      '1786454474815-f4c69aeab088',
      [1600, 2400],
      'The standing colossus of Ramesses II in the Grand Hall of the Grand Egyptian Museum',
      'تمثال رمسيس الثاني الواقف في البهو العظيم بالمتحف المصري الكبير',
    ),
  ],
  'babylon-fortress': [
    unsplash(
      '1678812408017-87c06c74f17a',
      [1600, 899],
      'A round tower of the Roman fortress of Babylon, built in bands of pale stone and red brick',
      'برج دائري من حصن بابليون الروماني مبني بصفوف من الحجر الفاتح والطوب الأحمر',
    ),
    unsplash(
      '1680053550458-d048bbf8619b',
      [1600, 900],
      'A round domed church beside a tower of the Roman fortress, in Coptic Cairo',
      'كنيسة مستديرة تعلوها قبة بجوار أحد أبراج الحصن الروماني في مصر القديمة',
    ),
    unsplash(
      '1679685301491-e7dab08934c3',
      [1600, 1069],
      'The curved wall of a tower of the fortress of Babylon in Coptic Cairo',
      'الجدار المقوّس لأحد أبراج حصن بابليون في مصر القديمة',
    ),
    unsplash(
      '1680053550832-48491cd23675',
      [1600, 2396],
      'The banded stone and brick walls of the fortress of Babylon, with arched windows',
      'جدران حصن بابليون من الحجر والطوب بصفوف متناوبة ونوافذ معقودة',
    ),
    unsplash(
      '1678889413368-0f44c0627e5f',
      [1600, 900],
      'The street beside the Roman tower and the domed church in Coptic Cairo',
      'الشارع بجوار البرج الروماني والكنيسة ذات القبة في مصر القديمة',
    ),
  ],
  'hanging-church': [
    unsplash(
      '1678747365854-a0a68fd24725',
      [1600, 2846],
      'The twin bell towers of the Hanging Church above its wooden porch and the stair that leads up to it',
      'برجا الأجراس في الكنيسة المعلقة فوق رواقها الخشبي والدرج المؤدي إليها',
    ),
  ],
  'coptic-museum': [
    unsplash(
      '1633624631026-1b1293795b34',
      [1600, 2000],
      'A carved stone niche with geometric screens under a painted wooden ceiling, in Coptic Cairo',
      'حنية حجرية منقوشة بمشبكات هندسية تحت سقف خشبي ملوّن في مصر القديمة',
    ),
  ],
  'al-muizz-street': [
    unsplash(
      '1699781895619-ecd9d1c56f88',
      [1600, 2400],
      'A stone minaret and dome above a paved street in Historic Cairo, with people walking below',
      'مئذنة وقبة من الحجر فوق شارع مبلّط في القاهرة التاريخية والناس يسيرون أسفلهما',
    ),
    unsplash(
      '1680603276970-3823498aaa2f',
      [1600, 1200],
      'Looking through a stone gateway at a market street and a domed mosque in Historic Cairo',
      'نظرة من بوابة حجرية إلى شارع فيه سوق ومسجد تعلوه قبة في القاهرة التاريخية',
    ),
  ],
  'article:why-cairo-is-here': [NILE_FROM_ABOVE],
  'article:things-to-do-in-cairo': [NILE_FROM_ABOVE],
};
