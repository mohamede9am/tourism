import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { UHUD_FIGURES } from './uhud.figures';
import { UHUD_SOURCES as SOURCES } from './uhud.sources';

/**
 * The second story of the series on the Prophet's battles. It is told from the sources in its list; where the
 * accounts differ (the day, the losses) it says so. Its pictures are places and figures: no person is shown.
 */
export const uhud: Article = {
  id: 'battle-of-uhud',
  kind: 'history',
  topicIds: ['seerah'],
  attractionIds: [],
  primaryTourId: 'old-city',
  series: { id: 'prophets-battles', part: 2 },
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'battle-of-uhud',
      title: 'Battle of Uhud: what happened and why the day turned',
      description:
        'When and where the Battle of Uhud was fought, how many stood on each side, how the archers’ hill decided the day, who fell and what followed. With sources.',
      answer:
        'The Battle of Uhud was fought on 7 Shawwal of the third year of the Hijra, 23 March 625, at the foot of Mount Uhud, just north of Medina. About 700 Muslims led by the Prophet Muhammad, peace be upon him, faced about 3,000 of Quraysh. The Muslims had the upper hand until most of their archers left the hill they were guarding. About seventy Muslims were killed.',
      sections: [
        {
          heading: 'When and where was the Battle of Uhud?',
          paragraphs: [
            'On Saturday 7 Shawwal in the third year of the Hijra, which is 23 March 625. Some accounts give 15 Shawwal instead.',
            'It was fought in the valley by Mount Uhud, north of Medina. The Muslims camped on the lower slopes, with the mountain at their backs and the city in front of them.',
          ],
          figures: [UHUD_FIGURES.en.map],
        },
        {
          heading: 'What led to the Battle of Uhud?',
          paragraphs: [
            'Badr. A year earlier Quraysh had lost [[article:battle-of-badr|the Battle of Badr]], and several of its leaders with it. It wanted revenge, and it wanted an end to the raids on its caravans.',
            'Abu Sufyan ibn Harb led about 3,000 men out of Mecca towards Medina. About 700 of them wore coats of mail, and a group of women came with the army, among them Hind bint Utba.',
          ],
        },
        {
          heading: 'How many fought at Uhud?',
          paragraphs: [
            'About a thousand Muslims set out from Medina. On the way Abd Allah ibn Ubayy turned back with three hundred men, and about seven hundred went on.',
            'Quraysh had about 3,000. One count gives it a hundred horsemen against four on the Muslim side. So the Muslims were outnumbered by more than four to one, and they had almost no cavalry.',
          ],
          figures: [UHUD_FIGURES.en.sides],
        },
        {
          heading: 'What was the plan, and what were the archers told?',
          paragraphs: [
            'The Prophet first wanted to stay in Medina and defend it from inside. Many of those who had missed Badr pressed for meeting Quraysh in the open, and he agreed.',
            'At Uhud he posted fifty archers on a rocky hill on the western side of the camp, under Abd Allah ibn Jubayr, to protect the army’s rear. Their order was to hold the hill and keep the horsemen off with their arrows, whether the battle was being won or lost, until he sent for them. The hill is known as the Archers’ Hill, Jabal al-Rumah.',
          ],
        },
        {
          heading: 'How did the day of Uhud go?',
          paragraphs: [
            'It began well for the Muslims. Ali ibn Abi Talib struck down the standard-bearer of Quraysh, and those who took up the banner after him fell too. Khalid ibn al-Walid, at the head of the horsemen of Quraysh, tried to come round, and the archers drove him back. The line of Quraysh gave way, and the Muslims reached its camp.',
            'Then the archers saw the enemy running and the spoils being gathered. Some of them said they would not leave the Prophet’s order, but most went down to the camp. Khalid saw how few were left, wheeled his horsemen onto the hill, killed those who had stayed, and fell on the Muslims from behind. The men of Quraysh who had fled turned back, and the day turned against the Muslims.',
            'A cry went up that the Prophet had been killed. He had not been, but he was wounded: a front tooth was broken, his head was gashed and his cheek was cut. The Muslims drew back up the slope of the mountain, the horsemen were driven off it, and the fighting stopped.',
          ],
          figures: [UHUD_FIGURES.en.day],
        },
        {
          heading: 'Who fell at Uhud?',
          paragraphs: [
            'About seventy Muslims were killed. The accounts range from 62 to 75, and the historian Ibn al-Athir names 85. Of Quraysh, 22 were killed in one count and up to 35 in others.',
            'The best known of the dead is Hamza ibn Abd al-Muttalib, the Prophet’s uncle, who was killed by a javelin thrown by Wahshi ibn Harb. The Prophet buried the dead and returned to Medina that evening.',
          ],
        },
        {
          heading: 'Did Quraysh win the Battle of Uhud?',
          paragraphs: [
            'On the field, yes: historians describe the day as a serious setback for the Muslims and a minor victory for Quraysh. But Quraysh did not follow it up. Abu Sufyan called out that war goes by turns, and left. His army camped at Hamra al-Asad, stayed a few days and went home without attacking Medina.',
            'The historian Montgomery Watt put it this way: the Muslims did not win, but the Meccans failed to destroy their enemy, and their withdrawal showed weakness. Quraysh came back two years later with a larger force, at the Battle of the Trench.',
          ],
        },
        {
          heading: 'What is Uhud remembered for?',
          paragraphs: [
            'For one order. The battle was being won while the archers held their hill, and it was lost when most of them left it. The Qur’an speaks of the day in Surat Al Imran, in verses such as 3:152 and 3:166–168.',
            'It is also remembered as the day Hamza fell, and as the first sign of the skill of Khalid ibn al-Walid, who later became one of the great commanders of the Muslim armies.',
            'The story before this one is [[article:battle-of-badr|the Battle of Badr]]. The whole series, with every battle in order, is on [[article:prophets-battles-in-order|the battles of the Prophet in order]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'When was the Battle of Uhud?',
          answer: 'On Saturday 7 Shawwal in the third year of the Hijra, 23 March 625. Some accounts give 15 Shawwal.',
        },
        {
          question: 'How many Muslims fought at Uhud?',
          answer:
            'About 700. About a thousand set out, and 300 turned back with Abd Allah ibn Ubayy before the battle.',
        },
        {
          question: 'How many archers were on the hill at Uhud?',
          answer:
            'Fifty, under Abd Allah ibn Jubayr. They were told to hold the hill whatever happened, and most of them left it.',
        },
        {
          question: 'How many Muslims were killed at Uhud?',
          answer:
            'About seventy, among them Hamza ibn Abd al-Muttalib, the Prophet’s uncle. The accounts range from 62 to 75.',
        },
        {
          question: 'Where is Mount Uhud?',
          answer: 'Just north of Medina, in Saudi Arabia.',
        },
      ],
    },
    ar: {
      slug: 'غزوة-أحد',
      title: 'غزوة أحد: ماذا حدث ولماذا انقلب سير المعركة',
      description:
        'متى وأين وقعت غزوة أحد، وكم كان عدد كل فريق، وكيف حسم جبل الرماة اليوم، ومن استُشهد فيها وما تلاها. مع خريطة ومصادر.',
      answer:
        'وقعت غزوة أحد في 7 شوال من السنة الثالثة للهجرة، الموافق 23 مارس 625، عند سفح جبل أحد شمال المدينة المنورة. وفيها واجه نحو 700 من المسلمين بقيادة النبي صلى الله عليه وسلم نحو 3000 من قريش. وكانت الغلبة للمسلمين حتى ترك أكثر الرماة الجبل الذي كانوا يحرسونه. واستُشهد من المسلمين نحو سبعين.',
      sections: [
        {
          heading: 'متى وأين وقعت غزوة أحد؟',
          paragraphs: [
            'يوم السبت 7 شوال من السنة الثالثة للهجرة، الموافق 23 مارس 625. وتذكر بعض الروايات يوم 15 شوال.',
            'ودارت في الوادي عند جبل أحد شمال المدينة. نزل المسلمون على سفح الجبل، فجعلوه خلف ظهورهم والمدينة أمامهم.',
          ],
          figures: [UHUD_FIGURES.ar.map],
        },
        {
          heading: 'ما سبب غزوة أحد؟',
          paragraphs: [
            'بدر. قبلها بعام خسرت قريش [[article:battle-of-badr|غزوة بدر]] وفقدت فيها عددًا من زعمائها. فأرادت الثأر، وأرادت أن تنتهي الغارات على قوافلها.',
            'خرج أبو سفيان بن حرب من مكة إلى المدينة في نحو 3000 رجل، منهم نحو 700 دارع، وخرج مع الجيش عدد من النساء منهن هند بنت عتبة.',
          ],
        },
        {
          heading: 'كم كان عدد المسلمين والمشركين في أحد؟',
          paragraphs: [
            'خرج من المدينة نحو ألف من المسلمين. وفي الطريق رجع عبد الله بن أُبيّ بن سلول بثلاثمائة رجل، ومضى نحو سبعمائة.',
            'أما قريش فكانت نحو 3000. وفي إحدى الروايات كان معها مئة فارس مقابل أربعة عند المسلمين. فكان المسلمون أقل من ربع عدوّهم، ولا يكادون يملكون خيلًا.',
          ],
          figures: [UHUD_FIGURES.ar.sides],
        },
        {
          heading: 'ما كانت الخطة، وبماذا أُمر الرماة؟',
          paragraphs: [
            'رأى النبي صلى الله عليه وسلم أولًا أن يبقى في المدينة ويدافع عنها من داخلها. وألحّ كثير ممن فاتتهم بدر على الخروج لملاقاة قريش، فوافقهم.',
            'وفي أحد جعل خمسين راميًا على جبل صخري في الجهة الغربية من المعسكر، وأمّر عليهم عبد الله بن جبير رضي الله عنه، ليحموا ظهور المسلمين. وأمرهم أن يثبتوا في مكانهم ويردّوا الخيل بالنبل، سواء كانت الغلبة للمسلمين أو عليهم، حتى يرسل إليهم. ويُعرف الجبل بجبل الرماة.',
          ],
        },
        {
          heading: 'كيف جرى يوم أحد؟',
          paragraphs: [
            'بدأ اليوم لصالح المسلمين. صرع علي بن أبي طالب رضي الله عنه حامل لواء قريش، وسقط من حملوا اللواء بعده. وحاول خالد بن الوليد، وكان على خيل قريش، أن يلتف على المسلمين فردّه الرماة. وانكشف صف قريش ووصل المسلمون إلى معسكرها.',
            'ثم رأى الرماة فرار العدو وجمع الغنائم. قال بعضهم: لا نترك أمر رسول الله صلى الله عليه وسلم، ونزل أكثرهم إلى المعسكر. فلما رأى خالد قلة من بقي، عطف بخيله على الجبل فقتل من ثبتوا، ثم هاجم المسلمين من خلفهم. وعاد من فرّ من قريش إلى القتال، ودارت الدائرة على المسلمين.',
            'وصاح صائح أن النبي صلى الله عليه وسلم قد قُتل. ولم يكن قد قُتل، لكنه أصيب: كُسرت رباعيته وشُجّ رأسه وجُرحت وجنته. وانحاز المسلمون إلى سفح الجبل، ورُدّت الخيل عنه، وتوقف القتال.',
          ],
          figures: [UHUD_FIGURES.ar.day],
        },
        {
          heading: 'من استُشهد في أحد؟',
          paragraphs: [
            'استُشهد من المسلمين نحو سبعين. وتتراوح الروايات بين 62 و75، ويذكر المؤرخ ابن الأثير أسماء 85. وقُتل من قريش 22 في إحدى الروايات، وحتى 35 في غيرها.',
            'وأشهر الشهداء حمزة بن عبد المطلب رضي الله عنه، عم النبي صلى الله عليه وسلم، وقد قتله وحشي بن حرب بحربة رماه بها. ودفن النبي صلى الله عليه وسلم الشهداء وعاد إلى المدينة مساء ذلك اليوم.',
          ],
        },
        {
          heading: 'هل انتصرت قريش في أحد؟',
          paragraphs: [
            'في الميدان نعم: يصف المؤرخون اليوم بأنه نكسة كبيرة للمسلمين ونصر محدود لقريش. لكن قريشًا لم تُتبعه بشيء. نادى أبو سفيان بأن الحرب سِجال، ثم انصرف. ونزل جيشه في حمراء الأسد أيامًا، ثم عاد إلى مكة دون أن يهاجم المدينة.',
            'ويلخّص المؤرخ مونتغمري وات الأمر هكذا: لم ينتصر المسلمون، لكن أهل مكة فشلوا في القضاء على عدوّهم، وكان انسحابهم علامة ضعف. وعادت قريش بعد عامين بجيش أكبر في غزوة الخندق.',
          ],
        },
        {
          heading: 'بماذا تُذكر غزوة أحد؟',
          paragraphs: [
            'بأمر واحد. كانت المعركة تُكسب ما دام الرماة على جبلهم، وخُسرت حين تركه أكثرهم. ويذكر القرآن الكريم ذلك اليوم في سورة آل عمران، في آيات منها 152 و166–168.',
            'وتُذكر كذلك بأنها اليوم الذي استُشهد فيه حمزة رضي الله عنه، وبأنها أول ما ظهر فيه من براعة خالد بن الوليد، الذي صار بعد إسلامه من كبار قادة جيوش المسلمين، رضي الله عنه.',
            'والقصة التي قبلها هي [[article:battle-of-badr|غزوة بدر]]. والسلسلة كلها، بكل الغزوات مرتبة، في صفحة [[article:prophets-battles-in-order|غزوات الرسول بالترتيب]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'متى كانت غزوة أحد؟',
          answer: 'يوم السبت 7 شوال من السنة الثالثة للهجرة، الموافق 23 مارس 625. وتذكر بعض الروايات 15 شوال.',
        },
        {
          question: 'كم كان عدد المسلمين في غزوة أحد؟',
          answer: 'نحو 700. خرج نحو ألف، ورجع 300 مع عبد الله بن أُبيّ قبل المعركة.',
        },
        {
          question: 'كم كان عدد الرماة على الجبل في أحد؟',
          answer: 'خمسون، وأميرهم عبد الله بن جبير رضي الله عنه. أُمروا بالثبات على الجبل مهما حدث، فتركه أكثرهم.',
        },
        {
          question: 'كم عدد شهداء أحد؟',
          answer:
            'نحو سبعين، منهم حمزة بن عبد المطلب رضي الله عنه عم النبي صلى الله عليه وسلم. وتتراوح الروايات بين 62 و75.',
        },
        {
          question: 'أين يقع جبل أحد؟',
          answer: 'شمال المدينة المنورة مباشرة، في المملكة العربية السعودية.',
        },
      ],
    },
  },
};
