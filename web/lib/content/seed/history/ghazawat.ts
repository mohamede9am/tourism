import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { GHAZAWAT_FIGURES as FIGURES } from './ghazawat.figures';
import { GHAZAWAT_SOURCES as SOURCES } from './ghazawat.sources';

/**
 * The page that introduces the series on the Prophet's battles and lists it whole: how many there were and who
 * counts how, what a ghazwa and a sariyya are, all of them in order, and the seven great ones with their dates.
 * It is part 0 of the series; each battle told in full is a part after it.
 */
export const ghazawat: Article = {
  id: 'prophets-battles-in-order',
  kind: 'history',
  topicIds: ['seerah'],
  attractionIds: [],
  primaryTourId: 'old-city',
  series: { id: 'prophets-battles', part: 0 },
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'battles-of-the-prophet-in-order',
      title: 'The battles of the Prophet in order: how many, and when',
      description:
        'How many battles the Prophet led, what a ghazwa and a sariyya are, all 27 in order by year, the seven great ones with their dates, and a map. With sources.',
      answer:
        'The best-known count is 27 expeditions led by the Prophet Muhammad, peace be upon him, from the second to the ninth year of the Hijra. Fighting took place in nine of them. The first was al-Abwa and the last was Tabuk. Seven are singled out as the greatest: Badr, Uhud, the Trench, Khaybar, the opening of Mecca, Hunayn and Tabuk.',
      sections: [
        {
          heading: 'How many battles did the Prophet lead?',
          paragraphs: [
            'The early authorities do not give one number. Ibn Sa‘d counts 27 expeditions that the Prophet led himself, and al-Waqidi follows him. Two Companions give smaller numbers: Zayd ibn Arqam said nineteen, in a report in al-Bukhari, and Jabir ibn Abd Allah said twenty-one.',
            'Part of the difference is in what counts as one expedition. Al-Tabari explains that those who say 26 count Khaybar and Wadi al-Qura as one, because the Prophet went on from the first to the second without returning home, and those who say 27 count them as two. This page follows the list of 27.',
          ],
          figures: [FIGURES.en.counts],
        },
        {
          heading: 'What is the difference between a ghazwa and a sariyya?',
          paragraphs: [
            'A ghazwa is an expedition the Prophet went out on and led himself, whether or not there was fighting. A sariyya is one he sent out without going. One exception is always noted: Mu’ta is called a ghazwa although he was not there.',
            'There were more sariyyas than ghazwas. Ibn Sa‘d counts 47, Ibn Hajar says they come close to seventy, and the two kinds together come to about a hundred.',
          ],
        },
        {
          heading: 'In how many of them was there fighting?',
          paragraphs: [
            'In nine, in Ibn Ishaq’s account: Badr, Uhud, the Trench, Banu Qurayza, Banu al-Mustaliq, Khaybar, the opening of Mecca, Hunayn and al-Ta’if. On the others the Prophet went out and came back without a battle.',
          ],
        },
        {
          heading: 'What are the battles of the Prophet in order?',
          paragraphs: [
            'Year 2 of the Hijra: al-Abwa, Buwat, Safawan, al-Ushayra, Badr, al-Kudr, Banu Qaynuqa and al-Sawiq. Year 3: Dhu Amarr, Buhran, Uhud and Hamra al-Asad. Year 4: Banu al-Nadir and the second Badr.',
            'Year 5: Dumat al-Jandal, Banu al-Mustaliq, the Trench and Banu Qurayza. Year 6: Banu Lihyan and al-Hudaybiyya. Year 7: Dhu Qarad, Khaybar and Dhat al-Riqa‘. Year 8: the opening of Mecca, Hunayn and al-Ta’if. Year 9: Tabuk.',
            'The first, al-Abwa, was in Safar of year 2, and the last, Tabuk, in Rajab of year 9: about seven and a half years. The early sources do not agree on every date, or on the order of a few of these, so another book may place one of them a little earlier or later.',
          ],
        },
        {
          heading: 'Which are the great battles of the Prophet?',
          paragraphs: [
            'Seven are singled out as the greatest: Badr, Uhud, the Trench, Khaybar, the opening of Mecca, Hunayn and Tabuk. The table gives each its Hijri month and year, and beside it the date in the common calendar as the historian Montgomery Watt reckoned it. For the Trench, some sources say year 4 and not year 5.',
            'Two of them are told in full in this series so far: [[article:battle-of-badr|the Battle of Badr]] and [[article:battle-of-uhud|the Battle of Uhud]].',
          ],
          figures: [FIGURES.en.seven],
        },
        {
          heading: 'Where did the battles take place?',
          paragraphs: [
            'The best known of them lie around Medina. Uhud is just north of the city, and Badr lies to its south-west. Khaybar is an oasis some 153 kilometres to the north. Mecca lies to the south, and Tabuk, the furthest, is in the far north-west of Arabia, close to today’s border with Jordan.',
          ],
          figures: [FIGURES.en.map],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'How many battles (ghazwas) did the Prophet lead?',
          answer:
            'The best-known count is 27, that of Ibn Sa‘d. Other early counts are 26, 21 and 19. Fighting took place in nine of them.',
        },
        {
          question: 'What was the first ghazwa?',
          answer:
            'Al-Abwa, in Safar of the second year of the Hijra. It is not one of the nine in which there was fighting.',
        },
        {
          question: 'What was the last ghazwa?',
          answer: 'Tabuk, in Rajab of the ninth year of the Hijra.',
        },
        {
          question: 'In which ghazwas was there fighting?',
          answer:
            'In nine: Badr, Uhud, the Trench, Banu Qurayza, Banu al-Mustaliq, Khaybar, the opening of Mecca, Hunayn and al-Ta’if.',
        },
        {
          question: 'What is the difference between a ghazwa and a sariyya?',
          answer: 'A ghazwa is an expedition the Prophet led himself; a sariyya is one he sent out without going.',
        },
      ],
    },
    ar: {
      slug: 'غزوات-الرسول-بالترتيب',
      title: 'غزوات الرسول صلى الله عليه وسلم بالترتيب: عددها وتواريخها',
      description:
        'كم عدد غزوات الرسول صلى الله عليه وسلم، والفرق بين الغزوة والسرية، والغزوات السبع والعشرون مرتبة بالسنوات، والسبع الكبرى بتواريخها، مع خريطة ومصادر.',
      answer:
        'أشهر الأقوال أن غزوات النبي صلى الله عليه وسلم سبع وعشرون غزوة، من السنة الثانية إلى السنة التاسعة للهجرة، وقع القتال في تسع منها. أولها غزوة الأبواء وآخرها غزوة تبوك. وأعظمها سبع: بدر وأحد والخندق وخيبر وفتح مكة وحنين وتبوك.',
      sections: [
        {
          heading: 'كم عدد غزوات الرسول صلى الله عليه وسلم؟',
          paragraphs: [
            'لم يتفق أهل السير على عدد واحد. عدّها ابن سعد سبعًا وعشرين غزوة خرج فيها النبي صلى الله عليه وسلم بنفسه، وتبعه الواقدي. وذكر اثنان من الصحابة أعدادًا أقل: قال زيد بن أرقم رضي الله عنه تسع عشرة، في رواية عند البخاري، وقال جابر بن عبد الله رضي الله عنهما إحدى وعشرين.',
            'وجزء من الخلاف في ما يُعدّ غزوة واحدة. يذكر الطبري أن من قال ستًّا وعشرين جعل خيبر ووادي القرى غزوة واحدة، لأن النبي صلى الله عليه وسلم مضى من الأولى إلى الثانية دون أن يرجع إلى منزله، ومن قال سبعًا وعشرين جعلهما غزوتين. وهذه الصفحة تتبع قائمة السبع والعشرين.',
          ],
          figures: [FIGURES.ar.counts],
        },
        {
          heading: 'ما الفرق بين الغزوة والسرية؟',
          paragraphs: [
            'الغزوة ما خرج فيه النبي صلى الله عليه وسلم بنفسه وقاد المسلمين، سواء وقع قتال أم لم يقع. والسرية ما أرسله ولم يخرج فيه. ويُستثنى من ذلك مؤتة، فقد سُميت غزوة مع أنه لم يخرج فيها.',
            'والسرايا أكثر من الغزوات. عدّها ابن سعد سبعًا وأربعين، وذكر ابن حجر أنها تقارب السبعين، ومجموع الغزوات والسرايا نحو مئة.',
          ],
        },
        {
          heading: 'في كم غزوة وقع القتال؟',
          paragraphs: [
            'في تسع، بحسب ابن إسحاق: بدر وأحد والخندق وبني قريظة وبني المصطلق وخيبر وفتح مكة وحنين والطائف. وفي بقية الغزوات خرج النبي صلى الله عليه وسلم ورجع دون قتال.',
          ],
        },
        {
          heading: 'ما ترتيب غزوات الرسول؟',
          paragraphs: [
            'في السنة الثانية للهجرة: الأبواء، وبواط، وسفوان، والعشيرة، وبدر، والكدر، وبني قينقاع، والسويق. وفي السنة الثالثة: ذي أمر، وبحران، وأحد، وحمراء الأسد. وفي السنة الرابعة: بني النضير، وبدر الآخرة.',
            'وفي السنة الخامسة: دومة الجندل، وبني المصطلق، والخندق، وبني قريظة. وفي السنة السادسة: بني لحيان، والحديبية. وفي السنة السابعة: ذي قرد، وخيبر، وذات الرقاع. وفي السنة الثامنة: فتح مكة، وحنين، والطائف. وفي السنة التاسعة: تبوك.',
            'كانت أولاها، الأبواء، في صفر من السنة الثانية، وآخرها، تبوك، في رجب من السنة التاسعة: نحو سبع سنين ونصف. ولا تتفق المصادر القديمة على كل تاريخ ولا على ترتيب بعضها، فقد تجد في كتاب آخر غزوة متقدمة قليلًا أو متأخرة.',
          ],
        },
        {
          heading: 'ما أعظم غزوات الرسول؟',
          paragraphs: [
            'تُعدّ سبع منها أعظم الغزوات: بدر وأحد والخندق وخيبر وفتح مكة وحنين وتبوك. وفي الجدول شهر كل منها وسنتها بالهجري، وبجواره التاريخ الميلادي كما حسبه المؤرخ مونتغمري وات. وفي الخندق قول آخر: أنها كانت في السنة الرابعة لا الخامسة.',
            'ومنها قصتان مرويتان بالتفصيل في هذه السلسلة حتى الآن: [[article:battle-of-badr|غزوة بدر]] و[[article:battle-of-uhud|غزوة أحد]].',
          ],
          figures: [FIGURES.ar.seven],
        },
        {
          heading: 'أين وقعت الغزوات؟',
          paragraphs: [
            'أشهرها حول المدينة المنورة. فأحد شمال المدينة مباشرة، وبدر إلى الجنوب الغربي منها. وخيبر واحة على بعد نحو 153 كيلومترًا شمالًا. ومكة في الجنوب، وتبوك أبعدها، في أقصى شمال غرب الجزيرة العربية قرب الحدود مع الأردن اليوم.',
          ],
          figures: [FIGURES.ar.map],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'كم عدد غزوات الرسول صلى الله عليه وسلم؟',
          answer:
            'أشهر الأقوال سبع وعشرون، وهو عدّ ابن سعد. ومن الأقوال الأخرى: ست وعشرون، وإحدى وعشرون، وتسع عشرة. ووقع القتال في تسع منها.',
        },
        {
          question: 'ما أول غزوة غزاها الرسول؟',
          answer: 'غزوة الأبواء، في صفر من السنة الثانية للهجرة. وليست من التسع التي وقع فيها قتال.',
        },
        {
          question: 'ما آخر غزوة غزاها الرسول؟',
          answer: 'غزوة تبوك، في رجب من السنة التاسعة للهجرة.',
        },
        {
          question: 'ما الغزوات التي وقع فيها قتال؟',
          answer: 'تسع: بدر وأحد والخندق وبني قريظة وبني المصطلق وخيبر وفتح مكة وحنين والطائف.',
        },
        {
          question: 'ما الفرق بين الغزوة والسرية؟',
          answer: 'الغزوة ما خرج فيه النبي صلى الله عليه وسلم بنفسه، والسرية ما أرسله ولم يخرج فيه.',
        },
      ],
    },
  },
};
