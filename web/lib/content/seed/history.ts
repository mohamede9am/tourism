import type { Article, SourceLink } from '../types';
import { moreHistory } from './history-more';
import { DRAFT } from './shared';

/**
 * History articles. Every number, date and name here is covered by a source in the article's own list
 * (docs/content/01-history-style-guide.md). Sources were read on 2026-12-22.
 */
const AUTHOR = 'Siyaha editorial team';

const DISCOVER: SourceLink = {
  label: 'Discover Magazine: Everything Worth Knowing About the Giza Pyramids (heights, base areas, family)',
  url: 'https://www.discovermagazine.com/the-sciences/giza-pyramids',
};
const NATGEO_GIZA: SourceLink = {
  label: 'National Geographic: Standing Tall, Egypt’s Great Pyramids (Khafre on higher ground)',
  url: 'https://www.nationalgeographic.com/history/history-magazine/article/egypt-great-pyramids-giza-plateau',
};
const LIVE_SCIENCE: SourceLink = {
  label: 'Live Science: Pyramids of Giza and the Sphinx (reign dates after the Metropolitan Museum of Art)',
  url: 'https://www.livescience.com/22621-pyramids-giza-sphinx.html',
};
const CALVERT: SourceLink = {
  label: 'Dr Amy Calvert: The Great Pyramids of Giza (precision of Khufu’s base, casing on Khafre)',
  url: 'https://brewminate.com/the-pyramids-of-khufu-khafre-menkaure-and-the-great-sphinx-at-giza/',
};
const NOVA: SourceLink = {
  label: 'PBS NOVA: How Was the Great Pyramid Built? (stone sources, copper, ramps and sledges)',
  url: 'https://www.pbs.org/wgbh/nova/article/how-was-the-great-pyramid-built',
};
const SMITHSONIAN: SourceLink = {
  label: 'Smithsonian Magazine: The World’s Oldest Papyrus and What It Can Tell Us About the Great Pyramids',
  url: 'https://www.smithsonianmag.com/history/ancient-egypt-shipping-mining-farming-economy-pyramids-180956619/',
};
const NATGEO_SCROLLS: SourceLink = {
  label: 'National Geographic: This ancient diary reveals how Egyptians built the Great Pyramid',
  url: 'https://www.nationalgeographic.com/premium/article/red-sea-scrolls-pyramids-egypt',
};
const HARVARD: SourceLink = {
  label: 'Harvard Magazine: Who Built the Pyramids? (Mark Lehner and the workers’ city)',
  url: 'https://www.harvardmagazine.com/2003/07/who-built-the-pyramids.html',
};
const UNESCO_CAIRO: SourceLink = {
  label: 'UNESCO World Heritage Centre: Historic Cairo',
  url: 'https://whc.unesco.org/en/list/89',
};

const howBuilt: Article = {
  id: 'how-pyramids-built',
  kind: 'history',
  topicIds: ['pyramids-age'],
  attractionIds: ['giza-pyramids'],
  primaryTourId: 'pyramids-gem',
  author: AUTHOR,
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'how-were-the-pyramids-built',
      title: 'How were the pyramids built?',
      description:
        'What the evidence says about how the pyramids of Giza were built: the stone, the boats, the ramps and the workers, with sources.',
      answer:
        'The pyramids of Giza were built from limestone quarried nearby, with granite shipped from Aswan. Crews moved the blocks by boat and on sledges and raised them on ramps. A logbook written by one of the boat crews survives, and the workers lived in a town beside the site. They were not slaves.',
      sections: [
        {
          heading: 'Who built them, and when?',
          paragraphs: [
            'The three pyramids were built for the kings Khufu, Khafre and Menkaure, in that order, in the 26th and 25th centuries BC. Khufu was the father of Khafre, and Khafre the father of Menkaure, so the whole site is the work of three generations of one family.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Three kings, three generations',
              items: [
                { label: 'Khufu', period: 'c. 2551–2528 BC', note: 'The Great Pyramid' },
                { label: 'Khafre', period: 'c. 2520–2494 BC', note: 'Son of Khufu' },
                { label: 'Menkaure', period: 'c. 2490–2472 BC', note: 'Son of Khafre' },
              ],
            },
          ],
        },
        {
          heading: 'Where did the stone come from?',
          paragraphs: [
            'Most of the stone is limestone cut close to the site. The granite came from a quarry at Aswan, about 500 miles to the south. Cutting stone needed copper tools, and the copper was mined in Sinai and carried across the Red Sea to the port of Wadi al-Jarf.',
            'The fine white limestone of the outer casing came from Tura, across the Nile. We know how it travelled because one of the men who carried it wrote it down.',
          ],
        },
        {
          heading: 'What is the diary of Merer?',
          paragraphs: [
            'In 2013 archaeologists working at Wadi al-Jarf found papyri hidden in caves cut into the limestone. They are the oldest known papyri in the world. Among them is the journal of an official called Merer, who led a crew of about 200 men.',
            'Merer records loading his boat with stone at Tura and taking it along the Nile to Giza. The journal covers the last known year of Khufu’s reign, when the casing of the Great Pyramid was being finished.',
          ],
        },
        {
          heading: 'How did the blocks get to the top?',
          paragraphs: [
            'The builders had no wheels for this work. They dragged blocks on sledges and raised them on ramps and embankments built against the pyramid. Exactly how the ramps were laid out is still debated, and no single reconstruction is accepted by everyone.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'From the quarry to the pyramid',
              items: [
                { title: 'Quarry', text: 'Limestone is cut near the site; granite is cut at Aswan.' },
                { title: 'Ship', text: 'Boat crews carry casing stone from Tura along the Nile to Giza.' },
                { title: 'Haul', text: 'Blocks are dragged from the harbour on sledges.' },
                { title: 'Raise', text: 'Ramps and embankments take the blocks up the rising pyramid.' },
                { title: 'Case', text: 'Fine white Tura limestone gives the pyramid its smooth outer face.' },
              ],
            },
          ],
        },
        {
          heading: 'Were the builders slaves?',
          paragraphs: [
            'No. The archaeologist Mark Lehner excavated a town beside the plateau where the workers lived and were fed. What he found is a settlement of organised, provisioned crews, not a slave camp.',
          ],
        },
      ],
      sources: [LIVE_SCIENCE, DISCOVER, NOVA, NATGEO_SCROLLS, SMITHSONIAN, HARVARD],
      faq: [
        {
          question: 'How many pyramids are there at Giza?',
          answer:
            'Three main pyramids, built for Khufu, Khafre and Menkaure, with smaller pyramids for queens beside them.',
        },
        {
          question: 'Is there a written record from the time the pyramids were built?',
          answer:
            'Yes. The papyri found at Wadi al-Jarf in 2013 include the journal of Merer, who carried limestone to Giza during Khufu’s reign.',
        },
      ],
    },
    ar: {
      slug: 'كيف-بنيت-الأهرامات',
      title: 'كيف بُنيت الأهرامات؟',
      description: 'ما تقوله الأدلة عن بناء أهرامات الجيزة: الحجر والمراكب والمنحدرات والعمال، مع المصادر.',
      answer:
        'بُنيت أهرامات الجيزة من حجر جيري قُطع قرب الموقع، ومن جرانيت نُقل من أسوان. نقلت الفرق الأحجار بالمراكب وعلى زحافات، ورفعتها على منحدرات. وقد وصلتنا يوميات كتبها أحد قادة المراكب، وكان العمال يعيشون في مدينة بجوار الموقع، ولم يكونوا عبيدًا.',
      sections: [
        {
          heading: 'من بناها ومتى؟',
          paragraphs: [
            'بُنيت الأهرامات الثلاثة للملوك خوفو ثم خفرع ثم منكاورع، في القرنين السادس والعشرين والخامس والعشرين قبل الميلاد. خوفو والد خفرع، وخفرع والد منكاورع، فالموقع كله عمل ثلاثة أجيال من أسرة واحدة.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'ثلاثة ملوك، ثلاثة أجيال',
              items: [
                { label: 'خوفو', period: 'نحو 2551–2528 ق.م', note: 'الهرم الأكبر' },
                { label: 'خفرع', period: 'نحو 2520–2494 ق.م', note: 'ابن خوفو' },
                { label: 'منكاورع', period: 'نحو 2490–2472 ق.م', note: 'ابن خفرع' },
              ],
            },
          ],
        },
        {
          heading: 'من أين جاء الحجر؟',
          paragraphs: [
            'أغلب الحجر جيري قُطع قرب الموقع. أما الجرانيت فجاء من محجر في أسوان، على بعد نحو 500 ميل جنوبًا. وكان قطع الحجر يحتاج إلى أدوات من النحاس، والنحاس استُخرج من سيناء ونُقل عبر البحر الأحمر إلى ميناء وادي الجرف.',
            'أما الحجر الجيري الأبيض الناعم للكسوة الخارجية فجاء من طرة على الضفة الأخرى للنيل. ونعرف كيف نُقل لأن أحد من حملوه دوّن ذلك.',
          ],
        },
        {
          heading: 'ما يوميات «مرر»؟',
          paragraphs: [
            'في عام 2013 عثر علماء الآثار في وادي الجرف على برديات مخبأة في كهوف منحوتة في الحجر الجيري، وهي أقدم برديات معروفة في العالم. من بينها يوميات موظف اسمه مرر، كان يقود فرقة من نحو 200 رجل.',
            'يسجل مرر تحميل مركبه بالحجر في طرة ونقله عبر النيل إلى الجيزة. وتغطي اليوميات آخر سنة معروفة من حكم خوفو، حين كانت كسوة الهرم الأكبر تُستكمل.',
          ],
        },
        {
          heading: 'كيف وصلت الأحجار إلى القمة؟',
          paragraphs: [
            'لم يستخدم البناؤون العجلات في هذا العمل. جرّوا الأحجار على زحافات ورفعوها على منحدرات وجسور ترابية أقيمت بمحاذاة الهرم. أما شكل هذه المنحدرات بالتحديد فما زال موضع نقاش، ولا يوجد تصور واحد يتفق عليه الجميع.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'من المحجر إلى الهرم',
              items: [
                { title: 'القطع', text: 'يُقطع الحجر الجيري قرب الموقع، والجرانيت في أسوان.' },
                { title: 'النقل بالمراكب', text: 'تحمل فرق المراكب حجر الكسوة من طرة عبر النيل إلى الجيزة.' },
                { title: 'الجر', text: 'تُجر الأحجار من المرسى على زحافات.' },
                { title: 'الرفع', text: 'تصعد الأحجار على منحدرات وجسور مع ارتفاع الهرم.' },
                { title: 'الكسوة', text: 'يمنح حجر طرة الأبيض الناعم الهرم وجهه الأملس.' },
              ],
            },
          ],
        },
        {
          heading: 'هل كان البناؤون عبيدًا؟',
          paragraphs: [
            'لا. نقّب عالم الآثار مارك لينر في مدينة بجوار الهضبة كان العمال يعيشون فيها ويُطعمون. وما وجده مستوطنة لفرق منظمة تُمَد بالمؤن، لا معسكر عبيد.',
          ],
        },
      ],
      sources: [LIVE_SCIENCE, DISCOVER, NOVA, NATGEO_SCROLLS, SMITHSONIAN, HARVARD],
      faq: [
        {
          question: 'كم هرمًا في الجيزة؟',
          answer: 'ثلاثة أهرامات رئيسية بُنيت لخوفو وخفرع ومنكاورع، وبجوارها أهرامات أصغر للملكات.',
        },
        {
          question: 'هل يوجد سجل مكتوب من زمن بناء الأهرامات؟',
          answer:
            'نعم. البرديات المكتشفة في وادي الجرف عام 2013 تضم يوميات مرر، الذي نقل الحجر الجيري إلى الجيزة في عهد خوفو.',
        },
      ],
    },
  },
};

const threePyramids: Article = {
  id: 'three-pyramids-compared',
  kind: 'history',
  topicIds: ['pyramids-age'],
  attractionIds: ['giza-pyramids'],
  primaryTourId: 'pyramids-gem',
  author: AUTHOR,
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'difference-between-the-three-pyramids-of-giza',
      title: 'What is the difference between the three pyramids of Giza?',
      description:
        'Khufu, Khafre and Menkaure compared: height, footprint, who built each one and how to tell them apart when you are standing there.',
      answer:
        'Khufu’s pyramid is the oldest and the largest, originally 481 feet high. Khafre’s is slightly smaller at 471 feet but stands on higher ground, so it looks taller, and it still has casing stones at its top. Menkaure’s is far smaller, at 218 feet. They were built by a father, his son and his grandson.',
      sections: [
        {
          heading: 'How tall is each pyramid?',
          paragraphs: [
            'Khufu’s and Khafre’s pyramids are close in height: ten feet apart when they were built. Menkaure’s is less than half the height of either.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'Khufu and Khafre are ten feet apart; Menkaure is less than half their height',
              unit: 'ft',
              items: [
                { label: 'Khufu', value: 481 },
                { label: 'Khafre', value: 471 },
                { label: 'Menkaure', value: 218 },
              ],
            },
          ],
        },
        {
          heading: 'Which one is really the biggest?',
          paragraphs: [
            'Khufu’s, even though Khafre’s often looks bigger in photographs. Khafre built on higher ground, which lifts his pyramid above his father’s on the skyline.',
            'The footprint shows the real difference. Khufu’s pyramid covers 13.1 acres, Khafre’s 11.5 and Menkaure’s only 2.9.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'Menkaure’s pyramid covers less than a quarter of the ground Khufu’s does',
              unit: 'acres',
              items: [
                { label: 'Khufu', value: 13.1 },
                { label: 'Khafre', value: 11.5 },
                { label: 'Menkaure', value: 2.9 },
              ],
            },
          ],
        },
        {
          heading: 'How do I tell them apart on the plateau?',
          paragraphs: [
            'Look at the top. Khafre’s pyramid still carries a cap of its smooth outer casing near the summit; the other two do not. The largest pyramid without that cap is Khufu’s, and the small one is Menkaure’s.',
            'Khufu’s pyramid is also the most precisely built: the greatest difference in length between its four sides is 4.4 centimetres.',
          ],
        },
        {
          heading: 'Who were the three kings?',
          paragraphs: [
            'One family. Khufu was the father of Khafre, and Khafre was the father of Menkaure. The Metropolitan Museum of Art dates their reigns to about 2551–2528 BC, 2520–2494 BC and 2490–2472 BC.',
          ],
        },
      ],
      sources: [DISCOVER, NATGEO_GIZA, CALVERT, LIVE_SCIENCE],
      faq: [
        {
          question: 'Which pyramid is the Great Pyramid?',
          answer: 'Khufu’s. It is the oldest and the largest of the three.',
        },
        {
          question: 'Why does the middle pyramid look taller?',
          answer:
            'Khafre’s pyramid stands on higher ground than Khufu’s, so it rises higher on the skyline although it is slightly smaller.',
        },
      ],
    },
    ar: {
      slug: 'الفرق-بين-أهرامات-الجيزة-الثلاثة',
      title: 'ما الفرق بين أهرامات الجيزة الثلاثة؟',
      description:
        'مقارنة بين أهرامات خوفو وخفرع ومنكاورع: الارتفاع والمساحة ومن بنى كل هرم، وكيف تميّز بينها وأنت أمامها.',
      answer:
        'هرم خوفو أقدمها وأكبرها، وكان ارتفاعه الأصلي 481 قدمًا. هرم خفرع أصغر قليلًا بارتفاع 471 قدمًا، لكنه مبني على أرض أعلى فيبدو أطول، وما زالت في قمته أحجار من كسوته. وهرم منكاورع أصغر بكثير بارتفاع 218 قدمًا. بناها أب وابنه وحفيده.',
      sections: [
        {
          heading: 'كم ارتفاع كل هرم؟',
          paragraphs: [
            'هرما خوفو وخفرع متقاربان في الارتفاع: كان الفرق بينهما عند البناء عشر أقدام. أما هرم منكاورع فأقل من نصف ارتفاع أي منهما.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'الفرق بين خوفو وخفرع عشر أقدام، ومنكاورع أقل من نصف ارتفاعهما',
              unit: 'قدم',
              items: [
                { label: 'خوفو', value: 481 },
                { label: 'خفرع', value: 471 },
                { label: 'منكاورع', value: 218 },
              ],
            },
          ],
        },
        {
          heading: 'أيها الأكبر فعلًا؟',
          paragraphs: [
            'هرم خوفو، مع أن هرم خفرع يبدو أكبر في كثير من الصور. بنى خفرع هرمه على أرض أعلى، فارتفع في الأفق فوق هرم أبيه.',
            'والمساحة تُظهر الفرق الحقيقي: يغطي هرم خوفو 13.1 أكر، وهرم خفرع 11.5، وهرم منكاورع 2.9 فقط.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'يغطي هرم منكاورع أقل من ربع المساحة التي يغطيها هرم خوفو',
              unit: 'أكر',
              items: [
                { label: 'خوفو', value: 13.1 },
                { label: 'خفرع', value: 11.5 },
                { label: 'منكاورع', value: 2.9 },
              ],
            },
          ],
        },
        {
          heading: 'كيف أميّز بينها في الهضبة؟',
          paragraphs: [
            'انظر إلى القمة. ما زال هرم خفرع يحتفظ بجزء من كسوته الملساء قرب قمته، وليس للهرمين الآخرين مثله. الهرم الأكبر الذي لا يحمل هذه الكسوة هو هرم خوفو، والصغير هو هرم منكاورع.',
            'وهرم خوفو أدقها بناءً: أكبر فرق في الطول بين أضلاعه الأربعة 4.4 سنتيمتر.',
          ],
        },
        {
          heading: 'من هم الملوك الثلاثة؟',
          paragraphs: [
            'أسرة واحدة. خوفو والد خفرع، وخفرع والد منكاورع. ويؤرخ متحف المتروبوليتان حكمهم بنحو 2551–2528 ق.م، و2520–2494 ق.م، و2490–2472 ق.م.',
          ],
        },
      ],
      sources: [DISCOVER, NATGEO_GIZA, CALVERT, LIVE_SCIENCE],
      faq: [
        { question: 'أي الأهرامات هو الهرم الأكبر؟', answer: 'هرم خوفو، وهو أقدم الثلاثة وأكبرها.' },
        {
          question: 'لماذا يبدو الهرم الأوسط أطول؟',
          answer: 'هرم خفرع مبني على أرض أعلى من هرم خوفو، فيرتفع أكثر في الأفق مع أنه أصغر قليلًا.',
        },
      ],
    },
  },
};

const historicCairo: Article = {
  id: 'historic-cairo-thousand-years',
  kind: 'history',
  topicIds: ['islamic-cairo-history'],
  attractionIds: ['citadel', 'ibn-tulun', 'al-azhar', 'sultan-hassan', 'khan-el-khalili'],
  primaryTourId: 'old-city',
  author: AUTHOR,
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'history-of-historic-cairo',
      title: 'Historic Cairo: a thousand years in one walk',
      description:
        'How Cairo grew from Fustat to the Fatimid city, the Citadel and the Mamluk skyline, with the dates that matter and the monuments still standing.',
      answer:
        'Cairo was founded in 969 as the capital of the Fatimid caliphate, beside older towns that began with Fustat in 642. The Ayyubids added the Citadel in 1176, and the Mamluks, who ruled from 1250 to 1517, built most of the skyline you see today. UNESCO listed Historic Cairo in 1979.',
      sections: [
        {
          heading: 'When was Cairo founded?',
          paragraphs: [
            'The city called Cairo dates from 969, when the Fatimids founded it as the seat of their caliphate. A year later they founded Al-Azhar, which became a leading centre of Islamic learning.',
            'It was not the first city on the site. Fustat was founded in 642, Al-Askar in 750 and Al-Qata’i in 879. All of them were later absorbed into Cairo.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'From Fustat to the World Heritage List',
              items: [
                { label: 'Fustat founded', period: '642' },
                { label: 'Mosque of Ibn Tulun built', period: '876–879' },
                { label: 'Cairo founded by the Fatimids', period: '969' },
                { label: 'Al-Azhar founded', period: '970' },
                { label: 'Citadel established under the Ayyubids', period: '1176' },
                { label: 'Mamluk rule', period: '1250–1517' },
                { label: 'Historic Cairo inscribed by UNESCO', period: '1979' },
              ],
            },
          ],
        },
        {
          heading: 'What is the oldest thing I can still see?',
          paragraphs: [
            'The Mosque of Ibn Tulun, built between 876 and 879, is older than Cairo itself. It is known for its spiral minaret and for the arcades set evenly around a large square court.',
            'From the Fatimid city the gates survive: Bab Zuwayla, Bab al-Nasr and Bab al-Futuh still stand, along with Al-Azhar and the main street the Fatimids laid out.',
          ],
        },
        {
          heading: 'Who built the Citadel and the great mosques?',
          paragraphs: [
            'The Citadel was established in 1176, under the Ayyubids, as the seat of government. The mosque of Muhammad Ali that crowns it today is far later.',
            'The Mamluks ruled from 1250 to 1517 and gave the city its skyline. The madrasa of Sultan Hassan and the complex of Sultan Qalawun are theirs. UNESCO places the city’s golden age in the 14th century, in the middle of their rule.',
          ],
        },
        {
          heading: 'Why did the old city survive?',
          paragraphs: [
            'The Ottomans, who ruled from 1517, kept the medieval street pattern and added buildings in local styles. In the 19th century a new Cairo was built beside the old one, which left Historic Cairo largely intact. That is why a walk through it today still crosses a thousand years.',
          ],
        },
      ],
      sources: [UNESCO_CAIRO],
      faq: [
        {
          question: 'Is Islamic Cairo a UNESCO World Heritage site?',
          answer: 'Yes. It is listed under the name Historic Cairo and was inscribed in 1979.',
        },
        {
          question: 'Is the Mosque of Ibn Tulun older than Cairo?',
          answer: 'Yes. It was built between 876 and 879, and Cairo was founded in 969.',
        },
      ],
    },
    ar: {
      slug: 'تاريخ-القاهرة-التاريخية',
      title: 'القاهرة التاريخية: ألف سنة في جولة واحدة',
      description:
        'كيف نمت القاهرة من الفسطاط إلى المدينة الفاطمية والقلعة وعمائر المماليك، بالتواريخ المهمة والآثار الباقية.',
      answer:
        'تأسست القاهرة عام 969 عاصمةً للخلافة الفاطمية، بجوار مدن أقدم بدأت بالفسطاط عام 642. أضاف الأيوبيون القلعة عام 1176، وبنى المماليك، الذين حكموا من 1250 إلى 1517، أغلب ما تراه اليوم في أفق المدينة. وسجلت اليونسكو القاهرة التاريخية عام 1979.',
      sections: [
        {
          heading: 'متى تأسست القاهرة؟',
          paragraphs: [
            'تعود المدينة التي تحمل اسم القاهرة إلى عام 969، حين أسسها الفاطميون مقرًا لخلافتهم. وبعد عام أسسوا الأزهر، الذي صار من أبرز مراكز العلوم الإسلامية.',
            'ولم تكن أول مدينة في الموقع. تأسست الفسطاط عام 642، والعسكر عام 750، والقطائع عام 879، وكلها اندمجت لاحقًا في القاهرة.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'من الفسطاط إلى قائمة التراث العالمي',
              items: [
                { label: 'تأسيس الفسطاط', period: '642' },
                { label: 'بناء جامع ابن طولون', period: '876–879' },
                { label: 'تأسيس القاهرة على يد الفاطميين', period: '969' },
                { label: 'تأسيس الأزهر', period: '970' },
                { label: 'إنشاء القلعة في عهد الأيوبيين', period: '1176' },
                { label: 'حكم المماليك', period: '1250–1517' },
                { label: 'تسجيل القاهرة التاريخية في اليونسكو', period: '1979' },
              ],
            },
          ],
        },
        {
          heading: 'ما أقدم ما يمكن أن أراه اليوم؟',
          paragraphs: [
            'جامع ابن طولون، المبني بين عامي 876 و879، أقدم من القاهرة نفسها. يشتهر بمئذنته الحلزونية وبأروقته المتناسقة حول صحن مربع واسع.',
            'ومن المدينة الفاطمية بقيت الأبواب: باب زويلة وباب النصر وباب الفتوح ما زالت قائمة، ومعها الأزهر والشارع الرئيسي الذي خططه الفاطميون.',
          ],
        },
        {
          heading: 'من بنى القلعة والمساجد الكبرى؟',
          paragraphs: [
            'أُنشئت القلعة عام 1176 في عهد الأيوبيين مقرًا للحكم. أما مسجد محمد علي الذي يعلوها اليوم فأحدث منها بكثير.',
            'وحكم المماليك من 1250 إلى 1517 وهم من منحوا المدينة أفقها. مدرسة السلطان حسن ومجموعة السلطان قلاوون من عمائرهم. وتضع اليونسكو العصر الذهبي للمدينة في القرن الرابع عشر، في منتصف حكمهم.',
          ],
        },
        {
          heading: 'لماذا بقيت المدينة القديمة؟',
          paragraphs: [
            'حافظ العثمانيون، الذين حكموا منذ 1517، على تخطيط شوارع العصور الوسطى وأضافوا مباني بالطرز المحلية. وفي القرن التاسع عشر بُنيت قاهرة جديدة بجوار القديمة، فبقيت القاهرة التاريخية سليمة في معظمها. ولهذا ما زالت الجولة فيها اليوم تعبر ألف سنة.',
          ],
        },
      ],
      sources: [UNESCO_CAIRO],
      faq: [
        {
          question: 'هل القاهرة الإسلامية مسجلة في اليونسكو؟',
          answer: 'نعم. مسجلة باسم القاهرة التاريخية منذ عام 1979.',
        },
        {
          question: 'هل جامع ابن طولون أقدم من القاهرة؟',
          answer: 'نعم. بُني بين عامي 876 و879، وتأسست القاهرة عام 969.',
        },
      ],
    },
  },
};

export const history: readonly Article[] = [howBuilt, threePyramids, historicCairo, ...moreHistory];
