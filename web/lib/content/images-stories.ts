import { unsplash, type Photo } from './photo-kit';

/**
 * Pictures that belong to an article and to no place the tours visit, filed under `article:` and the article's id, and
 * the pictures of the city's places no tour stops at yet.
 * The stories of Islamic history show places only: no picture here shows a person (docs/content/02-...).
 */
const FELUCCA = unsplash(
  '1719659018185-8a239c35fb4a',
  [1600, 2841],
  'A felucca with a white sail on the Nile in Cairo, with the Cairo Tower behind it',
  'فلوكة بشراع أبيض في نيل القاهرة ومن خلفها برج القاهرة',
);
const TOWER_AT_SUNSET = unsplash(
  '1674724545219-29637e41ae04',
  [1600, 2400],
  'The Cairo Tower against a pink sky at sunset, above the trees and boats of the Nile bank',
  'برج القاهرة تحت سماء وردية وقت الغروب فوق أشجار ضفة النيل ومراكبها',
);
const DOMES_AT_SUNSET = unsplash(
  '1653185105481-c5b316c358f6',
  [1600, 2133],
  'Two domes in silhouette against an orange sky, with the Cairo Tower in the distance',
  'قبتان تظهران ظلًّا تحت سماء برتقالية ومن بعيد برج القاهرة',
);

// The Prophet's Mosque in Medina, for the stories of the series on his battles: the city they set out from.
const GREEN_DOME = unsplash(
  '1646424857576-2a66db82a65c',
  [1600, 2240],
  'The green dome and minarets of the Prophet’s Mosque in Medina',
  'القبة الخضراء ومآذن المسجد النبوي في المدينة المنورة',
);
const DOME_AND_MINARETS = unsplash(
  '1765892272462-bad4a8ba0fb9',
  [1600, 1067],
  'The green dome of the Prophet’s Mosque in Medina between its white minarets, under a clear sky',
  'القبة الخضراء في المسجد النبوي بالمدينة المنورة بين مآذنه البيضاء تحت سماء صافية',
);
const MOSQUE_AND_COURT = unsplash(
  '1605976528013-638e49b6599f',
  [1600, 2133],
  'The Prophet’s Mosque in Medina, its minarets and green dome seen across the courtyard',
  'المسجد النبوي في المدينة المنورة ومآذنه وقبته الخضراء من ساحته',
);

const CITADEL_OVER_ROOFS = unsplash(
  '1758573795553-8dd07e10aae5',
  [1600, 2396],
  'The mosque of Muhammad Ali on the Citadel, above the rooftops of Cairo under a cloudy sky',
  'مسجد محمد علي في القلعة فوق أسطح بيوت القاهرة تحت سماء غائمة',
);
const PARK_FOUNTAINS = unsplash(
  '1693273647335-f4db423cc8ae',
  [1600, 1200],
  'A long pool with fountains in Al-Azhar Park, leading to a stone building with arches and orange umbrellas',
  'حوض طويل بنوافير في حديقة الأزهر ينتهي إلى مبنى حجري بأقواس ومظلات برتقالية',
);

export const STORY_PHOTOS: Readonly<Record<string, readonly Photo[]>> = {
  'al-azhar-park': [PARK_FOUNTAINS],
  'cairo-tower': [TOWER_AT_SUNSET, FELUCCA],
  'article:cairo-layover': [CITADEL_OVER_ROOFS],
  'article:why-cairo-is-here': [FELUCCA],
  'article:things-to-do-in-cairo': [TOWER_AT_SUNSET],
  'article:best-time-to-visit-cairo': [FELUCCA],
  'article:how-many-days-in-cairo': [TOWER_AT_SUNSET],
  'article:is-cairo-safe': [DOMES_AT_SUNSET],
  'article:salah-al-din': [
    unsplash(
      '1614517453351-6c1522fc7a56',
      [1600, 1068],
      'The golden Dome of the Rock among the roofs of the Old City of Jerusalem',
      'قبة الصخرة الذهبية بين أسطح البلدة القديمة في القدس',
    ),
    unsplash(
      '1542317803-0fc679478393',
      [1600, 2400],
      'The grey dome of al-Aqsa Mosque above the stone walls of Jerusalem, behind blurred flowers',
      'القبة الرصاصية للمسجد الأقصى فوق أسوار القدس الحجرية ومن أمامها زهور غير واضحة',
    ),
    unsplash(
      '1562457764-1daac1f3a4e6',
      [1600, 1200],
      'The courtyard of the Umayyad Mosque in Damascus, with its mosaic front and a small domed pavilion',
      'صحن الجامع الأموي في دمشق وواجهته المزخرفة بالفسيفساء وقبة صغيرة في وسطه',
    ),
    unsplash(
      '1562457141-8c1df886f92c',
      [1600, 1200],
      'The arcades of the Umayyad Mosque’s courtyard in Damascus, a small dome raised on columns and a minaret',
      'أروقة صحن الجامع الأموي في دمشق وقبة صغيرة مرفوعة على أعمدة ومئذنة',
    ),
  ],
  'article:battle-of-badr': [GREEN_DOME, DOME_AND_MINARETS],
  'article:battle-of-uhud': [DOME_AND_MINARETS, MOSQUE_AND_COURT],
  'article:prophets-battles-in-order': [MOSQUE_AND_COURT, GREEN_DOME],
};
