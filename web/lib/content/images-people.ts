import { unsplash, type Photo } from './photo-kit';

/**
 * The people of the city: photos of ordinary days, not of our own team, and nothing on the site says otherwise. Each
 * was looked at before it was described, and none is used beside a story of Islamic history (docs/content/02-...).
 */
export const PEOPLE = {
  market: unsplash(
    '1569531955317-390fbbc73f17',
    [1600, 2400],
    'Shoppers in a crowded Cairo market lane under striped awnings, a man in a blue galabeya in front',
    'زحام في زقاق سوق بالقاهرة تحت مظلات مخططة، وفي المقدمة رجل بجلباب أزرق',
  ),
  cameleer: unsplash(
    '1558311728-c3407ad09492',
    [1600, 2240],
    'A smiling man with a walking stick beside a decorated camel at the foot of a pyramid in Giza',
    'رجل مبتسم يحمل عصا بجوار جمل مزيّن عند سفح هرم في الجيزة',
  ),
  rider: unsplash(
    '1678818161436-24f04b4e69b4',
    [1600, 2400],
    'A man smiling on the back of a camel with a bright woven saddle, the city in the haze behind him',
    'رجل يبتسم على ظهر جمل بسرج منسوج ملوّن، والمدينة في الضباب خلفه',
  ),
  weaver: unsplash(
    '1713446535265-890235b6a12d',
    [1600, 1067],
    'A weaver at a wooden loom in a shop hung with patterned rugs',
    'نسّاج يعمل على نول خشبي في محل تملؤه السجاجيد المنقوشة',
  ),
  bridge: unsplash(
    '1601411972741-1042bdb41df2',
    [1600, 1067],
    'Two men talking at the railing of a bridge over the Nile in Cairo',
    'رجلان يتحدثان عند سور كوبري على النيل في القاهرة',
  ),
  morning: unsplash(
    '1538826190883-cae85065dfda',
    [1600, 1105],
    'A man walking down an old Cairo street between closed shops, a minaret at the end of it',
    'رجل يمشي في شارع قديم بالقاهرة بين محال مغلقة وفي آخره مئذنة',
  ),
} as const satisfies Readonly<Record<string, Photo>>;

export type PersonPhotoId = keyof typeof PEOPLE;
export const PEOPLE_PHOTOS: Readonly<Record<string, readonly Photo[]>> = { people: Object.values(PEOPLE) };
