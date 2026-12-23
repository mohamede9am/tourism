import type { Infographic } from '../../types';

interface MapWords {
  readonly title: string;
  readonly caption: string;
  /** Tabuk, Khaybar, Medina, Badr and Mecca, north to south: the name of each and the line written for it. */
  readonly places: readonly [string, string][];
}

/**
 * Five of the places where they are, with Medina at the centre. Khaybar's and Tabuk's coordinates are the ones their
 * Wikipedia pages give; Medina, Badr and Mecca are as in the story of Badr.
 */
const POINTS: readonly (readonly [lat: number, lng: number])[] = [
  [28.397, 36.579],
  [25.699, 39.293],
  [24.47, 39.61],
  [23.733, 38.767],
  [21.42, 39.83],
];

const map = ({ title, caption, places }: MapWords): Infographic => ({
  type: 'map',
  title,
  caption,
  items: places.map(([label, note], index) => ({
    label,
    note,
    lat: POINTS[index]?.[0] ?? 0,
    lng: POINTS[index]?.[1] ?? 0,
  })),
  routes: [
    { from: 2, to: 0 },
    { from: 2, to: 1 },
    { from: 2, to: 3 },
    { from: 2, to: 4 },
  ],
});

/** The figures of the page: who counts how many, the seven great battles with their dates, and where they were. */
export const GHAZAWAT_FIGURES: Record<'en' | 'ar', Record<'counts' | 'seven' | 'map', Infographic>> = {
  en: {
    counts: {
      type: 'stats',
      title: 'How many, by who is counting',
      items: [
        { value: '27', label: 'Ibn Sa‘d, followed by al-Waqidi' },
        { value: '26 or 27', label: 'Ibn Ishaq’s list, by how Khaybar and Wadi al-Qura are counted' },
        { value: '21', label: 'Jabir ibn Abd Allah' },
        { value: '19', label: 'Zayd ibn Arqam, in a report in al-Bukhari' },
      ],
    },
    seven: {
      type: 'table',
      title: 'The seven great battles and their dates',
      columns: ['Battle', 'Hijri month and year', 'Common calendar, after Watt'],
      rows: [
        ['Badr', 'Ramadan, year 2', '13 March 624'],
        ['Uhud', 'Shawwal, year 3', '23 March 625'],
        ['The Trench (al-Ahzab)', 'Shawwal, year 5', 'April 627'],
        ['Khaybar', 'Muharram, year 7', 'May or June 628'],
        ['The opening of Mecca', 'Ramadan, year 8', 'January 630'],
        ['Hunayn', 'Shawwal, year 8', 'January 630'],
        ['Tabuk', 'Rajab, year 9', 'October to December 630'],
      ],
    },
    map: map({
      title: 'Five of the places, with Medina at the centre',
      caption:
        'Straight-line distances, worked out from the coordinates of the places as they are today. The roads of the time were longer.',
      places: [
        ['Tabuk', 'Year 9, the last expedition'],
        ['Khaybar', 'Year 7'],
        ['Medina', 'Uhud is just north of the city'],
        ['Badr', 'Year 2'],
        ['Mecca', 'Opened in year 8'],
      ],
    }),
  },
  ar: {
    counts: {
      type: 'stats',
      title: 'كم غزوة، بحسب من يعدّ',
      items: [
        { value: '27', label: 'ابن سعد، وتبعه الواقدي' },
        { value: '26 أو 27', label: 'ترتيب ابن إسحاق، بحسب عدّ خيبر ووادي القرى' },
        { value: '21', label: 'جابر بن عبد الله رضي الله عنهما' },
        { value: '19', label: 'زيد بن أرقم رضي الله عنه، في رواية عند البخاري' },
      ],
    },
    seven: {
      type: 'table',
      title: 'الغزوات السبع الكبرى وتواريخها',
      columns: ['الغزوة', 'الشهر والسنة الهجرية', 'بالميلادي، بحسب وات'],
      rows: [
        ['بدر', 'رمضان، السنة 2', '13 مارس 624'],
        ['أحد', 'شوال، السنة 3', '23 مارس 625'],
        ['الخندق (الأحزاب)', 'شوال، السنة 5', 'أبريل 627'],
        ['خيبر', 'المحرم، السنة 7', 'مايو أو يونيو 628'],
        ['فتح مكة', 'رمضان، السنة 8', 'يناير 630'],
        ['حنين', 'شوال، السنة 8', 'يناير 630'],
        ['تبوك', 'رجب، السنة 9', 'من أكتوبر إلى ديسمبر 630'],
      ],
    },
    map: map({
      title: 'خمسة من المواضع، والمدينة في الوسط',
      caption: 'المسافات بخط مستقيم، محسوبة من إحداثيات الأماكن كما هي اليوم. وطرق ذلك الزمان كانت أطول.',
      places: [
        ['تبوك', 'السنة 9، آخر الغزوات'],
        ['خيبر', 'السنة 7'],
        ['المدينة', 'أحد شمال المدينة مباشرة'],
        ['بدر', 'السنة 2'],
        ['مكة', 'فُتحت في السنة 8'],
      ],
    }),
  },
};
