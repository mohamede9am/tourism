import type { SectionCode } from '@siyaha/seo-core';
import selfHosted from './generated/images.json';

type Licence =
  | 'CC BY 2.0'
  | 'CC BY 3.0'
  | 'CC BY 4.0'
  | 'CC BY-SA 2.0'
  | 'CC BY-SA 3.0'
  | 'CC BY-SA 4.0'
  | 'CC BY 3.0 PL'
  | 'Public domain';

const LICENCE_URLS: Record<Licence, string> = {
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY 3.0 PL': 'https://creativecommons.org/licenses/by/3.0/pl/deed.en',
  'Public domain': 'https://creativecommons.org/publicdomain/mark/1.0/',
};

/**
 * A photograph of a place, from Wikimedia Commons under a free licence. The author and the licence are shown wherever
 * the photo is, which is what those licences ask for. `alt` says what is in the picture and nothing the picture does
 * not show: each one here was looked at before it was described.
 */
export interface Photo {
  /** The file's name on Wikimedia Commons, which is also its identity here. */
  readonly file: string;
  readonly width: number;
  readonly height: number;
  readonly author: string;
  readonly licence: Licence;
  /** Written in English and Arabic; another section shows the English until its own is written. */
  readonly alt: { readonly en: string; readonly ar: string };
}

type Size = readonly [width: number, height: number];
type Credit = readonly [author: string, licence: Licence];
type Alt = readonly [en: string, ar: string];

const photo = (file: string, size: Size, by: Credit) => ({
  alt: (...[en, ar]: Alt): Photo => ({
    file,
    width: size[0],
    height: size[1],
    author: by[0],
    licence: by[1],
    alt: { en, ar },
  }),
});

/** Photos by place id, the first one being the place's lead picture. A place with no checked photo has no entry. */
const PHOTOS: Readonly<Record<string, readonly Photo[]>> = {
  'giza-pyramids': [
    photo('All Gizah Pyramids.jpg', [4372, 2906], ['Ricardo Liberato', 'CC BY-SA 2.0']).alt(
      'The pyramids of Giza seen together from the desert to the south',
      'أهرامات الجيزة مجتمعة من جهة الصحراء جنوبًا',
    ),
    photo('Pyramids of Giza and boat pit.jpg', [3300, 2200], ['kallerna', 'CC BY-SA 3.0']).alt(
      'The stone courses of the Great Pyramid up close, with Khafre’s pyramid behind',
      'مداميك الهرم الأكبر عن قرب وخلفها هرم خفرع',
    ),
  ],
  sphinx: [
    photo('Great Sphinx of Giza (أبو الهول).jpg', [5472, 3648], ['Petar Milošević', 'CC BY-SA 4.0']).alt(
      'The head of the Great Sphinx in profile, with a pyramid behind it',
      'رأس أبو الهول من الجانب وخلفه أحد الأهرامات',
    ),
  ],
  gem: [
    photo('Grand Egyptian Museum 2025.jpg', [4000, 3000], ['Amr F.Nagy', 'Public domain']).alt(
      'The grand staircase of the Grand Egyptian Museum, lined with statues',
      'الدرج العظيم في المتحف المصري الكبير وعلى جانبيه التماثيل',
    ),
    photo('Grand Egyptian Museum 2025 (70046).jpg', [4000, 3000], ['Amr F.Nagy', 'Public domain']).alt(
      'The entrance hall of the Grand Egyptian Museum',
      'بهو مدخل المتحف المصري الكبير',
    ),
    photo('Grand Egyptian Museum 2025 (67482).jpg', [4000, 3000], ['Amr F.Nagy', 'Public domain']).alt(
      'Three statues in a gallery of the Grand Egyptian Museum',
      'ثلاثة تماثيل في إحدى قاعات المتحف المصري الكبير',
    ),
  ],
  saqqara: [
    photo('Saqqara pyramid ver 2.jpg', [3036, 2024], ['Charles J. Sharp', 'CC BY-SA 3.0']).alt(
      'The Step Pyramid of Djoser at Saqqara, with a camel resting in front',
      'هرم زوسر المدرج في سقارة وأمامه جمل',
    ),
    photo('Pyramid of Djoser 2010.jpg', [4272, 2848], ['Wknight94', 'CC BY-SA 3.0']).alt(
      'The six steps of Djoser’s pyramid, with restoration scaffolding at its base in 2010',
      'الدرجات الست لهرم زوسر وعند قاعدته سقالات الترميم عام 2010',
    ),
  ],
  dahshur: [
    photo(
      'Bent Pyramid featuring the original polished limestone outer casing that the pyramids used to have (14616487960).jpg',
      [4288, 2848],
      ['Jorge Láscar', 'CC BY 2.0'],
    ).alt(
      'The Bent Pyramid at Dahshur, its slope changing partway up and much of its smooth casing still in place',
      'الهرم المنحني في دهشور بزاويته المتغيرة وكسوته الملساء الباقية',
    ),
  ],
  memphis: [
    photo('Memphis, Pharaoh Rameses II, Ancient Egypt.jpg', [3072, 2048], ['Vyacheslav Argenberg', 'CC BY 4.0']).alt(
      'The colossal statue of Ramesses II lying in its hall at Memphis, seen from the gallery above',
      'تمثال رمسيس الثاني الضخم ممددًا في قاعته بميت رهينة من الشرفة العلوية',
    ),
  ],
  'egyptian-museum': [
    photo('Egyptian Museum (14795799955).jpg', [4288, 2848], ['Jorge Láscar', 'CC BY 2.0']).alt(
      'The front of the Egyptian Museum in Tahrir',
      'واجهة المتحف المصري بالتحرير',
    ),
  ],
  citadel: [
    photo('Muhammad Ali Mosque, Citadel, Cairo, Egypt3.jpg', [3592, 1997], ['Diego Delso', 'CC BY-SA 3.0']).alt(
      'The courtyard of the Muhammad Ali Mosque in the Citadel, with its ablution fountain and clock tower',
      'صحن جامع محمد علي بالقلعة وفيه الميضأة وبرج الساعة',
    ),
  ],
  'sultan-hassan': [
    photo('Kairo Sultan Hassan Moschee BW 1.jpg', [2661, 2544], ['Berthold Werner', 'CC BY 3.0']).alt(
      'The Mosque of Sultan Hassan from the street, with its dome and two minarets',
      'جامع السلطان حسن من الشارع بقبته ومئذنتيه',
    ),
  ],
  'ibn-tulun': [
    photo('Mosque of Ibn Tulun, Cairo, Egypt9.jpg', [2441, 3586], ['Diego Delso', 'CC BY-SA 3.0']).alt(
      'The spiral minaret of the Mosque of Ibn Tulun, framed by an arch of the courtyard',
      'المئذنة الملوية لجامع ابن طولون من خلال أحد عقود الصحن',
    ),
  ],
  'coptic-museum': [
    photo('Coptic Museum in Cairo.jpg', [4000, 3000], ['Radosław Botev', 'CC BY 3.0 PL']).alt(
      'The carved stone front of the Coptic Museum across its garden court',
      'الواجهة الحجرية المنقوشة للمتحف القبطي من فناء الحديقة',
    ),
  ],
};

const HOSTED = new Set(selfHosted as readonly string[]);
const commonsName = (file: string): string => encodeURIComponent(file.replace(/ /g, '_'));

/** Widths Wikimedia Commons serves as ready thumbnails. Asking for others is refused. */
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

/** Our own copy when it exists; until then, the file as Wikimedia Commons serves it. */
export const photoUrl = (item: Photo, width: PhotoWidth): string =>
  HOSTED.has(item.file)
    ? `/images/places/${hostedName(item.file, width)}`
    : `https://commons.wikimedia.org/wiki/Special:FilePath/${commonsName(item.file)}?width=${width}`;

export const photoPage = (item: Photo): string => `https://commons.wikimedia.org/wiki/File:${commonsName(item.file)}`;
export const licenceUrl = (item: Photo): string => LICENCE_URLS[item.licence];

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
