import type { SourceLink } from '../../types';
import { ARCHNET_CITADEL, CAIRO_GOV_CITADEL } from './sources';

/** The sources of the story of Salah al-Din. Read on 2026-12-23. */
const BRITANNICA: SourceLink = {
  label: 'Encyclopaedia Britannica: Saladin, summary (birth and death, the end of the Fatimid caliphate, Jerusalem)',
  labelAr: 'الموسوعة البريطانية: صلاح الدين، ملخص (المولد والوفاة، نهاية الخلافة الفاطمية، القدس)',
  url: 'https://eb.com/summary/Saladin',
};
const WHE: SourceLink = {
  label: 'World History Encyclopedia: Saladin (Syria, Hattin and its numbers, the Third Crusade, what he left)',
  labelAr: 'موسوعة تاريخ العالم: صلاح الدين (الشام، حطين وأعدادها، الحملة الصليبية الثالثة، ما تركه)',
  url: 'https://worldhistory.org/Saladin',
};
const WHE_TIMELINE: SourceLink = {
  label: 'World History Encyclopedia: Saladin timeline (1174 to 1187, year by year)',
  labelAr: 'موسوعة تاريخ العالم: الخط الزمني لصلاح الدين (من 1174 إلى 1187 سنة بسنة)',
  url: 'https://www.worldhistory.org/timeline/Saladin/',
};
const HISTORY_COM: SourceLink = {
  label: 'History.com: Saladin (Hattin on 4 July 1187, Jerusalem on 2 October 1187, Yemen and the Red Sea)',
  labelAr: 'History.com: صلاح الدين (حطين في 4 يوليو 1187، القدس في 2 أكتوبر 1187، اليمن والبحر الأحمر)',
  url: 'https://www.history.com/articles/saladin',
};
const LIVE_SCIENCE_SALADIN: SourceLink = {
  label: 'Live Science: Saladin (the Friday prayer of 10 September 1171; the Ayyubid dynasty, 1171–1260)',
  labelAr: 'لايف ساينس: صلاح الدين (خطبة الجمعة في 10 سبتمبر 1171؛ الدولة الأيوبية 1171–1260)',
  url: 'https://livescience.com/saladin',
};
const MINISTRY_CITADEL: SourceLink = {
  label: 'Ministry of Tourism and Antiquities: Cairo Citadel (ordered in 1176, completed under al-Kamil)',
  labelAr: 'وزارة السياحة والآثار: قلعة القاهرة (الأمر ببنائها عام 1176 واكتمالها في عهد الكامل)',
  url: 'https://egymonuments.gov.eg/archaeological-sites/cairo-citadel/',
};
const WIKIPEDIA_SALADIN: SourceLink = {
  label: 'Wikipedia: Saladin (his burial at the Umayyad Mosque in Damascus)',
  labelAr: 'ويكيبيديا: صلاح الدين (دفنه عند الجامع الأموي في دمشق)',
  url: 'https://en.wikipedia.org/wiki/Saladin',
};
export const SALAH_AL_DIN_SOURCES: readonly SourceLink[] = [
  BRITANNICA,
  WHE,
  WHE_TIMELINE,
  HISTORY_COM,
  LIVE_SCIENCE_SALADIN,
  MINISTRY_CITADEL,
  CAIRO_GOV_CITADEL,
  ARCHNET_CITADEL,
  WIKIPEDIA_SALADIN,
];
