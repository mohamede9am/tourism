import type { SectionCode } from '@siyaha/seo-core';
import { tripDe } from './german/trip';
import { inLanguage } from './language';
import type { AreaId, Pace } from './trip';

export interface TripCopy {
  readonly title: string;
  readonly intro: string;
  readonly stay: string;
  readonly less: string;
  readonly more: string;
  /** One, two, three to ten, and more: the forms Arabic needs. */
  readonly days: readonly [one: string, two: string, few: string, many: string];
  readonly open: string;
  readonly quick: readonly (readonly [days: number, label: string])[];
  readonly month: string;
  readonly anyMonth: string;
  readonly weather: string;
  readonly cool: string;
  readonly warm: string;
  readonly hot: string;
  readonly source: string;
  readonly places: string;
  readonly areas: Readonly<Record<AreaId, string>>;
  readonly all: string;
  readonly none: string;
  readonly pace: string;
  readonly paces: Readonly<Record<Pace, readonly [name: string, note: string]>>;
  readonly plan: string;
  readonly empty: string;
  readonly needs: string;
  readonly free: string;
  readonly short: string;
  readonly fits: string;
  readonly stretch: string;
  readonly anyOrder: string;
  readonly and: string;
  readonly wholeDay: string;
  readonly inside: string;
  /** One, two, three to ten, and anything else. */
  readonly hours: readonly [one: string, two: string, few: string, other: string];
  readonly freeDay: string;
  readonly freeNote: string;
  readonly map: string;
  readonly mapNote: string;
  readonly nile: string;
  readonly comma: string;
  /** Between a whole and its half: 5.5 or 5,5. */
  readonly point: string;
  /** What the request form calls a trip that comes from here. */
  readonly subject: string;
  readonly addPlace: string;
  readonly yoursTitle: string;
  readonly yoursText: string;
  readonly yoursTextOpen: string;
  readonly yoursOpen: string;
  readonly send: string;
  readonly sendNote: string;
}

const EN: TripCopy = {
  title: 'Build your own trip',
  intro:
    'Stay as long as you like and tap what you want to see. We group what sits close together; you decide the rest.',
  stay: 'How long are you staying?',
  less: 'One day less',
  more: 'One day more',
  days: ['{n} day', '{n} days', '{n} days', '{n} days'],
  open: 'Not decided yet',
  quick: [
    [3, 'Long weekend'],
    [7, 'A week'],
    [14, 'Two weeks'],
  ],
  month: 'When?',
  anyMonth: 'Any month',
  weather: '{low} to {high} °C on an average day.',
  cool: 'Comfortable for a full day outdoors.',
  warm: 'Warm. Early starts are nicer.',
  hot: 'Hot. Mornings outdoors, museums after lunch.',
  source: 'Averages for 1981–2010',
  places: 'What do you want to see?',
  areas: {
    giza: 'Giza',
    south: 'The older pyramids',
    'old-city': 'The old city',
    museums: 'City museums',
    alexandria: 'Out of Cairo',
  },
  all: 'Select all',
  none: 'Clear',
  pace: 'At what pace?',
  paces: {
    calm: ['Easy', 'one big site a day'],
    balanced: ['Balanced', 'a full but unhurried day'],
    full: ['Packed', 'as much as a day holds'],
  },
  plan: 'Your trip so far',
  empty: 'Tap a place and your trip starts to take shape here.',
  needs: 'Your places fill about {days}.',
  free: 'That leaves {days} free.',
  short: 'You have {stay}. Add days, pick up the pace, or let a place go.',
  fits: 'It fits your stay exactly.',
  stretch: 'Stay {days}',
  anyOrder: 'Take these days in any order.',
  and: ' and ',
  wholeDay: 'a whole day, there and back',
  inside: 'about {hours} inside the places',
  hours: ['an hour', '2 hours', '{n} hours', '{n} hours'],
  freeDay: '{days} free',
  freeNote: 'Rest, wander, or add another place.',
  map: 'Your places on a sketch of the city',
  mapNote: 'A sketch: the places are where they are, the river is simplified.',
  nile: 'The Nile',
  comma: ', ',
  point: '.',
  subject: 'A trip I built on the site',
  addPlace: 'Add it to your trip',
  yoursTitle: 'A start. The rest is yours.',
  yoursText: 'Open it in the trip builder with these places already in, then add, drop or stay longer.',
  yoursTextOpen: 'Say how long you are staying, tap the places you like, and see how they fall into days.',
  yoursOpen: 'Make it your trip',
  send: 'Get a price for this trip',
  sendNote: 'Nothing is booked. We reply with a plan and a price in US dollars, and you can change anything.',
};

const AR: TripCopy = {
  title: 'صمّم رحلتك بنفسك',
  intro: 'ابقَ كما تشاء واختر ما تحب أن تراه. نحن نجمع الأماكن القريبة من بعضها، والباقي قرارك.',
  stay: 'كم ستبقى؟',
  less: 'أنقص يومًا',
  more: 'زِد يومًا',
  days: ['يوم واحد', 'يومان', '{n} أيام', '{n} يومًا'],
  open: 'لم أقرر بعد',
  quick: [
    [3, 'عطلة قصيرة'],
    [7, 'أسبوع'],
    [14, 'أسبوعان'],
  ],
  month: 'متى؟',
  anyMonth: 'أي شهر',
  weather: 'من {low} إلى {high} درجة مئوية في اليوم العادي.',
  cool: 'جو مريح ليوم كامل في الهواء الطلق.',
  warm: 'دافئ، والبداية المبكرة ألطف.',
  hot: 'حار: الأماكن المفتوحة صباحًا والمتاحف بعد الغداء.',
  source: 'متوسطات 1981–2010',
  places: 'ماذا تحب أن ترى؟',
  areas: {
    giza: 'الجيزة',
    south: 'الأهرامات الأقدم',
    'old-city': 'المدينة القديمة',
    museums: 'متاحف المدينة',
    alexandria: 'خارج القاهرة',
  },
  all: 'اختر الكل',
  none: 'إلغاء',
  pace: 'بأي إيقاع؟',
  paces: {
    calm: ['هادئ', 'مكان كبير واحد في اليوم'],
    balanced: ['متوازن', 'يوم ممتلئ دون عجلة'],
    full: ['مكثف', 'أقصى ما يسعه اليوم'],
  },
  plan: 'رحلتك حتى الآن',
  empty: 'اختر مكانًا وستبدأ رحلتك في التشكّل هنا.',
  needs: 'أماكنك تملأ نحو {days}.',
  free: 'ويبقى لك من الوقت الحر: {days}.',
  short: 'ومدة إقامتك {stay}. زِد أيامك، أو سرّع الإيقاع، أو استغنِ عن مكان.',
  fits: 'وهذا على قدر إقامتك تمامًا.',
  stretch: 'اجعلها {days}',
  anyOrder: 'رتّب هذه الأيام كما تحب.',
  and: ' و',
  wholeDay: 'يوم كامل ذهابًا وعودة',
  inside: 'نحو {hours} داخل الأماكن',
  hours: ['ساعة', 'ساعتين', '{n} ساعات', '{n} ساعة'],
  freeDay: 'وقت حر: {days}',
  freeNote: 'استرح، أو تجوّل، أو أضف مكانًا آخر.',
  map: 'أماكنك على رسم للمدينة',
  mapNote: 'رسم تقريبي: الأماكن في مواقعها، ومجرى النهر مبسّط.',
  nile: 'النيل',
  comma: '، ',
  point: '.',
  subject: 'رحلة صممتها على الموقع',
  addPlace: 'أضفه إلى رحلتك',
  yoursTitle: 'هذه بداية، والباقي لك',
  yoursText: 'افتحها في مصمم الرحلة وهذه الأماكن جاهزة فيها، ثم أضف أو احذف أو أطل إقامتك.',
  yoursTextOpen: 'حدد مدة إقامتك واختر الأماكن التي تحبها، وشاهد كيف تتوزع على أيامك.',
  yoursOpen: 'اجعلها رحلتك',
  send: 'اطلب سعر هذه الرحلة',
  sendNote: 'هذا ليس حجزًا. نرد عليك بخطة وسعر بالدولار الأمريكي، ويمكنك تغيير أي شيء.',
};

export const tripCopy = (section: SectionCode): TripCopy => inLanguage(section, { en: EN, ar: AR, de: tripDe });

export const fillIn = (template: string, values: Readonly<Record<string, string | number>>): string =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) => String(values[key] ?? ''));

export const hoursText = (copy: TripCopy, n: number): string => {
  const [one, two, few, other] = copy.hours;
  if (n === 1) return one;
  if (n === 2) return two;
  return fillIn(n >= 3 && n <= 10 ? few : other, { n: String(n).replace('.', copy.point) });
};

export const daysText = (copy: TripCopy, n: number): string => {
  const [one, two, few, many] = copy.days;
  const form = n === 1 ? one : n === 2 ? two : n <= 10 ? few : many;
  return fillIn(form, { n });
};
