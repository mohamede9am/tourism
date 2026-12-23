import type { SourceLink } from '../../types';
import { WIKIPEDIA_BADR } from './badr.sources';
import { WIKIPEDIA_UHUD } from './uhud.sources';

/** The sources of the page that lists the Prophet's battles in order. Read on 2026-12-23. */
const ISLAMQA_COUNT: SourceLink = {
  label:
    'IslamQA, answer 305386 (9 October 2019): the number of the Prophet’s battles (the counts and who gives each, ghazwa and sariyya, Ibn Ishaq’s list, the nine with fighting, the first and the last)',
  labelAr:
    'الإسلام سؤال وجواب، الجواب 305386 (9 أكتوبر 2019): عدد غزوات الرسول صلى الله عليه وسلم (الأقوال وأصحابها، الغزوة والسرية، ترتيب ابن إسحاق، التسع التي وقع فيها قتال، أولها وآخرها)',
  url: 'https://islamqa.info/ar/answers/305386',
};
const MAWDOO3_DATES: SourceLink = {
  label:
    'Mawdoo3: the dates of the Prophet’s battles (the 27 with the Hijri month and year of each, after Wahid Abd al-Salam Bali on Alukah)',
  labelAr:
    'موضوع: تاريخ غزوات الرسول (الغزوات السبع والعشرون وشهر كل منها وسنتها، نقلًا عن وحيد عبد السلام بالي في شبكة الألوكة)',
  url: 'https://mawdoo3.com/%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE_%D8%BA%D8%B2%D9%88%D8%A7%D8%AA_%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84',
};
const MAWDOO3_SEVEN: SourceLink = {
  label: 'Mawdoo3: the battles in order (the seven greatest; the two years given for the Trench)',
  labelAr: 'موضوع: تاريخ الغزوات بالترتيب (الغزوات السبع الكبرى؛ القولان في سنة الخندق)',
  url: 'https://mawdoo3.com/%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE_%D8%A7%D9%84%D8%BA%D8%B2%D9%88%D8%A7%D8%AA_%D8%A8%D8%A7%D9%84%D8%AA%D8%B1%D8%AA%D9%8A%D8%A8',
};
const WIKISOURCE_COUNT: SourceLink = {
  label:
    'Wikisource, “Our master Muhammad”: the number of battles and expeditions (al-Tabari on why some count 26 and some 27)',
  labelAr:
    'ويكي مصدر، كتاب «سيدنا محمد صلى الله عليه وسلم»: عدد الغزوات والبعوث (قول الطبري في سبب عدّها ستًّا وعشرين أو سبعًا وعشرين)',
  url: 'https://ar.wikisource.org/wiki/%D8%B3%D9%8A%D8%AF%D9%86%D8%A7_%D9%85%D8%AD%D9%85%D8%AF_%D8%B5%D9%84%D9%89_%D8%A7%D9%84%D9%84%D9%87_%D8%B9%D9%84%D9%8A%D9%87_%D9%88%D8%B3%D9%84%D9%85/%D8%B9%D8%AF%D8%AF_%D8%A7%D9%84%D8%BA%D8%B2%D9%88%D8%A7%D8%AA_%D9%88%D8%A7%D9%84%D8%A8%D8%B9%D9%88%D8%AB',
};
const WIKIPEDIA_LIST: SourceLink = {
  label:
    'Wikipedia: List of expeditions of Muhammad (the dates in the common calendar, after Montgomery Watt’s chronology; how the early sources differ)',
  labelAr:
    'ويكيبيديا: قائمة الغزوات والسرايا (التواريخ الميلادية بحسب تأريخ مونتغمري وات؛ اختلاف المصادر القديمة في التواريخ)',
  url: 'https://en.wikipedia.org/wiki/List_of_expeditions_of_Muhammad',
};
const WIKIPEDIA_KHAYBAR: SourceLink = {
  label: 'Wikipedia: Khaybar (an oasis some 153 km north of Medina; its coordinates)',
  labelAr: 'ويكيبيديا: خيبر (واحة على بعد نحو 153 كم شمال المدينة المنورة؛ إحداثياتها)',
  url: 'https://en.wikipedia.org/wiki/Khaybar',
};
const WIKIPEDIA_TABUK: SourceLink = {
  label: 'Wikipedia: Tabuk (in north-western Saudi Arabia, close to the border with Jordan; its coordinates)',
  labelAr: 'ويكيبيديا: تبوك (شمال غرب المملكة العربية السعودية قرب الحدود مع الأردن؛ إحداثياتها)',
  url: 'https://en.wikipedia.org/wiki/Tabuk,_Saudi_Arabia',
};

export const GHAZAWAT_SOURCES: readonly SourceLink[] = [
  ISLAMQA_COUNT,
  MAWDOO3_DATES,
  MAWDOO3_SEVEN,
  WIKISOURCE_COUNT,
  WIKIPEDIA_LIST,
  WIKIPEDIA_KHAYBAR,
  WIKIPEDIA_TABUK,
  WIKIPEDIA_BADR,
  WIKIPEDIA_UHUD,
];
