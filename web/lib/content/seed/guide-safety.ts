import type { Article, SourceLink } from '../types';
import { DRAFT, SECOND_BATCH } from './shared';

const US_ADVISORY: SourceLink = {
  label: 'U.S. Department of State: Egypt Travel Advisory, Level 2, issued 24 November 2026',
  labelAr: 'وزارة الخارجية الأمريكية: تحذير السفر إلى مصر، المستوى الثاني، صدر في 24 نوفمبر 2026',
  url: 'https://travel.state.gov/en/international-travel/travel-advisories/egypt.html',
};
const CANADA_ADVICE: SourceLink = {
  label: 'Government of Canada: Egypt travel advice, “exercise a high degree of caution”, updated 1 December 2026',
  labelAr: 'حكومة كندا: نصائح السفر إلى مصر، «توخَّ درجة عالية من الحذر»، تحديث 1 ديسمبر 2026',
  url: 'https://travel.gc.ca/destinations/egypt',
};
const AUSTRALIA_ADVICE: SourceLink = {
  label: 'Australian Government, Smartraveller: Egypt travel advice, “exercise a high degree of caution”',
  labelAr: 'الحكومة الأسترالية، Smartraveller: نصائح السفر إلى مصر، «توخَّ درجة عالية من الحذر»',
  url: 'https://www.smartraveller.gov.au/destinations/africa/egypt',
};
const SOURCES = [US_ADVISORY, CANADA_ADVICE, AUSTRALIA_ADVICE];

/**
 * We sell tours, so this page does not give our opinion of how safe Cairo is. It reports what three governments
 * tell their own citizens, with the date of each page, and says plainly what a private tour changes and what it
 * does not. Read on 23 December 2026; the advice changes, and the official pages are the ones to trust.
 */
export const safetyGuide: Article = {
  id: 'is-cairo-safe',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['khan-el-khalili', 'giza-pyramids', 'citadel'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: SECOND_BATCH,
  t: {
    en: {
      slug: 'is-cairo-safe',
      title: 'Is Cairo safe to visit? What the official advice says',
      description:
        'What the American, Canadian and Australian governments say about travelling to Egypt, the risks they name in Cairo, and the habits that deal with them.',
      answer:
        'The United States, Canada and Australia all place Egypt at the second of their four advice levels: travel, with increased caution. Their “do not travel” warnings cover North Sinai and the border regions, not Cairo. In Cairo the everyday risks they name are petty theft, overcharging, harassment of women and traffic.',
      sections: [
        {
          heading: 'What do governments say about travelling to Egypt?',
          paragraphs: [
            'The U.S. Department of State rates Egypt Level 2, “exercise increased caution”, in an advisory issued on 24 November 2026. Canada and Australia both say “exercise a high degree of caution”. In each system that is the second level of four, below the levels that tell people to reconsider or not to go.',
            'The reasons they give are terrorism, crime and health. All three warn of a threat of terrorism in Egypt. Canada and Australia say an attack could happen at any time, and Canada adds that this includes Cairo; it also notes a large and visible security presence across the country. We are not in a position to weigh that risk for you, so we point you to their pages, which are updated when things change.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Three governments, the same level: the second of four',
              columns: ['Government', 'Advice for Egypt', 'Date of the page'],
              rows: [
                ['United States', 'Level 2: exercise increased caution', 'Issued 24 November 2026'],
                ['Canada', 'Exercise a high degree of caution', 'Updated 1 December 2026'],
                ['Australia', 'Exercise a high degree of caution', 'Read 23 December 2026'],
              ],
            },
          ],
        },
        {
          heading: 'Which parts of Egypt do they warn against?',
          paragraphs: [
            'Places far from Cairo. The U.S. advisory says not to travel to Central and Northern Sinai or to the Libyan and Sudanese border regions, and to reconsider travel to the Western and Libyan Deserts. Australia says not to travel to North Sinai.',
            'Cairo and Giza are not in any of those areas. Neither are Saqqara, Dahshur and Memphis, which lie just south of Giza.',
          ],
        },
        {
          heading: 'What are the everyday risks in Cairo?',
          paragraphs: [
            'Small ones, mostly. The U.S. advisory describes crime in Cairo as moderate and says most crimes against foreigners are crimes of opportunity, such as purse snatching and pickpocketing. Australia describes crime in Cairo as generally low, with violent crime rare, though it can occur.',
            'At the sights, the complaint is money. The advisories warn of overcharging and scams in tourist areas, of taxi drivers who overcharge, and of vendors at archaeological sites who hand you a “free” gift and then ask to be paid. The U.S. advisory also says the government has improved security at tourist sites and that most have tourist police, who are the people to go to.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Five habits that deal with most of it',
              items: [
                { title: 'Keep valuables close', text: 'In crowds and markets, where pickpockets work.' },
                { title: 'Agree the price first', text: 'Or use a ride-share app, as the U.S. advisory suggests.' },
                { title: 'Refuse “free” gifts', text: 'At the sites, a gift in your hand becomes a bill.' },
                { title: 'Do not go alone at night', text: 'The U.S. advisory’s own advice.' },
                { title: 'Find the tourist police', text: 'They are at most sites, and they take reports.' },
              ],
            },
          ],
        },
        {
          heading: 'Is Cairo safe for women travelling alone?',
          paragraphs: [
            'The advisories are direct about this. The U.S. one says harassment of women, foreigners included, is a problem in Egypt, from comments and gestures to unwanted contact. Australia tells women travelling alone to take extra care and notes that harassment can come from taxi drivers.',
            'Their practical advice: do not travel alone at night, use ride-share apps or licensed taxis and check that the driver matches the app, and dress conservatively. Australia suggests dresses to the knee or longer and long sleeves for women, and no shorts for men outside tourist areas.',
          ],
        },
        {
          heading: 'What about traffic?',
          paragraphs: [
            'It is the risk visitors notice first. The U.S. advisory calls driving in Egypt extremely dangerous: many of Cairo’s traffic lights do not work, drivers often ignore the rules, and pedestrians must take great care because crossings are rare. Australia describes the Cairo Metro as generally reliable.',
            'This is one thing a private tour does change. On our tours a driver takes you from your hotel to each site and back, so you are not crossing main roads or bargaining for rides between stops.',
          ],
        },
        {
          heading: 'Which rules catch visitors out?',
          paragraphs: [
            'Drones are banned, even small ones, and are confiscated on arrival. It is illegal to remove, damage or buy antiquities. During Ramadan, the Australian advice is not to eat, drink or smoke in public in front of people who are fasting.',
            'On paperwork, see [[article:egypt-tourist-visa|the Egypt tourist visa]]. On heat, which is a real factor from June to August, see [[article:best-time-to-visit-cairo|the best time to visit Cairo]].',
          ],
        },
        {
          heading: 'So should you go?',
          paragraphs: [
            'That is your decision, and the official pages are the place to make it. We read them on 23 December 2026; they may have changed since, and the links are in the sources below.',
            'What we can tell you is what we do: your own guide and a private car, from your hotel door and back to it, on a day whose every stop is listed on the tour page before you book.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Is Cairo safe for tourists right now?',
          answer:
            'The American, Canadian and Australian governments advise travelling to Egypt with increased caution, the second of their four levels, and none of their “do not travel” areas is in Cairo. Their pages give today’s advice.',
        },
        {
          question: 'Is it safe to walk around Cairo at night?',
          answer:
            'The U.S. advisory tells travellers to take care when walking at night and to avoid travelling alone at night.',
        },
        {
          question: 'Are the pyramids safe to visit?',
          answer:
            'The U.S. advisory says security at tourist sites has been improved and that most sites have tourist police. It also warns of aggressive vendors there.',
        },
        {
          question: 'Can I bring a drone to Egypt?',
          answer: 'No. Drones are banned, including small personal ones, and are confiscated on arrival.',
        },
      ],
    },
    ar: {
      slug: 'هل-القاهرة-آمنة',
      title: 'هل القاهرة آمنة للسياح؟ ما تقوله النصائح الرسمية',
      description:
        'ما تقوله حكومات أمريكا وكندا وأستراليا عن السفر إلى مصر، والمخاطر التي تذكرها في القاهرة، والعادات التي تتجنب بها أغلبها.',
      answer:
        'تضع الولايات المتحدة وكندا وأستراليا مصر في المستوى الثاني من أربعة مستويات: السفر مع زيادة الحذر. وتحذيرات «لا تسافر» عندها تخص شمال سيناء والمناطق الحدودية لا القاهرة. أما المخاطر اليومية التي تذكرها في القاهرة فهي النشل، والمبالغة في الأسعار، ومضايقة النساء، والمرور.',
      sections: [
        {
          heading: 'ماذا تقول الحكومات عن السفر إلى مصر؟',
          paragraphs: [
            'تصنّف وزارة الخارجية الأمريكية مصر في المستوى الثاني، «توخَّ مزيدًا من الحذر»، في تحذير صدر في 24 نوفمبر 2026. وتقول كندا وأستراليا «توخَّ درجة عالية من الحذر». وهذا في الأنظمة الثلاثة المستوى الثاني من أربعة، دون المستويين اللذين ينصحان بإعادة النظر في السفر أو بعدم السفر.',
            'والأسباب التي تذكرها: الإرهاب والجريمة والصحة. وتنبّه الثلاث إلى وجود تهديد إرهابي في مصر. وتقول كندا وأستراليا إن هجومًا قد يقع في أي وقت، وتضيف كندا أن ذلك يشمل القاهرة؛ وتذكر أيضًا وجودًا أمنيًا كبيرًا وظاهرًا في أنحاء البلاد. ولسنا في موضع يسمح لنا بوزن هذا الخطر عنك، ولذلك نحيلك إلى صفحاتها التي تُحدَّث كلما تغيّر شيء.',
          ],
          figures: [
            {
              type: 'table',
              title: 'ثلاث حكومات ومستوى واحد: الثاني من أربعة',
              columns: ['الحكومة', 'النصيحة بخصوص مصر', 'تاريخ الصفحة'],
              rows: [
                ['الولايات المتحدة', 'المستوى الثاني: توخَّ مزيدًا من الحذر', 'صدر في 24 نوفمبر 2026'],
                ['كندا', 'توخَّ درجة عالية من الحذر', 'تحديث 1 ديسمبر 2026'],
                ['أستراليا', 'توخَّ درجة عالية من الحذر', 'راجعناها في 23 ديسمبر 2026'],
              ],
            },
          ],
        },
        {
          heading: 'ما المناطق التي تحذّر منها؟',
          paragraphs: [
            'مناطق بعيدة عن القاهرة. ينصح التحذير الأمريكي بعدم السفر إلى وسط سيناء وشمالها وإلى المناطق الحدودية مع ليبيا والسودان، وبإعادة النظر في السفر إلى الصحراء الغربية. وتنصح أستراليا بعدم السفر إلى شمال سيناء.',
            'والقاهرة والجيزة ليستا ضمن أي من هذه المناطق. وكذلك سقارة ودهشور وممفيس الواقعة جنوب الجيزة مباشرة.',
          ],
        },
        {
          heading: 'ما المخاطر اليومية في القاهرة؟',
          paragraphs: [
            'صغيرة في أغلبها. يصف التحذير الأمريكي الجريمة في القاهرة بأنها متوسطة، ويذكر أن أغلب ما يقع على الأجانب جرائم انتهاز فرص، مثل خطف الحقائب والنشل. وتصف أستراليا الجريمة في القاهرة بأنها منخفضة عمومًا، والجريمة العنيفة نادرة وإن كانت قد تقع.',
            'أما عند المعالم فالشكوى من المال. تحذّر النصائح من المبالغة في الأسعار والاحتيال في المناطق السياحية، ومن سائقي الأجرة الذين يطلبون أكثر من المستحق، ومن باعة في المواقع الأثرية يعطونك «هدية مجانية» ثم يطالبون بثمنها. ويذكر التحذير الأمريكي أيضًا أن الحكومة حسّنت تأمين المواقع السياحية وأن في أغلبها شرطة سياحة، وهي الجهة التي تلجأ إليها.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'خمس عادات تكفيك أغلب ذلك',
              items: [
                { title: 'أبقِ مقتنياتك قريبة', text: 'في الزحام والأسواق حيث يعمل النشالون.' },
                { title: 'اتفق على السعر أولًا', text: 'أو استخدم تطبيقات النقل كما ينصح التحذير الأمريكي.' },
                { title: 'ارفض «الهدايا المجانية»', text: 'في المواقع، الهدية في يدك تصير فاتورة.' },
                { title: 'لا تتنقل وحدك ليلًا', text: 'وهذه نصيحة التحذير الأمريكي نفسه.' },
                { title: 'اعرف مكان شرطة السياحة', text: 'موجودة في أغلب المواقع وتتلقى البلاغات.' },
              ],
            },
          ],
        },
        {
          heading: 'هل القاهرة آمنة للمرأة المسافرة وحدها؟',
          paragraphs: [
            'النصائح صريحة في هذا. يذكر التحذير الأمريكي أن مضايقة النساء، ومنهن الأجنبيات، مشكلة في مصر، من التعليقات والإشارات إلى اللمس غير المرغوب. وتنصح أستراليا المرأة المسافرة وحدها بمزيد من الحرص، وتذكر أن المضايقة قد تأتي من سائقي الأجرة.',
            'ونصائحها العملية: لا تتنقلي وحدك ليلًا، واستخدمي تطبيقات النقل أو سيارات الأجرة المرخصة وتأكدي أن السائق هو المذكور في التطبيق، والتزمي باللباس المحتشم. وتقترح أستراليا للنساء فساتين إلى الركبة أو أطول وأكمامًا طويلة، وللرجال ألا يلبسوا السراويل القصيرة خارج المناطق السياحية.',
          ],
        },
        {
          heading: 'وماذا عن المرور؟',
          paragraphs: [
            'هو أول ما يلاحظه الزائر. يصف التحذير الأمريكي القيادة في مصر بأنها خطرة للغاية: كثير من إشارات القاهرة لا يعمل، والسائقون كثيرًا ما يتجاهلون القواعد، وعلى المشاة الحذر الشديد لأن أماكن العبور نادرة. وتصف أستراليا مترو القاهرة بأنه موثوق عمومًا.',
            'وهذا أمر تغيّره الجولة الخاصة فعلًا. في جولاتنا يأخذك سائق من فندقك إلى كل موقع ثم يعيدك، فلا تعبر الطرق الرئيسية ولا تساوم على وسيلة نقل بين المحطات.',
          ],
        },
        {
          heading: 'ما القواعد التي يقع فيها الزوار دون قصد؟',
          paragraphs: [
            'الطائرات المسيّرة ممنوعة ولو كانت صغيرة، وتُصادر عند الوصول. ويُحظر أخذ الآثار أو إتلافها أو شراؤها. وفي رمضان تنصح أستراليا بعدم الأكل أو الشرب أو التدخين علنًا أمام الصائمين.',
            'وعن الأوراق، اقرأ [[article:egypt-tourist-visa|تأشيرة مصر السياحية]]. وعن الحر، وهو عامل حقيقي من يونيو إلى أغسطس، اقرأ [[article:best-time-to-visit-cairo|أفضل وقت لزيارة القاهرة]].',
          ],
        },
        {
          heading: 'فهل تسافر؟',
          paragraphs: [
            'القرار لك، والصفحات الرسمية هي مكان اتخاذه. راجعناها في 23 ديسمبر 2026، وربما تغيّرت بعدها، وروابطها في المصادر أسفل الصفحة.',
            'وما نستطيع قوله هو ما نفعله نحن: مرشدك الخاص وسيارة خاصة، من باب فندقك وإليه، في يوم كل محطة فيه مكتوبة في صفحة الجولة قبل أن تحجز.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'هل القاهرة آمنة للسياح الآن؟',
          answer:
            'تنصح حكومات أمريكا وكندا وأستراليا بالسفر إلى مصر مع زيادة الحذر، وهو المستوى الثاني من أربعة، وليست القاهرة ضمن أي من مناطق «لا تسافر» عندها. وصفحاتها تعرض النصيحة الحالية.',
        },
        {
          question: 'هل المشي في القاهرة ليلًا آمن؟',
          answer: 'ينصح التحذير الأمريكي بالحذر عند المشي ليلًا وبتجنب التنقل منفردًا في الليل.',
        },
        {
          question: 'هل زيارة الأهرامات آمنة؟',
          answer:
            'يذكر التحذير الأمريكي أن تأمين المواقع السياحية تحسّن وأن في أغلبها شرطة سياحة. ويحذّر أيضًا من الباعة الملحّين هناك.',
        },
        {
          question: 'هل يمكن إدخال طائرة مسيّرة (درون) إلى مصر؟',
          answer: 'لا. الطائرات المسيّرة ممنوعة، ومنها الصغيرة الشخصية، وتُصادر عند الوصول.',
        },
      ],
    },
  },
};
