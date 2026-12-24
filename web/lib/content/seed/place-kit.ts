import type { ArticleSection, SourceLink } from '../types';

/**
 * The long text of a place page: what a visitor sees there, how tickets and hours work, and the questions people
 * search for. Every number, date and name is covered by a source in the page's own list. Opening hours are given
 * with the day they were read; ticket prices are not copied, because the official ones are not in US dollars and
 * they change: the page links to the official list instead.
 */
export interface PlaceText {
  readonly title: string;
  /** The opening paragraphs, before the first heading. */
  readonly body: readonly string[];
  readonly facts: readonly (readonly [label: string, value: string])[];
  readonly sections: readonly ArticleSection[];
  readonly faq: readonly (readonly [question: string, answer: string])[];
}

export interface PlacePage {
  readonly sources: readonly SourceLink[];
  /** Set when the page gives opening hours: the day they were read, and who publishes them. */
  readonly verified?: {
    readonly at: string;
    readonly source: string;
    readonly sourceAr: string;
    readonly sourceDe: string;
  };
  readonly en: PlaceText;
  readonly ar: PlaceText;
}

export const src = (label: string, labelAr: string, url: string): SourceLink => ({ label, labelAr, url });

/** The day the official pages for hours and tickets were read. */
export const CHECKED = '2026-12-23';

export const BY_MINISTRY = {
  at: CHECKED,
  source: 'Ministry of Tourism and Antiquities',
  sourceAr: 'وزارة السياحة والآثار',
  sourceDe: 'Ministerium für Tourismus und Altertümer',
} as const;

export const UNESCO_MEMPHIS = src(
  'UNESCO World Heritage Centre: Memphis and its Necropolis, the Pyramid Fields from Giza to Dahshur (listed 1979)',
  'مركز التراث العالمي باليونسكو: ممفيس ومقبرتها، حقول الأهرامات من الجيزة إلى دهشور (سُجلت عام 1979)',
  'https://whc.unesco.org/en/list/86',
);

export const MINISTRY_GIZA = src(
  'Ministry of Tourism and Antiquities: Giza Plateau (opening hours, what the area ticket covers, today’s prices)',
  'وزارة السياحة والآثار: هضبة الجيزة (المواعيد، وما تشمله تذكرة المنطقة، والأسعار الحالية)',
  'https://egymonuments.gov.eg/en/archaeological-sites/giza-plateau',
);

export const MINISTRY_GREAT_PYRAMID = src(
  'Ministry of Tourism and Antiquities: The Great Pyramid (original height, chambers, the boat pits, its own ticket)',
  'وزارة السياحة والآثار: الهرم الأكبر (الارتفاع الأصلي، الحجرات، حفر المراكب، وتذكرته الخاصة)',
  'https://egymonuments.gov.eg/en/monuments/the-great-pyramid',
);

export const MINISTRY_SAQQARA = src(
  'Ministry of Tourism and Antiquities: Saqqara (what is on the site, opening hours, tickets and today’s prices)',
  'وزارة السياحة والآثار: سقارة (ما في الموقع، المواعيد، التذاكر والأسعار الحالية)',
  'https://egymonuments.gov.eg/en/archaeological-sites/saqqara',
);

export const MINISTRY_SERAPEUM = src(
  'Ministry of Tourism and Antiquities: Serapeum (the Apis bulls, Ptah and Memphis)',
  'وزارة السياحة والآثار: السرابيوم (عجول أبيس، والإله بتاح وممفيس)',
  'https://egymonuments.gov.eg/monuments/serapeum/',
);
