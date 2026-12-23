import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { SALAH_AL_DIN_SOURCES as SOURCES } from './salah-al-din.sources';

/**
 * The first story of the series on the people of Islamic history. It is told from encyclopaedias and the official
 * pages on the Citadel; where they give a number, the number is theirs. The pictures are of places, never of people.
 */
export const salahAlDin: Article = {
  id: 'salah-al-din',
  kind: 'history',
  topicIds: ['islamic-figures', 'islamic-cairo-history'],
  attractionIds: ['citadel'],
  primaryTourId: 'old-city',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'salah-al-din-al-ayyubi',
      title: 'Salah al-Din (Saladin): his life, Cairo and Jerusalem',
      description:
        'Who Salah al-Din was, how he came to rule Egypt, what he built in Cairo, and how the battle of Hattin led to Jerusalem in 1187. With dates and sources.',
      answer:
        'Salah al-Din Yusuf ibn Ayyub, known in the West as Saladin, was born in Tikrit in 1137 or 1138 and died in Damascus on 4 March 1193. He ended the Fatimid caliphate in Egypt in 1171, united Egypt and Syria, defeated the Crusaders at Hattin on 4 July 1187 and took Jerusalem that October.',
      sections: [
        {
          heading: 'Who was Salah al-Din?',
          paragraphs: [
            'His full name was Salah al-Din Yusuf ibn Ayyub; Saladin is the form the name took in the West. He was born in 1137 or 1138 in Tikrit, north of Baghdad, into a Kurdish family. His father, Ayyub, gave his name to the dynasty his son would found: the Ayyubids.',
            'He did not start as a ruler. He started as a young officer in the service of his uncle, Shirkuh, a commander for Nur ad-Din, the ruler of Syria.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Fifty-five years from Tikrit to Damascus',
              items: [
                { label: 'Born in Tikrit', period: '1137', note: 'or 1138' },
                { label: 'His uncle Shirkuh takes Egypt', period: '1169' },
                { label: 'He ends the Fatimid caliphate', period: '1171' },
                { label: 'Ruler in his own right; Damascus', period: '1174' },
                { label: 'He orders the Citadel of Cairo', period: '1176' },
                { label: 'Hattin, then Jerusalem', period: '1187' },
                { label: 'Dies in Damascus', period: '1193', note: '4 March' },
              ],
            },
          ],
        },
        {
          heading: 'How did Salah al-Din come to rule Egypt?',
          paragraphs: [
            'Through his uncle. Shirkuh conquered Egypt in 1169, and Salah al-Din then governed it for Nur ad-Din. Egypt at the time was the seat of the Fatimid caliphate, which was Shi‘i.',
            'In 1171 he abolished that caliphate and returned Egypt to Sunni Islam. One day marks the change: at the Friday prayer of 10 September 1171 the name of the caliph in Cairo was replaced by that of the Abbasid caliph in Baghdad. Many historians count the Ayyubid dynasty from that year.',
            'Nur ad-Din died in May 1174, and Salah al-Din became the ruler of Egypt in his own right.',
          ],
        },
        {
          heading: 'What did Salah al-Din build in Cairo?',
          paragraphs: [
            'The Citadel. He ordered a fortress on the Mokattam hills in 1176, to join Cairo and Fustat, the two largest cities of Egypt at the time, and to defend them against the Crusaders. The first building was carried out between 1176 and 1183.',
            'He did not live to see it finished: it was completed under Sultan al-Kamil, who made it the residence of Egypt’s rulers. The northern enclosure still has towers from his time and al-Kamil’s. You can walk it today: [[attraction:citadel|the Cairo Citadel]], and its story in [[article:cairo-citadel-history|seven centuries on one hill]].',
          ],
        },
        {
          heading: 'How did he unite Egypt and Syria?',
          paragraphs: [
            'City by city, and it took more than ten years. He took Damascus in 1174, Aleppo in May 1183 and Mosul by 1185. His forces also took Yemen, which gave him control of the Red Sea. The caliph in Baghdad recognised him as governor of Egypt, Syria and Yemen.',
            'It was not a straight line. He survived two attempts on his life, in 1175 and 1176, and on 25 November 1177 he was defeated at Montgisard by the army of Baldwin IV of Jerusalem.',
          ],
        },
        {
          heading: 'What happened at the battle of Hattin?',
          paragraphs: [
            'In 1187 Salah al-Din gathered an army from Egypt, Syria, Aleppo and northern Iraq and laid siege to Tiberias. The army of the Crusader kingdom marched to relieve it, and the two met at Hattin on 3 and 4 July 1187.',
            'He had about 20,000 troops; the Franks had about 15,000 infantry and 1,300 knights. His mounted archers attacked and fell back, again and again, along the line of march. Grass fires added smoke to the thirst of a summer march. The Frankish formation broke and the army was lost; its king, Guy of Lusignan, was taken prisoner.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'The two armies at Hattin, as one modern account gives them',
              items: [
                { value: '20,000', label: 'troops with Salah al-Din (about)' },
                { value: '15,000', label: 'Frankish infantry (about)' },
                { value: '1,300', label: 'Frankish knights' },
              ],
            },
          ],
        },
        {
          heading: 'How did Salah al-Din take Jerusalem?',
          paragraphs: [
            'Hattin left the Crusader kingdom without an army, and its towns fell one after another. Jerusalem surrendered on 2 October 1187. It had been in Crusader hands for 88 years.',
            'The city was not put to the sword. Most of its Latin Christians were ransomed, though those who could not be ransomed were enslaved; Eastern Christians were allowed to stay, and the Church of the Holy Sepulchre remained a church.',
          ],
        },
        {
          heading: 'What was the Third Crusade?',
          paragraphs: [
            'The answer of Europe to the fall of Jerusalem. Its best-known leader was Richard I of England. The Crusaders took Acre and won at Arsuf, and the two sides fought over Jaffa, but the Crusade was abandoned in the autumn of 1192 and ended in a negotiated peace.',
          ],
          figures: [
            {
              type: 'table',
              title: 'The Third Crusade in four dates',
              columns: ['Date', 'What happened'],
              rows: [
                ['12 July 1191', 'Acre falls to the Crusaders'],
                ['7 September 1191', 'The Crusaders win at Arsuf'],
                ['July–August 1192', 'Salah al-Din takes Jaffa; Richard retakes it'],
                ['Autumn 1192', 'The Crusade is abandoned; a peace is agreed'],
              ],
            },
          ],
        },
        {
          heading: 'How did he die, and what did he leave?',
          paragraphs: [
            'He died in Damascus on 4 March 1193, worn out by decades on campaign, and he is buried there, at the Umayyad Mosque. His secretary and biographer, Baha al-Din, recorded what was found in his treasury: one gold piece of Tyre and 47 silver dirhams.',
            'The coalition he had assembled pulled apart after his death, but his descendants, the Ayyubids, went on ruling Egypt and Syria for several generations. The Encyclopaedia Britannica sums up his reputation as that of a generous and virtuous but firm ruler.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'When was Salah al-Din born, and when did he die?',
          answer: 'He was born in Tikrit in 1137 or 1138 and died in Damascus on 4 March 1193.',
        },
        {
          question: 'What is Salah al-Din famous for?',
          answer:
            'He ended the Fatimid caliphate in Egypt in 1171, united Egypt and Syria, defeated the Crusaders at Hattin on 4 July 1187 and took Jerusalem on 2 October 1187.',
        },
        {
          question: 'Did Salah al-Din build the Cairo Citadel?',
          answer:
            'He ordered it in 1176 and its first building dates from 1176 to 1183. It was completed after his death, under Sultan al-Kamil.',
        },
        {
          question: 'Are Saladin and Salah al-Din the same person?',
          answer: 'Yes. Saladin is the Western form of the name Salah al-Din Yusuf ibn Ayyub.',
        },
      ],
    },
    ar: {
      slug: 'صلاح-الدين-الأيوبي',
      title: 'صلاح الدين الأيوبي: سيرته وإنجازاته من القاهرة إلى القدس',
      description:
        'من هو صلاح الدين الأيوبي، وكيف حكم مصر، وماذا بنى في القاهرة، وكيف قادت معركة حطين إلى فتح القدس عام 1187. بالتواريخ والمصادر.',
      answer:
        'صلاح الدين يوسف بن أيوب وُلد في تكريت عام 1137 أو 1138 وتوفي في دمشق في 4 مارس 1193. أنهى الخلافة الفاطمية في مصر عام 1171، ووحّد مصر والشام، وهزم الصليبيين في حطين في 4 يوليو 1187، وفتح القدس في أكتوبر من العام نفسه.',
      sections: [
        {
          heading: 'من هو صلاح الدين الأيوبي؟',
          paragraphs: [
            'اسمه الكامل صلاح الدين يوسف بن أيوب، و«سلادين» هي الصيغة التي عُرف بها في الغرب. وُلد عام 1137 أو 1138 في تكريت شمال بغداد لأسرة كردية. وإلى أبيه أيوب تُنسب الدولة التي أسسها ابنه: الدولة الأيوبية.',
            'لم يبدأ حاكمًا. بدأ ضابطًا شابًا في خدمة عمه أسد الدين شيركوه، أحد قادة نور الدين محمود صاحب الشام.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'خمس وخمسون سنة من تكريت إلى دمشق',
              items: [
                { label: 'مولده في تكريت', period: '1137', note: 'أو 1138' },
                { label: 'عمه شيركوه يدخل مصر', period: '1169' },
                { label: 'إنهاء الخلافة الفاطمية', period: '1171' },
                { label: 'حاكم مستقل؛ دخول دمشق', period: '1174' },
                { label: 'الأمر ببناء قلعة القاهرة', period: '1176' },
                { label: 'حطين ثم القدس', period: '1187' },
                { label: 'وفاته في دمشق', period: '1193', note: '4 مارس' },
              ],
            },
          ],
        },
        {
          heading: 'كيف حكم صلاح الدين مصر؟',
          paragraphs: [
            'عن طريق عمه. دخل شيركوه مصر عام 1169، ثم تولى صلاح الدين أمرها باسم نور الدين. وكانت مصر وقتها مقر الخلافة الفاطمية الشيعية.',
            'وفي عام 1171 أنهى تلك الخلافة وأعاد مصر إلى المذهب السني. ويؤرَّخ هذا التحول بيوم واحد: في خطبة الجمعة يوم 10 سبتمبر 1171 ذُكر اسم الخليفة العباسي في بغداد بدل اسم الخليفة في القاهرة. ومن ذلك العام يؤرخ كثير من المؤرخين للدولة الأيوبية.',
            'وتوفي نور الدين في مايو 1174، فصار صلاح الدين حاكم مصر المستقل.',
          ],
        },
        {
          heading: 'ماذا بنى صلاح الدين في القاهرة؟',
          paragraphs: [
            'القلعة. أمر عام 1176 ببناء حصن على جبل المقطم، ليجمع القاهرة والفسطاط، أكبر مدينتين في مصر وقتها، ويحميهما من الصليبيين. وتم البناء الأول بين عامي 1176 و1183.',
            'ولم يعش ليراها مكتملة: اكتملت في عهد السلطان الكامل الذي جعلها مقر حكام مصر. وما زال في سورها الشمالي أبراج من عهده وعهد الكامل. وتستطيع أن تمشي فيها اليوم: [[attraction:citadel|قلعة صلاح الدين]]، وحكايتها في [[article:cairo-citadel-history|سبعة قرون على تل واحد]].',
          ],
        },
        {
          heading: 'كيف وحّد مصر والشام؟',
          paragraphs: [
            'مدينة بعد مدينة، وفي أكثر من عشر سنوات. دخل دمشق عام 1174، وحلب في مايو 1183، والموصل بحلول 1185. وضمّت قواته اليمن فصار البحر الأحمر تحت سيطرته. واعترف به الخليفة في بغداد واليًا على مصر والشام واليمن.',
            'ولم يكن الطريق مستقيمًا. نجا من محاولتَي اغتيال عامي 1175 و1176، وهُزم في 25 نوفمبر 1177 في معركة مونتجيسار أمام جيش بلدوين الرابع ملك بيت المقدس.',
          ],
        },
        {
          heading: 'ماذا حدث في معركة حطين؟',
          paragraphs: [
            'في عام 1187 جمع صلاح الدين جيشًا من مصر والشام وحلب وشمال العراق وحاصر طبرية. فخرج جيش المملكة الصليبية لنجدتها، والتقى الجيشان في حطين يومي 3 و4 يوليو 1187.',
            'كان معه نحو 20 ألف مقاتل، ومع الفرنجة نحو 15 ألفًا من المشاة و1300 فارس. ظل رماته الفرسان يهاجمون ثم ينسحبون مرة بعد مرة على طول خط السير. وزادت نيران الحشائش الدخان على عطش مسيرة صيفية. فانفرط صف الفرنجة وضاع الجيش، ووقع ملكهم غي دي لوزينيان أسيرًا.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'الجيشان في حطين، كما يذكرهما أحد المراجع الحديثة',
              items: [
                { value: '20,000', label: 'مقاتل مع صلاح الدين (تقريبًا)' },
                { value: '15,000', label: 'من مشاة الفرنجة (تقريبًا)' },
                { value: '1,300', label: 'فارس من الفرنجة' },
              ],
            },
          ],
        },
        {
          heading: 'كيف فتح صلاح الدين القدس؟',
          paragraphs: [
            'تركت حطين المملكة الصليبية بلا جيش، فسقطت مدنها واحدة بعد أخرى. واستسلمت القدس في 2 أكتوبر 1187، بعد 88 سنة في يد الصليبيين.',
            'ولم تُستبح المدينة. افتُدي أغلب أهلها من المسيحيين اللاتين، ومن لم يُفتدَ استُرقّ؛ وسُمح للمسيحيين الشرقيين بالبقاء، وبقيت كنيسة القيامة كنيسة.',
          ],
        },
        {
          heading: 'ما هي الحملة الصليبية الثالثة؟',
          paragraphs: [
            'هي رد أوروبا على سقوط القدس، وأشهر قادتها ريتشارد الأول ملك إنجلترا. استولى الصليبيون على عكا وانتصروا في أرسوف، وتنازع الطرفان يافا، لكن الحملة توقفت في خريف 1192 وانتهت بصلح.',
          ],
          figures: [
            {
              type: 'table',
              title: 'الحملة الصليبية الثالثة في أربعة تواريخ',
              columns: ['التاريخ', 'ما حدث'],
              rows: [
                ['12 يوليو 1191', 'سقوط عكا في يد الصليبيين'],
                ['7 سبتمبر 1191', 'انتصار الصليبيين في أرسوف'],
                ['يوليو–أغسطس 1192', 'صلاح الدين يأخذ يافا ثم يستعيدها ريتشارد'],
                ['خريف 1192', 'توقف الحملة وعقد الصلح'],
              ],
            },
          ],
        },
        {
          heading: 'كيف توفي، وماذا ترك؟',
          paragraphs: [
            'توفي في دمشق في 4 مارس 1193 وقد أنهكته عقود من الحملات، ودُفن فيها عند الجامع الأموي. وسجّل كاتبه ومؤرخ سيرته بهاء الدين ما وُجد في خزانته: قطعة ذهب واحدة من ضرب صور و47 درهمًا من الفضة.',
            'وتفرّق بعد وفاته الحلف الذي جمعه، لكن أبناءه وأحفاده الأيوبيين ظلوا يحكمون مصر والشام عدة أجيال. وتلخّص الموسوعة البريطانية سمعته بأنه حاكم كريم فاضل، حازم في الوقت نفسه.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'متى وُلد صلاح الدين الأيوبي ومتى توفي؟',
          answer: 'وُلد في تكريت عام 1137 أو 1138، وتوفي في دمشق في 4 مارس 1193.',
        },
        {
          question: 'ما أهم إنجازات صلاح الدين الأيوبي؟',
          answer:
            'أنهى الخلافة الفاطمية في مصر عام 1171، ووحّد مصر والشام، وهزم الصليبيين في حطين في 4 يوليو 1187، وفتح القدس في 2 أكتوبر 1187.',
        },
        {
          question: 'هل بنى صلاح الدين قلعة القاهرة؟',
          answer: 'أمر ببنائها عام 1176، وتم بناؤها الأول بين 1176 و1183. واكتملت بعد وفاته في عهد السلطان الكامل.',
        },
        {
          question: 'هل «سلادين» هو صلاح الدين؟',
          answer: 'نعم. «سلادين» هي الصيغة الغربية لاسم صلاح الدين يوسف بن أيوب.',
        },
      ],
    },
  },
};
