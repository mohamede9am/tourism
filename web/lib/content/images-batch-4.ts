import { unsplash, type Photo } from './photo-kit';

/**
 * The fourth batch of photos (23 December 2026), for places that had few: the Sphinx, al-Azhar, the two mosques
 * under the Citadel, Memphis, the bazaar and the day in Alexandria. The same rules as before: free to use without
 * credit, and each one was looked at before it was described.
 */
export const BATCH_4_PHOTOS: Readonly<Record<string, readonly Photo[]>> = {
  sphinx: [
    unsplash(
      '1669301038557-f84309ac1269',
      [1600, 1067],
      'The Great Sphinx from the front, its paws stretched out, with a pyramid behind its shoulder',
      'أبو الهول من الأمام ومخالبه ممدودة ومن خلف كتفه أحد الأهرامات',
    ),
    unsplash(
      '1582729704907-f07a96126069',
      [1600, 1067],
      'The head of the Sphinx in profile, with a pyramid behind it under a cloudy sky',
      'رأس أبو الهول من الجانب ومن خلفه هرم تحت سماء غائمة',
    ),
    unsplash(
      '1723284618194-e088ba54f60a',
      [1600, 1067],
      'The Sphinx seen from the side, showing the whole length of its body',
      'أبو الهول من الجانب ويظهر جسمه بطوله كاملًا',
    ),
    unsplash(
      '1567616214619-69a17fe6ef9c',
      [1600, 1216],
      'An old photograph of the Sphinx, its head and shoulders rising out of the sand',
      'صورة قديمة لأبو الهول ورأسه وكتفاه بارزة من الرمال',
    ),
    unsplash(
      '1566192091743-5966a6079984',
      [1600, 1067],
      'The face of the Sphinx with a pyramid behind it, under heavy clouds',
      'وجه أبو الهول ومن خلفه هرم تحت سحب كثيفة',
    ),
  ],
  'al-azhar': [
    unsplash(
      '1618224237039-0f55d9f40c1c',
      [1600, 2400],
      'The marble courtyard of al-Azhar Mosque, its arcades, minarets and dome reflected in the polished floor',
      'صحن الجامع الأزهر الرخامي، وأروقته ومآذنه وقبته منعكسة على أرضيته اللامعة',
    ),
    unsplash(
      '1646763143121-1bbf5aaf2f2d',
      [1600, 1067],
      'Carved stone minarets and ribbed domes at al-Azhar against a blue sky with clouds',
      'مآذن حجرية منقوشة وقباب مضلّعة عند الأزهر تحت سماء زرقاء فيها سحب',
    ),
  ],
  citadel: [
    unsplash(
      '1599837399793-8fbc93bde017',
      [1600, 2400],
      'The domes and a slender minaret of the Mosque of Muhammad Ali against a clear blue sky',
      'قباب جامع محمد علي وإحدى مآذنه الرفيعة تحت سماء زرقاء صافية',
    ),
  ],
  'sultan-hassan': [
    unsplash(
      '1601411972811-a77044c3a428',
      [1600, 1067],
      'The mosques of Sultan Hassan and al-Rifai side by side, with the towers of modern Cairo behind them',
      'جامعا السلطان حسن والرفاعي متجاوران ومن خلفهما أبراج القاهرة الحديثة',
    ),
    unsplash(
      '1774425329075-1785ac82550c',
      [1600, 1068],
      'The mosques of Sultan Hassan and al-Rifai seen from above, with the city spreading out behind them',
      'جامعا السلطان حسن والرفاعي من أعلى والمدينة ممتدة من خلفهما',
    ),
  ],
  memphis: [
    unsplash(
      '1703173791428-d4e23329797e',
      [1600, 2400],
      'A tall standing statue of a king on a carved base, among the palms of the open-air museum at Memphis',
      'تمثال واقف طويل لملك على قاعدة منقوشة بين نخيل المتحف المفتوح في ميت رهينة',
    ),
  ],
  'khan-el-khalili': [
    unsplash(
      '1778401835338-ea17f254dd87',
      [1600, 2400],
      'A lane of stalls piled with brassware and souvenirs, seen through a pointed stone gateway',
      'حارة فيها دكاكين مليئة بالنحاسيات والتذكارات تُرى من بوابة حجرية مدببة العقد',
    ),
    unsplash(
      '1638501882499-0dff8183b363',
      [1600, 1067],
      'A bazaar stall hung with coloured lamps and beadwork, with rows of water pipes in front',
      'دكان في السوق تتدلى منه فوانيس ملوّنة وعقود خرز وأمامه صفوف من الشيش',
    ),
  ],
  'tour:alexandria-day': [
    unsplash(
      '1633624646814-3a61ed3e2847',
      [1600, 1067],
      'The Citadel of Qaitbay in Alexandria, with the paved way that leads to its gate',
      'قلعة قايتباي في الإسكندرية والطريق المبلّط المؤدي إلى بوابتها',
    ),
    unsplash(
      '1697546889969-27f7b5be8664',
      [1600, 1200],
      'Fishing boats in Alexandria’s harbour at dusk, with the Citadel of Qaitbay lit behind them',
      'قوارب الصيد في ميناء الإسكندرية وقت الغروب ومن خلفها قلعة قايتباي مضاءة',
    ),
    unsplash(
      '1594808816834-f716b56c4fc6',
      [1600, 1200],
      'A beach on Alexandria’s seafront in low sun, with the towers of Stanley Bridge in the distance',
      'شاطئ على كورنيش الإسكندرية في ضوء الشمس المائلة، وتظهر أبراج كوبري ستانلي من بعيد',
    ),
    unsplash(
      '1652258943679-1516be59461f',
      [1600, 2000],
      'One of the towers of Stanley Bridge in Alexandria, with the sea and the city behind it',
      'أحد أبراج كوبري ستانلي في الإسكندرية ومن خلفه البحر والمدينة',
    ),
    unsplash(
      '1722264221001-211fd811a57a',
      [1600, 844],
      'Stanley Bridge and Alexandria’s seafront seen from the air',
      'كوبري ستانلي وكورنيش الإسكندرية من الجو',
    ),
    unsplash(
      '1583068810414-ebb298234f7b',
      [1600, 2133],
      'The sloping, gridded roof of the Bibliotheca Alexandrina under a bright sky, with palms in silhouette',
      'السقف المائل المقسّم لمكتبة الإسكندرية تحت سماء ساطعة ونخيل يظهر ظلًّا',
    ),
  ],
};
