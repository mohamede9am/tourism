import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { ARCHNET_AZHAR, ARCHNET_HASAN, MIT_AZHAR, SMARTHISTORY_HASAN, UNESCO_CAIRO } from './sources';
import { MAP_NOTE, mapOfPlaces } from '../place-map';

export const threeMosques: Article = {
  id: 'three-mosques-three-ages',
  kind: 'history',
  topicIds: ['islamic-cairo-history', 'religious-landmarks'],
  attractionIds: ['ibn-tulun', 'al-azhar', 'sultan-hassan'],
  primaryTourId: 'old-city',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'ibn-tulun-al-azhar-sultan-hasan-mosques',
      title: 'Three mosques, three ages of Cairo',
      description:
        'Ibn Tulun, al-Azhar and Sultan Hasan: when each mosque was built, by whom, and what to look for in each one.',
      answer:
        'Three mosques tell most of Cairo’s story. Ibn Tulun’s, built in 876–879, is older than the city itself. Al-Azhar was founded in 970 as the mosque of the new Fatimid city. Sultan Hasan’s complex, built in 1356–1363, is the great work of the Mamluks. Nearly five centuries separate the first from the last.',
      sections: [
        {
          heading: 'Which is the oldest?',
          paragraphs: [
            'The Mosque of Ibn Tulun, built between 876 and 879, before Cairo was founded. Look for two things: the spiral minaret, and the arcades set evenly around a large square court.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Nearly five centuries from the first mosque to the last',
              items: [
                { label: 'Mosque of Ibn Tulun', period: '876–879', note: 'Before Cairo was founded' },
                { label: 'Cairo founded', period: '969' },
                { label: 'Al-Azhar founded', period: '970', note: 'Fatimid' },
                { label: 'First Friday prayer at al-Azhar', period: '972' },
                { label: 'First organised teaching at al-Azhar', period: '988' },
                { label: 'Complex of Sultan Hasan', period: '1356–1363', note: 'Mamluk' },
              ],
            },
          ],
        },
        {
          heading: 'Why does al-Azhar matter so much?',
          paragraphs: [
            'It was built for the new city. Jawhar al-Siqilli, the Fatimid general who conquered Egypt, founded it in 970 as the congregational mosque of al-Qahira, the city we call Cairo. The first Friday prayer was held there in 972.',
            'Teaching began soon after. The first organised teaching at al-Azhar dates from 988, when 35 scholars were housed nearby and paid to teach. It went on to become a leading centre of Islamic learning.',
          ],
        },
        {
          heading: 'What makes Sultan Hasan’s mosque different?',
          paragraphs: [
            'Its scale, and what it combines. The complex was built between 1356 and 1363 and held a madrasa, a congregational mosque and a mausoleum in one building. It stands across from the Citadel.',
            'Inside, four great vaulted halls open onto the central courtyard, and the madrasa housed four separate schools of Sunni law, each in its own corner of the building.',
          ],
          figures: [
            {
              type: 'table',
              title: 'The three mosques side by side',
              columns: ['Mosque', 'Built', 'Age', 'What to look for'],
              rows: [
                [
                  'Ibn Tulun',
                  '876–879',
                  'Before Cairo was founded',
                  'The spiral minaret and the arcades around a large square court',
                ],
                [
                  'Al-Azhar',
                  'Founded 970',
                  'Fatimid',
                  'The mosque of the new city, where organised teaching began in 988',
                ],
                [
                  'Sultan Hasan',
                  '1356–1363',
                  'Mamluk',
                  'A madrasa, a mosque and a mausoleum in one building, around four vaulted halls',
                ],
              ],
            },
          ],
        },
        {
          heading: 'Can I see all three in one day?',
          paragraphs: [
            'Yes. Ibn Tulun and Sultan Hasan are close to [[article:cairo-citadel-history|the Citadel]], and al-Azhar stands beside [[article:khan-el-khalili-and-al-muizz|Khan el-Khalili]]. Seen in the order they were built, they take you from the city before Cairo to the height of Mamluk rule.',
          ],
          figures: [
            mapOfPlaces({
              title: 'Where the three mosques stand',
              stops: [
                { id: 'ibn-tulun', label: 'Ibn Tulun', note: 'Built 876–879' },
                { id: 'sultan-hassan', label: 'Sultan Hasan', note: 'Built 1356–1363' },
                { id: 'al-azhar', label: 'Al-Azhar', note: 'Founded 970' },
              ],
              routes: [
                [0, 1],
                [1, 2],
              ],
              caption: MAP_NOTE.en,
            }),
          ],
        },
      ],
      sources: [UNESCO_CAIRO, ARCHNET_AZHAR, MIT_AZHAR, ARCHNET_HASAN, SMARTHISTORY_HASAN],
      faq: [
        {
          question: 'Is al-Azhar the oldest mosque in Cairo?',
          answer:
            'No. The Mosque of Ibn Tulun, built in 876–879, is about a century older. Al-Azhar was founded in 970.',
        },
        {
          question: 'Who built the Mosque of Sultan Hasan?',
          answer: 'The Mamluk sultan Hasan. The complex was built between 1356 and 1363.',
        },
      ],
    },
    ar: {
      slug: 'ابن-طولون-والأزهر-والسلطان-حسن',
      title: 'ثلاثة مساجد وثلاثة عصور من تاريخ القاهرة',
      description: 'ابن طولون والأزهر والسلطان حسن: متى بُني كل مسجد، ومن بناه، وما الذي تبحث عنه في كل واحد.',
      answer:
        'ثلاثة مساجد تحكي أغلب تاريخ القاهرة. جامع ابن طولون، المبني في 876–879، أقدم من المدينة نفسها. والأزهر تأسس عام 970 جامعًا للمدينة الفاطمية الجديدة. ومجموعة السلطان حسن، المبنية في 1356–1363، أعظم أعمال المماليك. ويفصل بين الأول والأخير نحو خمسة قرون.',
      sections: [
        {
          heading: 'أيها الأقدم؟',
          paragraphs: [
            'جامع ابن طولون، المبني بين عامي 876 و879، قبل تأسيس القاهرة. ابحث فيه عن شيئين: المئذنة الحلزونية، والأروقة المتناسقة حول صحن مربع واسع.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'نحو خمسة قرون من أول مسجد إلى آخرها',
              items: [
                { label: 'جامع ابن طولون', period: '876–879', note: 'قبل تأسيس القاهرة' },
                { label: 'تأسيس القاهرة', period: '969' },
                { label: 'تأسيس الأزهر', period: '970', note: 'فاطمي' },
                { label: 'أول صلاة جمعة في الأزهر', period: '972' },
                { label: 'أول تدريس منتظم في الأزهر', period: '988' },
                { label: 'مجموعة السلطان حسن', period: '1356–1363', note: 'مملوكي' },
              ],
            },
          ],
        },
        {
          heading: 'لماذا للأزهر هذه المكانة؟',
          paragraphs: [
            'بُني للمدينة الجديدة. أسسه جوهر الصقلي، القائد الفاطمي الذي فتح مصر، عام 970 جامعًا للقاهرة. وأقيمت فيه أول صلاة جمعة عام 972.',
            'وبدأ التدريس بعد ذلك بقليل. يعود أول تدريس منتظم في الأزهر إلى عام 988، حين أُسكن 35 عالمًا بالقرب منه وأُجريت لهم رواتب للتدريس. ثم صار من أبرز مراكز العلوم الإسلامية.',
          ],
        },
        {
          heading: 'ما الذي يميز مسجد السلطان حسن؟',
          paragraphs: [
            'حجمه، وما يجمعه. بُنيت المجموعة بين عامي 1356 و1363، وضمت مدرسة وجامعًا وضريحًا في مبنى واحد. وهي تقوم في مواجهة القلعة.',
            'في الداخل أربعة إيوانات كبيرة تنفتح على الصحن الأوسط، وكانت المدرسة تضم أربع مدارس مستقلة للمذاهب السنية، كل واحدة في ركن من المبنى.',
          ],
          figures: [
            {
              type: 'table',
              title: 'المساجد الثلاثة جنبًا إلى جنب',
              columns: ['المسجد', 'البناء', 'العصر', 'ابحث فيه عن'],
              rows: [
                ['ابن طولون', '876–879', 'قبل تأسيس القاهرة', 'المئذنة الحلزونية والأروقة حول صحن مربع واسع'],
                ['الأزهر', 'تأسس عام 970', 'الفاطمي', 'جامع المدينة الجديدة، وبدأ فيه التدريس المنتظم عام 988'],
                ['السلطان حسن', '1356–1363', 'المملوكي', 'مدرسة وجامع وضريح في مبنى واحد حول أربعة إيوانات'],
              ],
            },
          ],
        },
        {
          heading: 'هل يمكن أن أرى الثلاثة في يوم واحد؟',
          paragraphs: [
            'نعم. ابن طولون والسلطان حسن قريبان من [[article:cairo-citadel-history|القلعة]]، والأزهر بجوار [[article:khan-el-khalili-and-al-muizz|خان الخليلي]]. وإذا رأيتها بترتيب بنائها انتقلت من المدينة التي سبقت القاهرة إلى أوج حكم المماليك.',
          ],
          figures: [
            mapOfPlaces({
              title: 'مواقع المساجد الثلاثة',
              stops: [
                { id: 'ibn-tulun', label: 'ابن طولون', note: 'بُني 876–879' },
                { id: 'sultan-hassan', label: 'السلطان حسن', note: 'بُني 1356–1363' },
                { id: 'al-azhar', label: 'الأزهر', note: 'تأسس عام 970' },
              ],
              routes: [
                [0, 1],
                [1, 2],
              ],
              caption: MAP_NOTE.ar,
            }),
          ],
        },
      ],
      sources: [UNESCO_CAIRO, ARCHNET_AZHAR, MIT_AZHAR, ARCHNET_HASAN, SMARTHISTORY_HASAN],
      faq: [
        {
          question: 'هل الأزهر أقدم مساجد القاهرة؟',
          answer: 'لا. جامع ابن طولون، المبني في 876–879، أقدم منه بنحو قرن. وتأسس الأزهر عام 970.',
        },
        {
          question: 'من بنى مسجد السلطان حسن؟',
          answer: 'السلطان المملوكي حسن. وبُنيت المجموعة بين عامي 1356 و1363.',
        },
      ],
    },
  },
};
