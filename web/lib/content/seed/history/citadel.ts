import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { ARCHNET_CITADEL, CAIRO_GOV_CITADEL, CAIRO_GOV_CITADEL_VISIT, UNESCO_CAIRO } from './sources';

export const citadel: Article = {
  id: 'cairo-citadel-history',
  kind: 'history',
  topicIds: ['islamic-cairo-history'],
  attractionIds: ['citadel', 'sultan-hassan'],
  primaryTourId: 'old-city',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'cairo-citadel-history',
      title: 'The Citadel of Cairo: seven centuries on one hill',
      description:
        'Who built the Citadel of Cairo, why it stands where it does, and what the mosques and museums inside it tell you about who ruled Egypt.',
      answer:
        'Salah al-Din began the Citadel in 1176, on the Mokattam hills, to join Cairo and Fustat and defend them against the Crusaders. It was finished after his death. Egypt’s rulers lived and governed there for about 700 years, and each age left a mosque: Mamluk, Ottoman and, last, Muhammad Ali’s.',
      sections: [
        {
          heading: 'Who built the Citadel, and why?',
          paragraphs: [
            'Salah al-Din, the founder of the Ayyubid dynasty, began it in 1176. The first building was carried out between 1176 and 1183, as a royal residence and a barracks.',
            'He wanted to join Cairo and Fustat, the two largest cities of Egypt at the time, and to defend them against the Crusaders. The work was not finished in his lifetime; it was completed under Sultan al-Kamil.',
          ],
        },
        {
          heading: 'Why does it stand on a hill?',
          paragraphs: [
            'The Citadel sits on the Mokattam hills, above the old city. Its northern part, known as the Fortress, was the military garrison, and it still has the round and square towers built by Salah al-Din and al-Kamil.',
          ],
        },
        {
          heading: 'How long was it the seat of power?',
          paragraphs: [
            'About 700 years. Most of Egypt’s rulers lived there, and Muhammad Ali was the last of them. The Citadel saw the end of Mamluk rule, the arrival of the Ottomans and the start of Muhammad Ali’s dynasty.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Each age of rule left a building inside the walls',
              items: [
                { label: 'Salah al-Din begins the Citadel', period: '1176' },
                { label: 'First residence and barracks built', period: '1176–1183' },
                { label: 'Mosque of al-Nasir Muhammad', period: '13th–14th century', note: 'Mamluk' },
                {
                  label: 'Mosque of Suleyman Pasha',
                  period: '16th century',
                  note: 'The first Ottoman-style mosque here',
                },
                { label: 'Mosque of Muhammad Ali', period: '1830–1849' },
                { label: 'Military Museum opens', period: '1949' },
              ],
            },
          ],
        },
        {
          heading: 'What is the large mosque on top?',
          paragraphs: [
            'The Mosque of Muhammad Ali, the best-known landmark of the Citadel. It is also called the Alabaster Mosque, after the stone that covers it. Muhammad Ali began it in 1830, and work went on until his death in 1849. He is buried inside.',
          ],
        },
        {
          heading: 'What else is inside the walls?',
          paragraphs: [
            'Two older mosques, which most visitors walk past: the mosque of the Mamluk sultan al-Nasir Muhammad, and the 16th-century mosque of Suleyman Pasha. There is also the Military Museum, opened in 1949 in what had been a residence of Muhammad Ali and his family.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Three mosques inside the walls, one from each age',
              columns: ['Mosque', 'Age', 'When'],
              rows: [
                ['Al-Nasir Muhammad', 'Mamluk', '13th–14th century'],
                ['Suleyman Pasha', 'Ottoman', '16th century'],
                ['Muhammad Ali', 'The age of Muhammad Ali', '1830–1849'],
              ],
            },
          ],
        },
      ],
      sources: [CAIRO_GOV_CITADEL, CAIRO_GOV_CITADEL_VISIT, ARCHNET_CITADEL, UNESCO_CAIRO],
      faq: [
        {
          question: 'Is the Citadel the same as the Mosque of Muhammad Ali?',
          answer:
            'No. The mosque is one building inside the Citadel, and a late one: it was begun in 1830, more than six centuries after the Citadel.',
        },
        {
          question: 'Did Salah al-Din finish the Citadel?',
          answer: 'No. It was not finished in his lifetime and was completed under Sultan al-Kamil.',
        },
      ],
    },
    ar: {
      slug: 'تاريخ-قلعة-صلاح-الدين',
      title: 'قلعة صلاح الدين: سبعة قرون على تل واحد',
      description: 'من بنى قلعة القاهرة، ولماذا تقوم في مكانها، وماذا تخبرك مساجدها ومتاحفها عمن حكموا مصر.',
      answer:
        'بدأ صلاح الدين بناء القلعة عام 1176 على تلال المقطم، ليصل بين القاهرة والفسطاط ويحميهما من الصليبيين، واكتمل بناؤها بعد وفاته. سكنها حكام مصر وحكموا منها نحو 700 سنة، وترك كل عصر فيها مسجدًا: المملوكي ثم العثماني ثم مسجد محمد علي.',
      sections: [
        {
          heading: 'من بنى القلعة ولماذا؟',
          paragraphs: [
            'بدأها صلاح الدين، مؤسس الدولة الأيوبية، عام 1176. وجرى البناء الأول بين عامي 1176 و1183، مقرًا للحاكم وثكنة للجند.',
            'أراد أن يصل بين القاهرة والفسطاط، أكبر مدينتين في مصر حينها، وأن يحميهما من الصليبيين. ولم يكتمل العمل في حياته، بل اكتمل في عهد السلطان الكامل.',
          ],
        },
        {
          heading: 'لماذا تقوم على تل؟',
          paragraphs: [
            'تقع القلعة على تلال المقطم، فوق المدينة القديمة. قسمها الشمالي، المعروف بالحصن، كان مقر الحامية العسكرية، وما زالت فيه الأبراج المستديرة والمربعة التي بناها صلاح الدين والكامل.',
          ],
        },
        {
          heading: 'كم بقيت مقرًا للحكم؟',
          paragraphs: [
            'نحو 700 سنة. سكنها أغلب حكام مصر، وكان محمد علي آخرهم. وشهدت القلعة نهاية حكم المماليك ومجيء العثمانيين وبداية أسرة محمد علي.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'ترك كل عصر من عصور الحكم بناءً داخل الأسوار',
              items: [
                { label: 'صلاح الدين يبدأ القلعة', period: '1176' },
                { label: 'بناء المقر والثكنة', period: '1176–1183' },
                { label: 'جامع الناصر محمد', period: 'القرن 13–14', note: 'مملوكي' },
                { label: 'جامع سليمان باشا', period: 'القرن 16', note: 'أول مسجد على الطراز العثماني هنا' },
                { label: 'جامع محمد علي', period: '1830–1849' },
                { label: 'افتتاح المتحف الحربي', period: '1949' },
              ],
            },
          ],
        },
        {
          heading: 'ما المسجد الكبير في أعلاها؟',
          paragraphs: [
            'جامع محمد علي، أشهر معالم القلعة. ويُعرف كذلك بجامع المرمر، نسبة إلى الحجر الذي يكسوه. بدأه محمد علي عام 1830، واستمر العمل فيه حتى وفاته عام 1849، ودُفن بداخله.',
          ],
        },
        {
          heading: 'ماذا يوجد أيضًا داخل الأسوار؟',
          paragraphs: [
            'مسجدان أقدم يمر بهما أغلب الزوار دون توقف: جامع السلطان المملوكي الناصر محمد، وجامع سليمان باشا من القرن السادس عشر. وهناك المتحف الحربي، الذي افتُتح عام 1949 في مبنى كان مقرًا لإقامة محمد علي وأسرته.',
          ],
          figures: [
            {
              type: 'table',
              title: 'ثلاثة مساجد داخل الأسوار، واحد من كل عصر',
              columns: ['المسجد', 'العصر', 'متى'],
              rows: [
                ['الناصر محمد', 'المملوكي', 'القرن 13–14'],
                ['سليمان باشا', 'العثماني', 'القرن 16'],
                ['محمد علي', 'عصر محمد علي', '1830–1849'],
              ],
            },
          ],
        },
      ],
      sources: [CAIRO_GOV_CITADEL, CAIRO_GOV_CITADEL_VISIT, ARCHNET_CITADEL, UNESCO_CAIRO],
      faq: [
        {
          question: 'هل القلعة هي نفسها جامع محمد علي؟',
          answer: 'لا. الجامع مبنى واحد داخل القلعة، وهو متأخر: بدأ بناؤه عام 1830، بعد القلعة بأكثر من ستة قرون.',
        },
        {
          question: 'هل أكمل صلاح الدين بناء القلعة؟',
          answer: 'لا. لم تكتمل في حياته، واكتملت في عهد السلطان الكامل.',
        },
      ],
    },
  },
};
