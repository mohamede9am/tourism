import type { SourceLink } from '../../types';

/** The sources of the story of Badr. Read on 2026-12-23. Where they disagree, the story says so. */
const NATGEO_BADR: SourceLink = {
  label:
    'National Geographic Education: Battle of Badr (13 March 624; the first large-scale confrontation; Mecca six years later)',
  labelAr: 'ناشيونال جيوغرافيك التعليمية: غزوة بدر (13 مارس 624؛ أول مواجهة كبيرة؛ مكة بعد ست سنوات)',
  url: 'https://education.nationalgeographic.org/resource/battle-badr',
};
export const WIKIPEDIA_BADR: SourceLink = {
  label:
    'Wikipedia: Battle of Badr (the two forces and how the accounts differ, the council, the duels, the losses, the Qur’an references, the coordinates of Badr)',
  labelAr:
    'ويكيبيديا: غزوة بدر (القوتان واختلاف الروايات، المشورة، المبارزات، الخسائر، مواضع ذكرها في القرآن، إحداثيات بدر)',
  url: 'https://en.wikipedia.org/wiki/Battle_of_Badr',
};
const KHALEEJ_BADR: SourceLink = {
  label:
    'Khaleej Times: Battle of Badr, the first of the great battles of Islam (south-west of Medina, on the caravan route)',
  labelAr: 'خليج تايمز: غزوة بدر، أولى معارك الإسلام الكبرى (جنوب غرب المدينة، على طريق القوافل)',
  url: 'https://www.khaleejtimes.com/uae/battle-of-badr-the-first-of-the-great-battles-of-islam?amp=1',
};

export const BADR_SOURCES: readonly SourceLink[] = [NATGEO_BADR, WIKIPEDIA_BADR, KHALEEJ_BADR];
