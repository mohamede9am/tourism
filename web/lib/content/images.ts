import type { SectionCode } from '@siyaha/seo-core';
import selfHosted from './generated/images.json';

/**
 * A photograph of a place. Every photo here may be used without naming its author or its source: it is either under
 * the Unsplash licence or in the public domain. A photo whose licence asks for credit (CC BY and the like) does not
 * belong in this file, because the pages print no credit. `alt` says what is in the picture and nothing the picture
 * does not show: each one was looked at before it was described.
 */
export interface Photo {
  /** Where the file comes from. Kept for our own records; it is not shown on the site. */
  readonly source: 'unsplash' | 'commons';
  /** The Unsplash photo id (the part after `photo-`), or the file's name on Wikimedia Commons. */
  readonly file: string;
  readonly width: number;
  readonly height: number;
  /** Written in English and Arabic; another section shows the English until its own is written. */
  readonly alt: { readonly en: string; readonly ar: string };
}

type Size = readonly [width: number, height: number];

const from =
  (source: Photo['source']) =>
  (file: string, size: Size, ...[en, ar]: readonly [en: string, ar: string]): Photo => ({
    source,
    file,
    width: size[0],
    height: size[1],
    alt: { en, ar },
  });

const unsplash = from('unsplash');
/** Public-domain files only. */
const commons = from('commons');

/** Photos by place id, the first one being the place's lead picture. A place with no checked photo has no entry. */
const PHOTOS: Readonly<Record<string, readonly Photo[]>> = {
  'giza-pyramids': [
    unsplash(
      '1600520611035-84157ad4084d',
      [1600, 900],
      'The three pyramids of Giza and the small queens’ pyramids across the desert',
      'أهرامات الجيزة الثلاثة وأهرامات الملكات الصغيرة عبر الصحراء',
    ),
    unsplash(
      '1503177119275-0aa32b3a9368',
      [1500, 1000],
      'Khafre’s pyramid from below, with horses standing at its base',
      'هرم خفرع من أسفل وعند قاعدته خيول',
    ),
    unsplash(
      '1606419598569-be875601708d',
      [1500, 1000],
      'Khafre’s pyramid, the smooth casing still in place near its top',
      'هرم خفرع وكسوته الملساء ما زالت قرب قمته',
    ),
    unsplash(
      '1541769740-098e80269166',
      [1600, 1200],
      'The Giza pyramids from the window of a plane, at the edge of the city',
      'أهرامات الجيزة من نافذة طائرة على حافة المدينة',
    ),
  ],
  sphinx: [
    unsplash(
      '1568322445389-f64ac2515020',
      [1300, 2000],
      'The Great Sphinx from the front, with a pyramid rising behind it',
      'أبو الهول من الأمام وخلفه أحد الأهرامات',
    ),
  ],
  gem: [
    commons(
      'Grand Egyptian Museum 2025.jpg',
      [4000, 3000],
      'The grand staircase of the Grand Egyptian Museum, lined with statues',
      'الدرج العظيم في المتحف المصري الكبير وعلى جانبيه التماثيل',
    ),
    unsplash(
      '1777189978576-08b21689fcc9',
      [1400, 2100],
      'The colossal statue of Ramesses II standing in the hall of the Grand Egyptian Museum',
      'تمثال رمسيس الثاني الضخم واقفًا في بهو المتحف المصري الكبير',
    ),
    unsplash(
      '1767938072548-112727a13266',
      [1600, 1200],
      'The gold mask of Tutankhamun in its display case',
      'القناع الذهبي لتوت عنخ آمون في خزانة العرض',
    ),
    commons(
      'Grand Egyptian Museum 2025 (70046).jpg',
      [4000, 3000],
      'The entrance hall of the Grand Egyptian Museum',
      'بهو مدخل المتحف المصري الكبير',
    ),
    commons(
      'Grand Egyptian Museum 2025 (67482).jpg',
      [4000, 3000],
      'Three statues in a gallery of the Grand Egyptian Museum',
      'ثلاثة تماثيل في إحدى قاعات المتحف المصري الكبير',
    ),
  ],
  saqqara: [
    unsplash(
      '1632836452136-3b750a1dbbaa',
      [1500, 1000],
      'The Step Pyramid of Djoser at Saqqara, with a wall topped by carved cobras in front',
      'هرم زوسر المدرج في سقارة وأمامه جدار تعلوه حيّات الكوبرا المنحوتة',
    ),
  ],
  citadel: [
    unsplash(
      '1666243811072-11da4cf8be72',
      [1500, 1000],
      'The Muhammad Ali Mosque in the Citadel from its courtyard, with its domes and two slim minarets',
      'جامع محمد علي بالقلعة من صحنه بقبابه ومئذنتيه الرشيقتين',
    ),
  ],
  'sultan-hassan': [
    unsplash(
      '1572252009286-268acec5ca0a',
      [1500, 1000],
      'The mosques of Sultan Hassan and al-Rifa’i side by side, seen from above with Cairo behind',
      'جامعا السلطان حسن والرفاعي متجاوران من أعلى وخلفهما القاهرة',
    ),
  ],
  'ibn-tulun': [
    unsplash(
      '1673123385099-19206ccd5591',
      [1500, 2025],
      'The arcades of the Mosque of Ibn Tulun, seen between two piers of the courtyard',
      'بوائك جامع ابن طولون من بين دعامتين في الصحن',
    ),
  ],
  'al-azhar': [
    unsplash(
      '1760973519064-fc146406c871',
      [1500, 1000],
      'The minarets and dome of Al-Azhar Mosque above its white courtyard',
      'مآذن الجامع الأزهر وقبته فوق صحنه الأبيض',
    ),
  ],
  'khan-el-khalili': [
    unsplash(
      '1710211288826-b7df3ab71588',
      [1600, 963],
      'A stone gateway in Khan el-Khalili, with shops of brass lamps and coloured lanterns on both sides',
      'بوابة حجرية في خان الخليلي وعلى جانبيها محال المصابيح النحاسية والفوانيس الملونة',
    ),
    unsplash(
      '1710211288908-85757461216e',
      [1500, 2000],
      'Coloured glass lanterns and pierced brass lamps lit in a Khan el-Khalili shop',
      'فوانيس زجاجية ملونة ومصابيح نحاسية مخرّمة مضاءة في أحد محال خان الخليلي',
    ),
  ],
};

const HOSTED = new Set(selfHosted as readonly string[]);

/** The widths the pages ask for. Wikimedia Commons serves exactly these as ready thumbnails. */
export const PHOTO_WIDTHS = [500, 960, 1920] as const;
export type PhotoWidth = (typeof PHOTO_WIDTHS)[number];

/** A stable local name for a photo once `pnpm fetch:images` has copied it into `public/images/places`. */
export const hostedName = (file: string, width: PhotoWidth): string =>
  `${file
    .toLowerCase()
    .replace(/\.[a-z]+$/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60)}-${width}.jpg`;

const remoteUrl = (item: Photo, width: PhotoWidth): string =>
  item.source === 'unsplash'
    ? `https://images.unsplash.com/photo-${item.file}?w=${width}&q=75&auto=format&fit=crop`
    : `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(item.file.replace(/ /g, '_'))}?width=${width}`;

/** Our own copy when it exists; until then, the file from where it is published. */
export const photoUrl = (item: Photo, width: PhotoWidth): string =>
  HOSTED.has(item.file) ? `/images/places/${hostedName(item.file, width)}` : remoteUrl(item, width);

export const photosOf = (placeId: string): readonly Photo[] => PHOTOS[placeId] ?? [];
export const leadPhoto = (placeId: string): Photo | undefined => photosOf(placeId)[0];

/** The lead photo of each place that has one, in the order given: the pictures of a tour, a day or an article. */
export const leadPhotos = (placeIds: readonly string[]): readonly { placeId: string; photo: Photo }[] =>
  placeIds.flatMap((placeId) => {
    const lead = leadPhoto(placeId);
    return lead ? [{ placeId, photo: lead }] : [];
  });

export const allPhotos = (): readonly Photo[] => Object.values(PHOTOS).flat();

/** The photo's description in the page's language. */
export const altOf = (item: Photo, section: SectionCode): string => (section === 'ar' ? item.alt.ar : item.alt.en);
