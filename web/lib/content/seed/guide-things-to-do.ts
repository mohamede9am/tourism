import type { Article, SourceLink } from '../types';
import { UNESCO_CAIRO } from './history/sources';
import { MINISTRY_GIZA, MINISTRY_SAQQARA, UNESCO_MEMPHIS } from './place-kit';
import { DRAFT } from './shared';

const MINISTRY_HISTORIC_CAIRO: SourceLink = {
  label: 'Ministry of Tourism and Antiquities: Cairo Citadel (the monuments inside it)',
  labelAr: 'وزارة السياحة والآثار: قلعة القاهرة (المعالم التي بداخلها)',
  url: 'https://egymonuments.gov.eg/archaeological-sites/cairo-citadel/',
};
const SOURCES = [UNESCO_MEMPHIS, UNESCO_CAIRO, MINISTRY_GIZA, MINISTRY_SAQQARA, MINISTRY_HISTORIC_CAIRO];

/**
 * The hub for "what is there to see": every place the site has a page for, grouped the way a visit is planned.
 * It states no fact of its own; each line repeats what the linked page says, with that page's sources.
 */
export const thingsToDo: Article = {
  id: 'things-to-do-in-cairo',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['giza-pyramids', 'citadel', 'khan-el-khalili', 'hanging-church', 'saqqara', 'egyptian-museum'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'things-to-do-in-cairo',
      title: 'Things to do in Cairo: the places worth your time',
      description:
        'The places to see in Cairo and Giza, grouped the way you visit them: pyramids, museums, Islamic Cairo and Coptic Cairo. With the days each needs.',
      answer:
        'Cairo’s sights fall into four groups: the pyramids at Giza and the pyramid fields south of them; three museums of Egyptian history; the Citadel, mosques and bazaar of Islamic Cairo; and Coptic Cairo. One day covers Giza and its museum, two add the old city, and four or five cover almost everything on this page.',
      sections: [
        {
          heading: 'What should you see first in Cairo?',
          paragraphs: [
            'The Giza plateau. [[attraction:giza-pyramids|The pyramids of Giza]], [[attraction:sphinx|the Great Sphinx]] below them and [[attraction:gem|the Grand Egyptian Museum]] beside them make one full day, and it is the day to keep if you only have one.',
            'With a second day, see the old city: Coptic Cairo in the morning, then the Citadel, the mosques and the bazaar.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'One more group of places with each day you add',
              items: [
                { title: 'Giza', text: 'The Giza pyramids, the Sphinx, the Grand Egyptian Museum.' },
                { title: 'The old city', text: 'Coptic Cairo, the Citadel, the mosques, Khan el-Khalili.' },
                { title: 'The older pyramids', text: 'Saqqara, Dahshur and Memphis.' },
                { title: 'City museums', text: 'The Egyptian Museum and the Civilization Museum.' },
                { title: 'Out of Cairo', text: 'A day out of the city, in Alexandria.' },
              ],
            },
          ],
        },
        {
          heading: 'Which pyramids can you visit from Cairo?',
          paragraphs: [
            'At Giza, the three everyone knows: [[attraction:great-pyramid|the Great Pyramid of Khufu]], [[attraction:khafre-pyramid|the pyramid of Khafre]], which still has casing at its top, and the much smaller [[attraction:menkaure-pyramid|pyramid of Menkaure]].',
            'South of Giza, the older ones. [[attraction:saqqara|Saqqara]] has [[attraction:step-pyramid|the Step Pyramid of Djoser]], Egypt’s first pyramid, and the Serapeum. [[attraction:dahshur|Dahshur]] has [[attraction:bent-pyramid|the Bent Pyramid]] and [[attraction:red-pyramid|the Red Pyramid]], the first with smooth sides. [[attraction:memphis|Memphis]], the city they all served, is now an open-air museum built around a fallen colossus of Ramesses II.',
          ],
        },
        {
          heading: 'Which museums are worth visiting in Cairo?',
          paragraphs: [
            'Three tell the story of ancient Egypt. [[attraction:gem|The Grand Egyptian Museum]] has Tutankhamun’s treasures; [[attraction:egyptian-museum|the Egyptian Museum in Tahrir]] has the classic collection in its 1902 building; [[attraction:nmec|the National Museum of Egyptian Civilization]] has the royal mummies. If you must choose, read [[article:cairo-museums-compared|the three museums compared]].',
            '[[attraction:coptic-museum|The Coptic Museum]], in Old Cairo, is a fourth and a different one: the largest collection of Coptic artifacts in the world, in a building made from pieces of older ones.',
          ],
        },
        {
          heading: 'What is there to see in Islamic Cairo?',
          paragraphs: [
            'Historic Cairo has been on UNESCO’s World Heritage List since 1979. Start high, at [[attraction:citadel|the Citadel]] that Salah al-Din ordered in 1176, with [[attraction:muhammad-ali-mosque|the Mosque of Muhammad Ali]] on top. At the foot of the hill stands [[attraction:sultan-hassan|the mosque of Sultan Hassan]], built in 1356–1363, and nearby [[attraction:ibn-tulun|the Mosque of Ibn Tulun]], which is older than Cairo itself.',
            'Then the old walled city: [[attraction:al-azhar|al-Azhar Mosque]], founded in 970, [[attraction:al-muizz-street|al-Muizz Street]], and the lanes of [[attraction:khan-el-khalili|Khan el-Khalili]], where the day ends.',
          ],
        },
        {
          heading: 'What is there to see in Coptic Cairo?',
          paragraphs: [
            'Three sights a few steps apart, inside and around a Roman fortress: [[attraction:hanging-church|the Hanging Church]], built over the fort’s gatehouse; [[attraction:coptic-museum|the Coptic Museum]]; and [[attraction:ben-ezra|the Ben Ezra Synagogue]], the oldest synagogue in Egypt. It is the oldest part of the city, and a calm place to start a day.',
          ],
        },
        {
          heading: 'How many days do you need for all of it?',
          paragraphs: [
            'Each of our day plans adds one group of places to the one before: [[itinerary:cairo-1-day|one day]], [[itinerary:cairo-2-days|two days]], [[itinerary:cairo-3-days|three days]], [[itinerary:cairo-4-days|four days]] and [[itinerary:cairo-5-days|five days]]. Each shows its days stop by stop, with the route on a map.',
            'When to come is a separate question: [[article:best-time-to-visit-cairo|the weather month by month]]. So is paperwork: [[article:egypt-tourist-visa|the tourist visa]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'What is the number one thing to see in Cairo?',
          answer:
            'The pyramids of Giza, with the Sphinx below them and the Grand Egyptian Museum beside them. Together they fill one day.',
        },
        {
          question: 'How many days are enough for Cairo?',
          answer:
            'One day covers Giza and its museum, and two add the old city. Three add Saqqara, Dahshur and Memphis, and four add the museums in the city.',
        },
        {
          question: 'Is there more to Cairo than the pyramids?',
          answer:
            'Yes. Historic Cairo is a World Heritage site of its own, with the Citadel, mosques more than a thousand years old and the Khan el-Khalili bazaar, and Coptic Cairo is older still.',
        },
      ],
    },
    ar: {
      slug: 'أماكن-سياحية-في-القاهرة-والجيزة',
      title: 'أماكن سياحية في القاهرة والجيزة: أهم ما تزوره',
      description:
        'أهم الأماكن السياحية في القاهرة والجيزة مرتبة كما تُزار: الأهرامات، والمتاحف، والقاهرة الإسلامية، والقاهرة القبطية، وكم يومًا يحتاج كل منها.',
      answer:
        'معالم القاهرة أربع مجموعات: أهرامات الجيزة وحقول الأهرامات جنوبها، وثلاثة متاحف للتاريخ المصري، والقلعة والمساجد والسوق في القاهرة الإسلامية، ثم القاهرة القبطية. يوم واحد يكفي للجيزة ومتحفها، ويومان يضيفان المدينة القديمة، وأربعة أيام أو خمسة تغطي معظم ما في هذه الصفحة.',
      sections: [
        {
          heading: 'ما أول ما تزوره في القاهرة؟',
          paragraphs: [
            'هضبة الجيزة. [[attraction:giza-pyramids|أهرامات الجيزة]] و[[attraction:sphinx|أبو الهول]] أسفلها و[[attraction:gem|المتحف المصري الكبير]] بجوارها يوم كامل، وهو اليوم الذي تحتفظ به إن لم يكن معك إلا يوم واحد.',
            'وللمدينة القديمة يوم آخر: القاهرة القبطية صباحًا، ثم القلعة والمساجد والسوق.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'مع كل يوم تضيفه مجموعة أخرى من الأماكن',
              items: [
                { title: 'الجيزة', text: 'أهرامات الجيزة وأبو الهول والمتحف المصري الكبير.' },
                { title: 'المدينة القديمة', text: 'القاهرة القبطية والقلعة والمساجد وخان الخليلي.' },
                { title: 'الأهرامات الأقدم', text: 'سقارة ودهشور وممفيس.' },
                { title: 'متاحف المدينة', text: 'المتحف المصري ومتحف الحضارة.' },
                { title: 'خارج القاهرة', text: 'يوم خارج المدينة في الإسكندرية.' },
              ],
            },
          ],
        },
        {
          heading: 'ما الأهرامات التي يمكن زيارتها من القاهرة؟',
          paragraphs: [
            'في الجيزة الأهرامات الثلاثة المعروفة: [[attraction:great-pyramid|هرم خوفو الأكبر]]، و[[attraction:khafre-pyramid|هرم خفرع]] الذي ما زالت الكسوة في قمته، و[[attraction:menkaure-pyramid|هرم منكاورع]] الأصغر كثيرًا.',
            'وجنوب الجيزة الأهرامات الأقدم. في [[attraction:saqqara|سقارة]] [[attraction:step-pyramid|هرم زوسر المدرج]]، أول هرم في مصر، والسرابيوم. وفي [[attraction:dahshur|دهشور]] [[attraction:bent-pyramid|الهرم المنحني]] و[[attraction:red-pyramid|الهرم الأحمر]]، أول الأهرامات ذات الأوجه الملساء. أما [[attraction:memphis|ممفيس]]، المدينة التي خدمتها هذه الجبانات كلها، فصارت متحفًا مفتوحًا مبنيًا حول تمثال راقد لرمسيس الثاني.',
          ],
        },
        {
          heading: 'ما المتاحف التي تستحق الزيارة في القاهرة؟',
          paragraphs: [
            'ثلاثة تحكي قصة مصر القديمة. في [[attraction:gem|المتحف المصري الكبير]] كنوز توت عنخ آمون، وفي [[attraction:egyptian-museum|المتحف المصري بالتحرير]] المجموعة الكلاسيكية في مبناه الذي افتُتح عام 1902، وفي [[attraction:nmec|المتحف القومي للحضارة المصرية]] المومياوات الملكية. وإن كان عليك أن تختار فاقرأ [[article:cairo-museums-compared|مقارنة المتاحف الثلاثة]].',
            'و[[attraction:coptic-museum|المتحف القبطي]] في مصر القديمة متحف رابع ومختلف: أكبر مجموعة من الآثار القبطية في العالم، في مبنى صُنع من قطع مبانٍ أقدم.',
          ],
        },
        {
          heading: 'ماذا ترى في القاهرة الإسلامية؟',
          paragraphs: [
            'القاهرة التاريخية مسجلة في قائمة التراث العالمي لليونسكو منذ 1979. ابدأ من أعلى، من [[attraction:citadel|القلعة]] التي أمر صلاح الدين ببنائها عام 1176 وفوقها [[attraction:muhammad-ali-mosque|مسجد محمد علي]]. وعند سفح الجبل [[attraction:sultan-hassan|مسجد السلطان حسن]] الذي بُني بين 1356 و1363، وقريبًا منه [[attraction:ibn-tulun|جامع ابن طولون]] الأقدم من القاهرة نفسها.',
            'ثم المدينة القديمة المسوّرة: [[attraction:al-azhar|الجامع الأزهر]] الذي تأسس عام 970، و[[attraction:al-muizz-street|شارع المعز]]، وأزقة [[attraction:khan-el-khalili|خان الخليلي]] حيث ينتهي اليوم.',
          ],
        },
        {
          heading: 'ماذا ترى في القاهرة القبطية؟',
          paragraphs: [
            'ثلاثة معالم متقاربة، داخل حصن روماني وحوله: [[attraction:hanging-church|الكنيسة المعلقة]] المبنية فوق بوابة الحصن، و[[attraction:coptic-museum|المتحف القبطي]]، و[[attraction:ben-ezra|معبد بن عزرا]]، أقدم معبد يهودي في مصر. وهي أقدم أجزاء المدينة، ومكان هادئ تبدأ به اليوم.',
          ],
        },
        {
          heading: 'كم يومًا تحتاج لكل هذا؟',
          paragraphs: [
            'كل خطة من خططنا تضيف مجموعة من الأماكن إلى ما قبلها: [[itinerary:cairo-1-day|يوم واحد]]، و[[itinerary:cairo-2-days|يومان]]، و[[itinerary:cairo-3-days|ثلاثة أيام]]، و[[itinerary:cairo-4-days|أربعة أيام]]، و[[itinerary:cairo-5-days|خمسة أيام]]. وكل خطة تعرض أيامها محطة بمحطة والمسار على الخريطة.',
            'ومتى تسافر سؤال آخر: [[article:best-time-to-visit-cairo|الطقس شهرًا بشهر]]. وكذلك الأوراق: [[article:egypt-tourist-visa|التأشيرة السياحية]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'ما أهم مكان سياحي في القاهرة؟',
          answer: 'أهرامات الجيزة، ومعها أبو الهول أسفلها والمتحف المصري الكبير بجوارها. وهي معًا يوم كامل.',
        },
        {
          question: 'كم يومًا يكفي للقاهرة؟',
          answer:
            'يوم واحد يكفي للجيزة ومتحفها، ويومان يضيفان المدينة القديمة. وثلاثة أيام تضيف سقارة ودهشور وممفيس، وأربعة تضيف متاحف المدينة.',
        },
        {
          question: 'هل في القاهرة ما يُزار غير الأهرامات؟',
          answer:
            'نعم. القاهرة التاريخية موقع تراث عالمي مستقل، فيها القلعة ومساجد عمرها أكثر من ألف سنة وسوق خان الخليلي، والقاهرة القبطية أقدم منها.',
        },
      ],
    },
  },
};
