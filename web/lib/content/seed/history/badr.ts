import type { Article, Infographic } from '../../types';
import { DRAFT } from '../shared';
import { BADR_SOURCES as SOURCES } from './badr.sources';

/** Medina, Badr and Mecca where they are. Badr's coordinates are the ones the sources give: 23°44′N 38°46′E. */
const map = (labels: readonly [string, string, string], title: string, caption: string): Infographic => ({
  type: 'map',
  title,
  caption,
  items: [
    { label: labels[0], lat: 24.47, lng: 39.61 },
    { label: labels[1], lat: 23.733, lng: 38.767 },
    { label: labels[2], lat: 21.42, lng: 39.83 },
  ],
  routes: [
    { from: 0, to: 1 },
    { from: 2, to: 1 },
  ],
});

/**
 * The first story of the series on the Prophet's battles. It is told from the sources in its list; where the
 * accounts differ (the day, the size of the Quraysh army) it says so. Its pictures are a map and figures drawn by
 * us: no person is shown.
 */
export const badr: Article = {
  id: 'battle-of-badr',
  kind: 'history',
  topicIds: ['seerah'],
  attractionIds: [],
  primaryTourId: 'old-city',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'battle-of-badr',
      title: 'Battle of Badr: what happened, the numbers, why it matters',
      description:
        'When and where the Battle of Badr was fought, what led to it, how many stood on each side, how the day went and what followed. With a map and sources.',
      answer:
        'The Battle of Badr was fought on 17 Ramadan of the second year of the Hijra, 13 March 624, at the wells of Badr, south-west of Medina. About 313 Muslims led by the Prophet Muhammad, peace be upon him, defeated a Quraysh army of about a thousand. It was the first large battle between the two sides.',
      sections: [
        {
          heading: 'When and where was the Battle of Badr?',
          paragraphs: [
            'On 17 Ramadan in the second year of the Hijra, which is 13 March 624. Some early sources give the 19th or the 21st of Ramadan instead, so the day is the best-known one, not the only one recorded.',
            'Badr lies in the Hejaz, in what is now the Medina Province of Saudi Arabia, south-west of Medina, on the caravan route of the time, at its wells.',
          ],
          figures: [
            map(
              ['Medina', 'Badr', 'Mecca'],
              'Badr lies between the two cities, much nearer to Medina',
              'Straight-line distances, worked out from the coordinates of the three places. The roads of the time were longer.',
            ),
          ],
        },
        {
          heading: 'What led to the Battle of Badr?',
          paragraphs: [
            'Two years earlier, in 622, the Prophet and his followers had left Mecca for Medina: the Hijra. Quraysh, the powerful merchant tribe of Mecca and his own tribe, remained at odds with them, and the Muslims had begun to raid the Meccan caravans that passed near Medina.',
            'Early in 624 a large caravan led by Abu Sufyan was on its way back to Mecca from Syria. The sources put the value of its goods at 50,000 dinars, guarded by 70 men. Abu Sufyan sent a rider, Damdam ibn Amr al-Ghifari, to Mecca to ask for help, and Quraysh sent out an army to protect it. That army, and not the caravan, is what the Muslims met at Badr.',
          ],
        },
        {
          heading: 'How many fought at Badr?',
          paragraphs: [
            'On the Muslim side, 313 is the figure generally accepted, though the sources range from 313 to 317. They were 82 Emigrants from Mecca and 231 Helpers from Medina, of whom 61 were of Aws and 170 of Khazraj. They had two horses and seventy camels between them.',
            'For Quraysh the accounts differ: from six hundred to a thousand men in some, about 1,300 in others, with a hundred horses. Their leader was Amr ibn Hisham, whom Muslims know as Abu Jahl. In the best-known account the Muslims were outnumbered about three to one, and they were far outmatched in horses.',
          ],
          figures: [
            {
              type: 'table',
              title: 'The two sides at Badr, as the sources give them',
              columns: ['', 'The Muslims', 'Quraysh'],
              rows: [
                ['Men', '313 (up to 317)', 'About 1,000 (600 to 1,300)'],
                ['Horses', '2', '100'],
                ['Camels', '70', '170, in one count'],
                ['Killed', '14', 'About 70'],
                ['Taken prisoner', '–', 'About 70'],
              ],
            },
          ],
        },
        {
          heading: 'What happened before the fighting began?',
          paragraphs: [
            'The Prophet did not decide alone. He held a council: Abu Bakr, Umar and al-Miqdad spoke, and then Sa‘d ibn Mu‘adh spoke for the Helpers of Medina and pledged that they would follow him. The Qur’an refers to this council in the Surah of al-Anfal.',
            'Then came the choice of ground. Al-Hubab ibn al-Mundhir advised camping at the well nearest to Quraysh and blocking the others, so that the water would be in Muslim hands; the Prophet accepted his advice. Rain fell before the battle, which Muslims remember as a blessing.',
          ],
        },
        {
          heading: 'How did the day of Badr go?',
          paragraphs: [
            'It opened the way battles of the time did, with single combats. Hamza killed al-Aswad ibn Abd al-Asad. Three champions of Quraysh then came forward: Utba, Shayba and al-Walid ibn Utba. Ali killed al-Walid, Hamza killed Shayba, and Ubayda ibn al-Harith was badly wounded and died later.',
            'Arrows were exchanged, and then Quraysh charged. The Prophet threw a handful of pebbles towards them and ordered the counterattack. The line of Quraysh broke and they fled. The whole battle lasted only a few hours.',
          ],
        },
        {
          heading: 'What was the outcome of Badr?',
          paragraphs: [
            'Fourteen Muslims were killed: six Emigrants and eight Helpers. Of Quraysh about seventy were killed and about seventy taken prisoner. Among the dead were several of the leaders of Mecca: Abu Jahl, Umayya ibn Khalaf, Utba, Shayba and al-Walid.',
            'The prisoners were treated humanely. Most were ransomed, and a prisoner who could read and write could earn his release by teaching ten people to do the same.',
          ],
        },
        {
          heading: 'Why does the Battle of Badr matter?',
          paragraphs: [
            'It was the first large-scale battle between the Muslims and Quraysh, and a decisive victory. It raised the Prophet’s standing in Medina and drew tribes outside the city to ally with him. Six years later Mecca itself surrendered peacefully.',
            'Muslims call it Yawm al-Furqan, the Day of the Criterion. The Qur’an speaks of it in the Surah of al-Anfal and in Al Imran (3:123–125), and Muslims remember it as a day when a small, poorly equipped force was given victory by God.',
            'In this series, [[article:salah-al-din|the life of Salah al-Din]] takes up the story five and a half centuries later, and [[article:three-mosques-three-ages|three mosques of Cairo]] show what that history left in stone.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'From the Hijra to Mecca in eight years',
              items: [
                { label: 'The Hijra: from Mecca to Medina', period: '622' },
                { label: 'The Battle of Badr', period: '624', note: '17 Ramadan, year 2' },
                { label: 'Mecca surrenders peacefully', period: '630' },
              ],
            },
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'When was the Battle of Badr?',
          answer:
            'On 17 Ramadan in the second year of the Hijra, 13 March 624. Some early sources give the 19th or 21st of Ramadan.',
        },
        {
          question: 'How many Muslims fought at Badr?',
          answer: 'The generally accepted figure is 313: 82 Emigrants and 231 Helpers. Some sources give up to 317.',
        },
        {
          question: 'How many of Quraysh fought at Badr?',
          answer:
            'The accounts differ: about a thousand in the best-known ones, with figures from six hundred to about 1,300, and a hundred horses.',
        },
        {
          question: 'Why is Badr called the Day of the Criterion?',
          answer:
            'Yawm al-Furqan, the Day of the Criterion, is the name the Qur’an gives the day, in the Surah of al-Anfal.',
        },
      ],
    },
    ar: {
      slug: 'غزوة-بدر',
      title: 'غزوة بدر: ماذا حدث يوم الفرقان وكم كان العدد',
      description:
        'متى وأين وقعت غزوة بدر، وما الذي أدى إليها، وكم كان عدد كل فريق، وكيف جرى اليوم وما تلاه. مع خريطة ومصادر.',
      answer:
        'وقعت غزوة بدر في 17 رمضان من السنة الثانية للهجرة، الموافق 13 مارس 624، عند آبار بدر جنوب غرب المدينة المنورة. وفيها انتصر نحو 313 من المسلمين بقيادة النبي محمد صلى الله عليه وسلم على جيش لقريش يبلغ نحو ألف مقاتل. وهي أول معركة كبيرة بين الفريقين.',
      sections: [
        {
          heading: 'متى وأين وقعت غزوة بدر؟',
          paragraphs: [
            'في 17 رمضان من السنة الثانية للهجرة، الموافق 13 مارس 624. وتذكر بعض المصادر القديمة يوم 19 أو 21 رمضان، فاليوم المذكور هو الأشهر لا الوحيد.',
            'وبدر في الحجاز، في منطقة المدينة المنورة اليوم بالمملكة العربية السعودية، جنوب غرب المدينة، على طريق القوافل في ذلك الزمان، عند آبارها.',
          ],
          figures: [
            map(
              ['المدينة', 'بدر', 'مكة'],
              'بدر بين المدينتين، وهي أقرب كثيرًا إلى المدينة',
              'المسافات بخط مستقيم، محسوبة من إحداثيات الأماكن الثلاثة. وطرق ذلك الزمان كانت أطول.',
            ),
          ],
        },
        {
          heading: 'ما سبب غزوة بدر؟',
          paragraphs: [
            'قبلها بعامين، في سنة 622، هاجر النبي صلى الله عليه وسلم وأصحابه من مكة إلى المدينة. وبقيت قريش، قبيلته وكبرى قبائل مكة التجارية، على عدائها لهم، وبدأ المسلمون يعترضون قوافل مكة المارّة قرب المدينة.',
            'وفي أوائل سنة 624 كانت قافلة كبيرة يقودها أبو سفيان عائدة من الشام إلى مكة. وتقدّر المصادر بضاعتها بخمسين ألف دينار، يحرسها سبعون رجلًا. فأرسل أبو سفيان ضمضم بن عمرو الغفاري إلى مكة يستنفر أهلها، فخرجت قريش بجيش لحماية القافلة. وهذا الجيش، لا القافلة، هو ما لقيه المسلمون في بدر.',
          ],
        },
        {
          heading: 'كم كان عدد المسلمين والمشركين في بدر؟',
          paragraphs: [
            'كان عدد المسلمين 313 في الرواية المشهورة، وتتراوح الروايات بين 313 و317. منهم 82 من المهاجرين و231 من الأنصار: 61 من الأوس و170 من الخزرج. وكان معهم فَرَسان وسبعون بعيرًا.',
            'أما قريش فتختلف الروايات في عددها: من ستمئة إلى ألف في بعضها، ونحو 1300 في بعضها، ومعهم مئة فرس. وكان على رأسهم عمرو بن هشام، المعروف عند المسلمين بأبي جهل. وفي أشهر الروايات كان المسلمون نحو ثلث عدوّهم، ولا يكادون يملكون خيلًا.',
          ],
          figures: [
            {
              type: 'table',
              title: 'الفريقان في بدر كما تذكرهما المصادر',
              columns: ['', 'المسلمون', 'قريش'],
              rows: [
                ['الرجال', '313 (وقيل إلى 317)', 'نحو 1000 (بين 600 و1300)'],
                ['الخيل', '2', '100'],
                ['الإبل', '70', '170 في إحدى الروايات'],
                ['القتلى', '14', 'نحو 70'],
                ['الأسرى', '–', 'نحو 70'],
              ],
            },
          ],
        },
        {
          heading: 'ماذا حدث قبل بدء القتال؟',
          paragraphs: [
            'لم ينفرد النبي صلى الله عليه وسلم بالقرار. استشار أصحابه، فتكلم أبو بكر وعمر والمقداد رضي الله عنهم، ثم تكلم سعد بن معاذ رضي الله عنه باسم الأنصار وعاهده على أن يتبعوه. وإلى هذه المشورة تشير سورة الأنفال.',
            'ثم جاء اختيار المكان. أشار الحُباب بن المنذر رضي الله عنه بالنزول على أقرب بئر من قريش وردم ما سواها، ليكون الماء في يد المسلمين، فأخذ النبي صلى الله عليه وسلم برأيه. ونزل المطر قبل المعركة، ويذكره المسلمون نعمةً من الله.',
          ],
        },
        {
          heading: 'كيف جرى يوم بدر؟',
          paragraphs: [
            'بدأ كما كانت تبدأ معارك ذلك الزمان، بالمبارزة. قتل حمزة رضي الله عنه الأسود بن عبد الأسد. ثم خرج ثلاثة من فرسان قريش: عتبة وشيبة والوليد بن عتبة. فقتل علي رضي الله عنه الوليد، وقتل حمزة شيبة، وأصيب عبيدة بن الحارث رضي الله عنه إصابة بالغة وتوفي بعد ذلك.',
            'ثم تراشق الفريقان بالسهام، وهجمت قريش. فرمى النبي صلى الله عليه وسلم حفنة من الحصى نحوهم وأمر بالهجوم المضاد. فانكسر صف قريش وولّوا منهزمين. ولم تستغرق المعركة كلها إلا ساعات قليلة.',
          ],
        },
        {
          heading: 'ما نتيجة غزوة بدر؟',
          paragraphs: [
            'استُشهد من المسلمين أربعة عشر: ستة من المهاجرين وثمانية من الأنصار. وقُتل من قريش نحو سبعين وأُسر نحو سبعين. وكان بين القتلى عدد من زعماء مكة: أبو جهل، وأمية بن خلف، وعتبة، وشيبة، والوليد.',
            'وعومل الأسرى معاملة حسنة. افتُدي أغلبهم، ومن كان يعرف القراءة والكتابة كان فداؤه أن يعلّم عشرة من المسلمين.',
          ],
        },
        {
          heading: 'لماذا تُعد غزوة بدر مهمة؟',
          paragraphs: [
            'كانت أول معركة كبيرة بين المسلمين وقريش، وانتهت بنصر حاسم. رفعت مكانة النبي صلى الله عليه وسلم في المدينة، ودفعت قبائل من خارجها إلى محالفته. وبعدها بست سنوات فُتحت مكة نفسها سلمًا.',
            'ويسميها المسلمون «يوم الفرقان». وقد ذكرها القرآن في سورة الأنفال وفي سورة آل عمران (الآيات 123–125)، ويذكرها المسلمون يومًا نصر الله فيه فئة قليلة ضعيفة العدّة.',
            'وفي هذه السلسلة تكمل [[article:salah-al-din|سيرة صلاح الدين الأيوبي]] الحكاية بعد خمسة قرون ونصف، وتريك [[article:three-mosques-three-ages|ثلاثة مساجد في القاهرة]] ما تركه ذلك التاريخ في الحجر.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'من الهجرة إلى فتح مكة في ثماني سنوات',
              items: [
                { label: 'الهجرة من مكة إلى المدينة', period: '622' },
                { label: 'غزوة بدر', period: '624', note: '17 رمضان سنة 2 هـ' },
                { label: 'فتح مكة سلمًا', period: '630' },
              ],
            },
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'متى وقعت غزوة بدر؟',
          answer:
            'في 17 رمضان من السنة الثانية للهجرة، الموافق 13 مارس 624. وتذكر بعض المصادر القديمة يوم 19 أو 21 رمضان.',
        },
        {
          question: 'كم كان عدد المسلمين في غزوة بدر؟',
          answer: 'العدد المشهور 313: 82 من المهاجرين و231 من الأنصار. وتذكر بعض الروايات إلى 317.',
        },
        {
          question: 'كم كان عدد المشركين في غزوة بدر؟',
          answer: 'تختلف الروايات: نحو ألف في أشهرها، وبين ستمئة ونحو 1300 في غيرها، ومعهم مئة فرس.',
        },
        {
          question: 'لماذا سُميت غزوة بدر يوم الفرقان؟',
          answer: '«يوم الفرقان» هو الاسم الذي سمّاها به القرآن الكريم في سورة الأنفال.',
        },
      ],
    },
  },
};
