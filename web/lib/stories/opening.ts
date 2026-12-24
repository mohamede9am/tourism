import { openingDe } from '../german/opening';
import { inLanguage, type Language } from '../language';

/** A stop of the opening: a time, a place, one line, and the places or the article it opens. */
export interface OpeningStop {
  readonly id: 'giza' | 'babylon' | 'minarets';
  readonly when: string;
  readonly title: string;
  readonly text: string;
  readonly placeIds: readonly string[];
}

export interface OpeningText {
  readonly name: string;
  readonly skip: string;
  readonly scroll: string;
  readonly loading: string;
  readonly build: string;
  readonly start: string;
  readonly stops: readonly OpeningStop[];
  readonly today: { readonly when: string; readonly title: string; readonly text: string };
}

/**
 * The words of the home page's opening. Each date is one the site's own articles give with its source: the pyramids'
 * and Khufu's height in "How were the pyramids built?", the fortress in "Coptic Cairo", Ibn Tulun and the Citadel in
 * "Historic Cairo".
 */
const OPENING: Readonly<Record<Language, OpeningText>> = {
  en: {
    name: 'Cairo along the Nile, from the pyramids to today',
    skip: 'Skip to the trip builder',
    scroll: 'Scroll to sail through time',
    loading: 'Opening the site',
    build: 'Build your trip',
    start: 'Start',
    stops: [
      {
        id: 'giza',
        when: '26th century BC',
        title: 'Giza',
        text: 'Khufu’s pyramid rises to about 147 metres.',
        placeIds: ['giza-pyramids', 'sphinx'],
      },
      {
        id: 'babylon',
        when: 'Roman Egypt',
        title: 'Babylon',
        text: 'A river fortress. Churches, a museum and a synagogue stand in and around its walls.',
        placeIds: ['babylon-fortress', 'hanging-church'],
      },
      {
        id: 'minarets',
        when: '876 to 1176',
        title: 'City of minarets',
        text: 'Ibn Tulun’s spiral minaret, then the Citadel that Salah al-Din began.',
        placeIds: ['ibn-tulun', 'citadel'],
      },
    ],
    today: {
      when: 'Today',
      title: 'All of it, in one city',
      text: 'How long you stay and where you start is up to you.',
    },
  },
  ar: {
    name: 'القاهرة على ضفة النيل، من الأهرامات إلى اليوم',
    skip: 'تخطَّ إلى تصميم الرحلة',
    scroll: 'مرّر لتبحر عبر الزمن',
    loading: 'جارٍ فتح الموقع',
    build: 'صمّم رحلتك',
    start: 'البداية',
    stops: [
      {
        id: 'giza',
        when: 'القرن 26 قبل الميلاد',
        title: 'الجيزة',
        text: 'يرتفع هرم خوفو إلى نحو 147 مترًا.',
        placeIds: ['giza-pyramids', 'sphinx'],
      },
      {
        id: 'babylon',
        when: 'العصر الروماني',
        title: 'حصن بابليون',
        text: 'قلعة على النهر، داخل أسوارها وحولها كنائس ومتحف ومعبد يهودي.',
        placeIds: ['babylon-fortress', 'hanging-church'],
      },
      {
        id: 'minarets',
        when: 'من 876 إلى 1176',
        title: 'مدينة المآذن',
        text: 'مئذنة ابن طولون الحلزونية، ثم القلعة التي بدأها صلاح الدين.',
        placeIds: ['ibn-tulun', 'citadel'],
      },
    ],
    today: {
      when: 'اليوم',
      title: 'كلها في مدينة واحدة',
      text: 'كم تبقى ومن أين تبدأ؟ القرار لك.',
    },
  },
  de: openingDe,
};

export const openingText = (section: string): OpeningText => inLanguage(section, OPENING);
