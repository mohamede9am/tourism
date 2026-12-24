import type { Article, SourceLink } from '../../types';
import { SECOND_BATCH } from '../shared';

const SMITHSONIAN_MUMMIES: SourceLink = {
  label: 'Smithsonian Institution: Egyptian Mummies (seventy days, the organs, natron, wrapping, who was mummified)',
  labelAr: 'مؤسسة سميثسونيان: المومياوات المصرية (السبعون يومًا، الأعضاء، النطرون، اللف، ومن كان يُحنَّط)',
  url: 'https://www.si.edu/spotlight/ancient-egypt/mummies',
};
const AUSTRALIAN_MUMMIES: SourceLink = {
  label: 'Australian Museum: How were ancient Egyptians mummified? (forty days in natron, about 1550 to 664 BC)',
  labelAr: 'المتحف الأسترالي: كيف حُنّط المصريون القدماء؟ (أربعون يومًا في النطرون، من نحو 1550 إلى 664 ق.م)',
  url: 'https://australian.museum/learn/cultures/international-collection/ancient-egyptian/how-were-ancient-egyptians-mummified/',
};
const AUSTRALIAN_GODS: SourceLink = {
  label: 'Australian Museum: Religion and gods in ancient Egypt (the four sons of Horus, Anubis)',
  labelAr: 'المتحف الأسترالي: الديانة والآلهة في مصر القديمة (أبناء حورس الأربعة، وأنوبيس)',
  url: 'https://australian.museum/learn/cultures/international-collection/ancient-egyptian/religion-and-gods-in-ancient-egypt/',
};
const SMARTHISTORY: SourceLink = {
  label: 'Smarthistory: The mummification process (no written guide has been found; burials in desert sand)',
  labelAr: 'سمارت هيستوري: عملية التحنيط (لم يُعثر على دليل مكتوب؛ والدفن في رمال الصحراء)',
  url: 'https://smarthistory.org/the-mummification-process',
};
const NATGEO_MUMMIES: SourceLink = {
  label: 'National Geographic: How to Make a Mummy in 70 Days or Less (the priest of Anubis, the end of the custom)',
  labelAr: 'ناشيونال جيوغرافيك: كيف تُصنع مومياء في سبعين يومًا (كاهن أنوبيس، ونهاية العادة)',
  url: 'https://www.nationalgeographic.com/history/history-magazine/article/egyptian-mummification-technique-process-purpose',
};
const NPR_PARADE: SourceLink = {
  label: 'NPR: Royal mummies paraded through Cairo in museum move (3 April 2021; 18 kings and 4 queens)',
  labelAr: 'الإذاعة الوطنية الأمريكية NPR: موكب المومياوات الملكية في القاهرة (3 أبريل 2021؛ 18 ملكًا و4 ملكات)',
  url: 'https://www.npr.org/2021/04/03/984145643/royal-mummies-paraded-through-downtown-cairo-in-museum-move',
};
const SOURCES = [SMITHSONIAN_MUMMIES, AUSTRALIAN_MUMMIES, AUSTRALIAN_GODS, SMARTHISTORY, NATGEO_MUMMIES, NPR_PARADE];

/** How a mummy was made, step by step, and where in Cairo the work can be seen. No picture of a body is shown. */
export const mummification: Article = {
  id: 'mummification-step-by-step',
  kind: 'history',
  topicIds: ['ancient-egypt-history'],
  attractionIds: ['nmec', 'egyptian-museum'],
  primaryTourId: 'museums-day',
  publishedAt: SECOND_BATCH,
  updatedAt: SECOND_BATCH,
  t: {
    en: {
      slug: 'mummification-step-by-step',
      title: 'Mummification step by step: how Egypt made mummies',
      description:
        'How the ancient Egyptians made a mummy in about 70 days: the organs, the natron salt, the wrapping and the amulets, and where to see mummies in Cairo.',
      answer:
        'Mummification took about seventy days. Embalmers removed the brain and most of the organs, left the heart in place, dried the body with a salt called natron for about forty days, filled and oiled it, then wrapped it in hundreds of yards of linen with amulets between the layers. The aim was a body its owner’s spirit could recognise.',
      sections: [
        {
          heading: 'What were the steps of mummification?',
          paragraphs: [
            'No Egyptian handbook for the work has been found. What we know comes from the mummies themselves, from Egyptian texts, and from the Greek historian Herodotus, who described it around 450 BC. The steps below are the most careful version, the one used for kings and high officials from about 1550 to 664 BC.',
            'It was done by special priests. They needed to know the prayers and the rituals, and also anatomy.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'From the first cut to the last shroud',
              items: [
                { title: 'The brain', text: 'Drawn out through the nostrils with hooked instruments.' },
                { title: 'The organs', text: 'Taken out through a cut, usually on the left side. The heart stays.' },
                { title: 'Natron', text: 'The body is packed in this salt, inside and out, for about 40 days.' },
                { title: 'Filling', text: 'Linen and other materials give the body back its shape.' },
                { title: 'Resin', text: 'A warm resin coats the skin and the first layers of linen.' },
                { title: 'Wrapping', text: 'Strips of linen, with amulets and written prayers between them.' },
              ],
            },
          ],
        },
        {
          heading: 'How long did mummification take?',
          paragraphs: [
            'About seventy days in all. The drying took more than half of that: some forty days under natron, a natural salt that draws water out of the body. The rest went on cleaning, filling, coating and wrapping, with prayers along the way.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'Mummification in three numbers',
              items: [
                { value: 'About 70', label: 'days from start to finish' },
                { value: 'About 40', label: 'days under natron salt' },
                { value: 'Hundreds', label: 'of yards of linen for one mummy' },
              ],
            },
          ],
        },
        {
          heading: 'Why did they leave the heart?',
          paragraphs: [
            'Because they believed it was the centre of a person: of their being and their intelligence. The brain was the first thing to be taken out.',
            'Four other organs were kept, but outside the body. The stomach, the liver, the lungs and the intestines were dried and placed in four containers that we call canopic jars. Each was under the protection of one of the four sons of Horus. In later mummies the organs were wrapped and put back, yet the jars were still placed in the tomb, sometimes empty.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Four jars and their four guardians',
              columns: ['Organ', 'Guardian', 'His head'],
              rows: [
                ['Liver', 'Imsety', 'A man'],
                ['Lungs', 'Hapy', 'A baboon'],
                ['Stomach', 'Duamutef', 'A jackal'],
                ['Intestines', 'Qebehsenuef', 'A falcon'],
              ],
            },
          ],
        },
        {
          heading: 'Who was mummified?',
          paragraphs: [
            'Pharaohs, as a rule, and often nobles and officials. Ordinary people only now and then, because it was expensive. Some animals were mummified too, for religious reasons: sacred bulls, cats, baboons, birds, crocodiles. At [[attraction:saqqara|Saqqara]] the bulls of Apis have underground galleries of their own, the Serapeum.',
            'The earliest mummies were probably an accident. The dead were laid in shallow pits in the desert, and the hot dry sand preserved them. Doing it on purpose began around 2600 BC, and the custom faded as Christianity spread.',
          ],
        },
        {
          heading: 'Where can you see mummies in Cairo?',
          paragraphs: [
            'At [[attraction:nmec|the National Museum of Egyptian Civilization]]. On 3 April 2021 twenty-two royal mummies, 18 kings and 4 queens, were driven across the city to it in a night parade, and they now rest in a hall below the main gallery. Go in quietly: these are people. The museum allows photos only where a hall is marked for them, so ask before you raise a phone.',
            'What was buried with the dead, from coffins to jars, is at [[attraction:egyptian-museum|the Egyptian Museum]] on Tahrir Square. Our museums day visits both. For the gods named here, see [[article:egyptian-gods|who the Egyptian gods were]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'How long did it take to make a mummy?',
          answer: 'About seventy days, of which around forty were spent drying the body in natron, a natural salt.',
        },
        {
          question: 'Why did the Egyptians mummify the dead?',
          answer:
            'They believed the spirit had to recognise its own body and return to it, so the body had to last and to look like the person.',
        },
        {
          question: 'Which organ was left inside a mummy?',
          answer: 'The heart. The Egyptians believed it was the centre of a person’s being and intelligence.',
        },
        {
          question: 'Where are the royal mummies now?',
          answer:
            'At the National Museum of Egyptian Civilization in Cairo. They were moved there from the Egyptian Museum on 3 April 2021.',
        },
      ],
    },
    ar: {
      slug: 'خطوات-التحنيط-عند-المصريين-القدماء',
      title: 'التحنيط خطوة بخطوة: كيف صنع المصريون المومياء؟',
      description:
        'كيف حنّط المصريون القدماء موتاهم في نحو سبعين يومًا: الأعضاء وملح النطرون واللفائف والتمائم، ولماذا تركوا القلب، وأين ترى المومياوات في القاهرة.',
      answer:
        'استغرق التحنيط نحو سبعين يومًا. كان المحنّطون يُخرجون المخ ومعظم الأعضاء ويتركون القلب في مكانه، ثم يجففون الجسد بملح النطرون نحو أربعين يومًا، ويحشونه ويدهنونه، ثم يلفّونه بمئات الأمتار من الكتان وبين طبقاته التمائم. والغاية جسد تعرفه روح صاحبه حين تعود إليه.',
      sections: [
        {
          heading: 'ما خطوات التحنيط؟',
          paragraphs: [
            'لم يُعثر على كتاب مصري يشرح العمل. ما نعرفه جاء من المومياوات نفسها، ومن نصوص مصرية، ومما كتبه المؤرخ اليوناني هيرودوت نحو عام 450 ق.م. والخطوات التالية هي أكثر الطرق إتقانًا، وكانت للملوك وكبار الموظفين من نحو 1550 إلى 664 ق.م.',
            'وكان يقوم بها كهنة مختصون يعرفون الأدعية والطقوس، ويعرفون تشريح الجسد أيضًا.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'من أول شق إلى آخر كفن',
              items: [
                { title: 'المخ', text: 'يُسحب من الأنف بأدوات معقوفة.' },
                { title: 'الأعضاء', text: 'تُخرج من شق يكون عادة في الجانب الأيسر، ويبقى القلب.' },
                { title: 'النطرون', text: 'يُغطى الجسد بهذا الملح من الداخل والخارج نحو 40 يومًا.' },
                { title: 'الحشو', text: 'كتان ومواد أخرى تعيد إلى الجسد شكله.' },
                { title: 'الراتنج', text: 'راتنج دافئ يغطي الجلد وأول طبقات الكتان.' },
                { title: 'اللف', text: 'شرائط من الكتان بينها تمائم وأدعية مكتوبة.' },
              ],
            },
          ],
        },
        {
          heading: 'كم كان يستغرق التحنيط؟',
          paragraphs: [
            'نحو سبعين يومًا في المجموع. أكثر من نصفها للتجفيف: قرابة أربعين يومًا تحت النطرون، وهو ملح طبيعي يسحب الماء من الجسد. وما بقي كان للتنظيف والحشو والدهن واللف، والأدعية ترافق العمل.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'التحنيط في ثلاثة أرقام',
              items: [
                { value: 'نحو 70', label: 'يومًا من البداية إلى النهاية' },
                { value: 'نحو 40', label: 'يومًا تحت ملح النطرون' },
                { value: 'مئات', label: 'الأمتار من الكتان للمومياء الواحدة' },
              ],
            },
          ],
        },
        {
          heading: 'لماذا تركوا القلب في مكانه؟',
          paragraphs: [
            'لأنهم رأوا فيه مركز الإنسان: كيانه وعقله. أما المخ فكان أول ما يُخرج.',
            'وحفظوا أربعة أعضاء أخرى لكن خارج الجسد. فكانت المعدة والكبد والرئتان والأمعاء تُجفف وتوضع في أربع أوانٍ نسميها اليوم الأواني الكانوبية، وكل إناء في حماية واحد من أبناء حورس الأربعة. وفي عصور لاحقة صارت الأعضاء تُلف وتُعاد إلى الجسد، ومع ذلك ظلت الأواني توضع في المقبرة ولو فارغة.',
          ],
          figures: [
            {
              type: 'table',
              title: 'أربع أوانٍ وحراسها الأربعة',
              columns: ['العضو', 'الحارس', 'رأسه'],
              rows: [
                ['الكبد', 'إمستي', 'إنسان'],
                ['الرئتان', 'حابي', 'قرد البابون'],
                ['المعدة', 'دواموتف', 'ابن آوى'],
                ['الأمعاء', 'قبح سنوف', 'صقر'],
              ],
            },
          ],
        },
        {
          heading: 'من الذين كانوا يُحنَّطون؟',
          paragraphs: [
            'الملوك في العادة، وكثير من النبلاء والموظفين. أما عامة الناس فقليلًا، لأن التكلفة كانت عالية. وحُنّطت حيوانات أيضًا لأسباب دينية: العجول المقدسة والقطط وقرود البابون والطيور والتماسيح. وفي [[attraction:saqqara|سقارة]] سراديب كاملة لعجول أبيس تُسمى السرابيوم.',
            'ويُرجَّح أن أقدم المومياوات جاءت مصادفة: كان الموتى يُدفنون في حفر قليلة العمق في الصحراء فيحفظهم الرمل الحار الجاف. ثم صار التحنيط مقصودًا منذ نحو 2600 ق.م، وتراجع مع انتشار المسيحية.',
          ],
        },
        {
          heading: 'أين ترى المومياوات في القاهرة؟',
          paragraphs: [
            'في [[attraction:nmec|المتحف القومي للحضارة المصرية]]. ففي 3 أبريل 2021 عبرت المدينة إليه 22 مومياء ملكية، 18 ملكًا و4 ملكات، في موكب ليلي، وهي اليوم في قاعة أسفل القاعة الرئيسية. ادخلها بهدوء فهؤلاء بشر. ولا يُسمح بالتصوير في المتحف إلا في القاعات المصرح فيها، فاسأل قبل أن ترفع هاتفك.',
            'أما ما كان يُدفن مع الموتى من توابيت وأوانٍ ففي [[attraction:egyptian-museum|المتحف المصري]] بميدان التحرير. ويوم المتاحف عندنا يجمع الاثنين. ولمعرفة الأسماء التي مرت هنا اقرأ [[article:egyptian-gods|آلهة مصر القديمة: من هم؟]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'كم يومًا كان يستغرق التحنيط؟',
          answer: 'نحو سبعين يومًا، منها قرابة أربعين لتجفيف الجسد بالنطرون، وهو ملح طبيعي.',
        },
        {
          question: 'لماذا حنّط المصريون القدماء موتاهم؟',
          answer: 'كانوا يعتقدون أن الروح لا بد أن تعرف جسدها وتعود إليه، فأرادوا جسدًا يبقى ويشبه صاحبه.',
        },
        {
          question: 'ما العضو الذي كان يُترك داخل المومياء؟',
          answer: 'القلب، لأنهم اعتقدوا أنه مركز كيان الإنسان وعقله.',
        },
        {
          question: 'أين توجد المومياوات الملكية الآن؟',
          answer: 'في المتحف القومي للحضارة المصرية بالقاهرة، وقد نُقلت إليه من المتحف المصري في 3 أبريل 2021.',
        },
      ],
    },
  },
};
