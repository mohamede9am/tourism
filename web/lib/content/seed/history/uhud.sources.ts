import type { SourceLink } from '../../types';

/** The sources of the story of Uhud. Read on 2026-12-23. Where they disagree, the story says so. */
export const WIKIPEDIA_UHUD: SourceLink = {
  label:
    'Wikipedia: Battle of Uhud (the date, the two forces, the archers and their order, the course of the day, the losses, what followed, the Qur’an references, how historians judge it)',
  labelAr:
    'ويكيبيديا: غزوة أحد (التاريخ، القوتان، الرماة وما أُمروا به، سير اليوم، الخسائر، ما تلاه، مواضع ذكرها في القرآن، رأي المؤرخين)',
  url: 'https://en.wikipedia.org/wiki/Battle_of_Uhud',
};
const ALUKAH_UHUD: SourceLink = {
  label:
    'Alukah, Dr Muhammad Munir al-Janbaz: the events of the Battle of Uhud (7 Shawwal of year 3, the numbers, the archers, the Prophet’s wounds, the seventy)',
  labelAr:
    'شبكة الألوكة، د. محمد منير الجنباز: أحداث غزوة أحد (7 شوال سنة 3، الأعداد، الرماة، إصابة النبي صلى الله عليه وسلم، السبعون)',
  url: 'https://www.alukah.net/culture/0/111496/%d8%a3%d8%ad%d8%af%d8%a7%d8%ab-%d8%ba%d8%b2%d9%88%d8%a9-%d8%a3%d8%ad%d8%af/',
};
const HISTORY_OF_WAR_UHUD: SourceLink = {
  label: 'History of War: Battle of Mount Uhud, 23 March 625 (the force Quraysh sent; Khalid ibn al-Walid)',
  labelAr: 'موقع History of War: معركة جبل أحد، 23 مارس 625 (القوة التي أرسلتها قريش؛ خالد بن الوليد)',
  url: 'https://www.historyofwar.org/articles/battles_mount_uhud.html',
};

export const UHUD_SOURCES: readonly SourceLink[] = [WIKIPEDIA_UHUD, ALUKAH_UHUD, HISTORY_OF_WAR_UHUD];
