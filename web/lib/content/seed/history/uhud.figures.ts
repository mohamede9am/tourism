import type { Infographic } from '../../types';

interface MapWords {
  readonly title: string;
  readonly caption: string;
  /** Medina, Badr and Mecca: the name of each and the line written under the map for it. */
  readonly places: readonly [medina: [string, string], badr: [string, string], mecca: [string, string]];
}

/** Mecca, Badr and Medina where they are. Mount Uhud is at Medina's northern edge, too near to draw apart. */
const map = ({ title, caption, places }: MapWords): Infographic => ({
  type: 'map',
  title,
  caption,
  items: [
    { label: places[0][0], note: places[0][1], lat: 24.47, lng: 39.61 },
    { label: places[1][0], note: places[1][1], lat: 23.733, lng: 38.767 },
    { label: places[2][0], note: places[2][1], lat: 21.42, lng: 39.83 },
  ],
  routes: [{ from: 2, to: 0 }],
});

/** The three figures of the story of Uhud, in each language: the map, the two sides, and how the day turned. */
export const UHUD_FIGURES: Record<'en' | 'ar', Record<'map' | 'sides' | 'day', Infographic>> = {
  en: {
    map: map({
      title: 'Quraysh marched from Mecca to the edge of Medina',
      caption:
        'A straight-line distance, worked out from the coordinates of the two cities. The road of the time was longer.',
      places: [
        ['Medina', 'Mount Uhud stands just north of the city'],
        ['Badr', 'Where the two sides had met a year earlier'],
        ['Mecca', 'Quraysh set out from here'],
      ],
    }),
    sides: {
      type: 'table',
      title: 'The two sides at Uhud, as the sources give them',
      columns: ['', 'The Muslims', 'Quraysh'],
      rows: [
        ['Set out', 'About 1,000', 'About 3,000'],
        ['Turned back before the battle', '300', '–'],
        ['On the field', 'About 700', 'About 3,000'],
        ['Archers on the hill', '50', '–'],
        ['Horsemen', '4, in one count', '100, in one count'],
        ['Killed', 'About 70 (62 to 75)', '22 to 35'],
      ],
    },
    day: {
      type: 'steps',
      title: 'How the day turned, in five steps',
      items: [
        { title: 'The lines meet', text: 'The Muslims push Quraysh back, and its standard-bearers fall.' },
        { title: 'The first charge fails', text: 'The fifty archers drive off Khalid ibn al-Walid’s horsemen.' },
        { title: 'The hill is left', text: 'Most of the archers go down to the spoils; a few stay at their post.' },
        {
          title: 'The charge from behind',
          text: 'Khalid takes the hill and strikes the Muslims in the rear, and Quraysh turns back to fight.',
        },
        { title: 'Up the mountain', text: 'The Muslims withdraw up the slope of Uhud, and the fighting stops.' },
      ],
    },
  },
  ar: {
    map: map({
      title: 'سارت قريش من مكة إلى طرف المدينة',
      caption: 'المسافة بخط مستقيم، محسوبة من إحداثيات المدينتين. وطريق ذلك الزمان كان أطول.',
      places: [
        ['المدينة', 'جبل أحد شمال المدينة مباشرة'],
        ['بدر', 'حيث التقى الفريقان قبل عام'],
        ['مكة', 'منها خرجت قريش'],
      ],
    }),
    sides: {
      type: 'table',
      title: 'الفريقان في أحد كما تذكرهما المصادر',
      columns: ['', 'المسلمون', 'قريش'],
      rows: [
        ['من خرجوا', 'نحو 1000', 'نحو 3000'],
        ['من رجعوا قبل المعركة', '300', '–'],
        ['من حضروا القتال', 'نحو 700', 'نحو 3000'],
        ['الرماة على الجبل', '50', '–'],
        ['الفرسان', '4 في إحدى الروايات', '100 في إحدى الروايات'],
        ['القتلى', 'نحو 70 (من 62 إلى 75)', 'من 22 إلى 35'],
      ],
    },
    day: {
      type: 'steps',
      title: 'كيف انقلب اليوم، في خمس خطوات',
      items: [
        { title: 'التقاء الصفين', text: 'يدفع المسلمون قريشًا إلى الوراء ويسقط حملة لوائها.' },
        { title: 'فشل الهجمة الأولى', text: 'يردّ الرماة الخمسون خيل خالد بن الوليد.' },
        { title: 'ترك الجبل', text: 'ينزل أكثر الرماة إلى الغنائم ويثبت قليل منهم في مكانهم.' },
        { title: 'الهجوم من الخلف', text: 'يأخذ خالد الجبل ويضرب المسلمين من خلفهم، وتعود قريش إلى القتال.' },
        { title: 'إلى الجبل', text: 'ينحاز المسلمون إلى سفح أحد ويتوقف القتال.' },
      ],
    },
  },
};
