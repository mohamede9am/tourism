import type { Article, SourceLink } from '../types';
import { LP_GEM, PAST_GEM } from './history/sources';
import { DRAFT } from './shared';

const GEM_TICKETS: SourceLink = {
  label: 'Grand Egyptian Museum: official ticketing website (opening hours, what a ticket covers)',
  labelAr: 'المتحف المصري الكبير: الموقع الرسمي للتذاكر (المواعيد وما تشمله التذكرة)',
  url: 'https://tickets.gem.eg/',
};
const MINISTRY_EGYPTIAN_MUSEUM: SourceLink = {
  label: 'Ministry of Tourism and Antiquities: The Egyptian Museum (hours, its masterpieces)',
  labelAr: 'وزارة السياحة والآثار: المتحف المصري (المواعيد وأهم القطع)',
  url: 'https://egymonuments.gov.eg/museums/egyptian-museum',
};
const MINISTRY_NMEC: SourceLink = {
  label: 'Ministry of Tourism and Antiquities: National Museum of Egyptian Civilization (what it covers, hours)',
  labelAr: 'وزارة السياحة والآثار: المتحف القومي للحضارة المصرية (ما يعرضه والمواعيد)',
  url: 'https://egymonuments.gov.eg/museums/national-museum-of-egyptian-civilization-nmec/',
};
const NPR_PARADE: SourceLink = {
  label: 'NPR: Royal mummies paraded through Cairo in museum move (3 April 2021; 18 kings and 4 queens)',
  labelAr: 'الإذاعة الوطنية الأمريكية NPR: موكب المومياوات الملكية في القاهرة (3 أبريل 2021؛ 18 ملكًا و4 ملكات)',
  url: 'https://www.npr.org/2021/04/03/984145643/royal-mummies-paraded-through-downtown-cairo-in-museum-move',
};
const SOURCES = [GEM_TICKETS, MINISTRY_EGYPTIAN_MUSEUM, MINISTRY_NMEC, NPR_PARADE, PAST_GEM, LP_GEM];

/** Three museums, one question: which one, if there is not time for all three. Hours were read on 2026-12-23. */
export const museumsCompared: Article = {
  id: 'cairo-museums-compared',
  kind: 'guide',
  topicIds: ['museums-guide'],
  attractionIds: ['gem', 'egyptian-museum', 'nmec'],
  primaryTourId: 'museums-day',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'grand-egyptian-museum-vs-egyptian-museum-vs-nmec',
      title: 'Grand Egyptian Museum vs Egyptian Museum vs NMEC',
      description:
        'Cairo has three big museums of Egyptian history. What each one holds, where Tutankhamun and the royal mummies are now, and which to choose with one day.',
      answer:
        'Go to the Grand Egyptian Museum for Tutankhamun and the largest galleries, beside the pyramids. Go to the National Museum of Egyptian Civilization for the royal mummies. Go to the Egyptian Museum in Tahrir for the classic collection in its 1902 building. They are in three different parts of the city.',
      sections: [
        {
          heading: 'What is the difference between the three museums?',
          paragraphs: [
            '[[attraction:gem|The Grand Egyptian Museum]] is the new one, beside the Giza pyramids, fully open since November 2025. It shows the objects from Tutankhamun’s tomb together, more than 5,000 of them, and has twelve main galleries.',
            '[[attraction:egyptian-museum|The Egyptian Museum]] on Tahrir Square is the historic one, opened in 1902. The Ministry of Tourism and Antiquities names the Narmer Palette, the statues of Khufu, Khafre and Menkaure, and the treasures of Tanis among its masterpieces.',
            '[[attraction:nmec|The National Museum of Egyptian Civilization]], in Fustat, covers Egypt from prehistoric times to the present, and holds the royal mummies: twenty-two were moved there from the Egyptian Museum on 3 April 2021.',
          ],
          figures: [
            {
              type: 'table',
              title: 'The three museums side by side',
              columns: ['', 'Grand Egyptian Museum', 'Egyptian Museum', 'Civilization Museum'],
              rows: [
                ['Where', 'Giza, beside the pyramids', 'Tahrir Square, downtown', 'Fustat, Old Cairo'],
                ['Go for', 'Tutankhamun’s treasures', 'The classic collection', 'The royal mummies'],
                ['Opened', 'Fully, November 2025', '1902', '2021'],
                ['Hours', '9:00 AM – 6:00 PM', '9:00 AM – 5:00 PM', '9:00 AM – 5:00 PM'],
                ['Late opening', 'Wed and Sat, to 9:00 PM', 'None listed', 'An evening session is listed'],
              ],
            },
          ],
        },
        {
          heading: 'Where is Tutankhamun’s treasure now?',
          paragraphs: [
            'In the Grand Egyptian Museum. Its Tutankhamun Galleries show the objects found in his tomb together, the gold mask among them. They are no longer in the Egyptian Museum in Tahrir. The story of the tomb is in [[article:tutankhamun-tomb-and-treasure|Tutankhamun: the tomb, the discovery and the treasure today]].',
          ],
        },
        {
          heading: 'Where are the royal mummies now?',
          paragraphs: [
            'In the National Museum of Egyptian Civilization. Eighteen kings and four queens were carried there from Tahrir in April 2021, and the Royal Mummies Hall lies beneath the museum’s main hall.',
          ],
        },
        {
          heading: 'Which museum should you choose with one day?',
          paragraphs: [
            'If you are seeing the pyramids, the Grand Egyptian Museum: it stands next to them, and our Giza day does both. If you have a second day for museums, our museums day pairs the Egyptian Museum with the Civilization Museum, so between the two days you miss none of the three.',
            'If you can only do one and it is not a pyramids day, choose by what you most want to stand in front of: Tutankhamun’s mask, the royal mummies, or the statues of the kings who built the pyramids.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Choose by what you want to see',
              items: [
                { title: 'Tutankhamun’s gold mask', text: 'Grand Egyptian Museum, Giza.' },
                { title: 'The royal mummies', text: 'National Museum of Egyptian Civilization, Fustat.' },
                { title: 'Statues of the pyramid builders', text: 'Egyptian Museum, Tahrir.' },
              ],
            },
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Is the Grand Egyptian Museum the same as the Egyptian Museum?',
          answer:
            'No. The Grand Egyptian Museum is the new museum beside the pyramids of Giza. The Egyptian Museum is the older one on Tahrir Square, opened in 1902.',
        },
        {
          question: 'Which Cairo museum has the mummies?',
          answer:
            'The National Museum of Egyptian Civilization in Fustat. Twenty-two royal mummies were moved there from the Egyptian Museum in April 2021.',
        },
        {
          question: 'Which Cairo museum has Tutankhamun’s mask?',
          answer: 'The Grand Egyptian Museum in Giza, in its Tutankhamun Galleries.',
        },
        {
          question: 'Can you visit all three museums in one day?',
          answer:
            'They are in three different parts of the city and each is large, so we do not plan it that way. Our Giza day covers the Grand Egyptian Museum, and our museums day covers the other two.',
        },
      ],
    },
    ar: {
      slug: 'المتحف-المصري-الكبير-أم-التحرير-أم-الحضارة',
      title: 'المتحف الكبير أم المتحف المصري أم متحف الحضارة؟',
      description:
        'في القاهرة ثلاثة متاحف كبرى للتاريخ المصري. ماذا يضم كل منها، وأين كنوز توت عنخ آمون والمومياوات الملكية الآن، وأيها تختار إن كان معك يوم واحد.',
      answer:
        'اذهب إلى المتحف المصري الكبير من أجل توت عنخ آمون وأوسع القاعات، بجوار الأهرامات. واذهب إلى المتحف القومي للحضارة المصرية من أجل المومياوات الملكية. واذهب إلى المتحف المصري بالتحرير من أجل المجموعة الكلاسيكية في مبناه الذي افتُتح عام 1902. وكل منها في جهة مختلفة من المدينة.',
      sections: [
        {
          heading: 'ما الفرق بين المتاحف الثلاثة؟',
          paragraphs: [
            '[[attraction:gem|المتحف المصري الكبير]] هو الجديد، بجوار أهرامات الجيزة، ومفتوح بالكامل منذ نوفمبر 2025. يعرض مقتنيات مقبرة توت عنخ آمون مجتمعة، وهي أكثر من 5000 قطعة، وفيه اثنتا عشرة قاعة رئيسية.',
            '[[attraction:egyptian-museum|المتحف المصري]] في ميدان التحرير هو التاريخي، افتُتح عام 1902. وتذكر وزارة السياحة والآثار من روائعه لوحة نارمر، وتماثيل خوفو وخفرع ومنكاورع، وكنوز تانيس.',
            '[[attraction:nmec|المتحف القومي للحضارة المصرية]] في الفسطاط يعرض مصر من عصور ما قبل التاريخ إلى اليوم، وفيه المومياوات الملكية: نُقلت إليه 22 مومياء من المتحف المصري في 3 أبريل 2021.',
          ],
          figures: [
            {
              type: 'table',
              title: 'المتاحف الثلاثة جنبًا إلى جنب',
              columns: ['', 'المتحف المصري الكبير', 'المتحف المصري', 'متحف الحضارة'],
              rows: [
                ['الموقع', 'الجيزة بجوار الأهرامات', 'ميدان التحرير', 'الفسطاط، مصر القديمة'],
                ['تقصده من أجل', 'كنوز توت عنخ آمون', 'المجموعة الكلاسيكية', 'المومياوات الملكية'],
                ['الافتتاح', 'بالكامل في نوفمبر 2025', '1902', '2021'],
                ['المواعيد', '9 صباحًا – 6 مساءً', '9 صباحًا – 5 مساءً', '9 صباحًا – 5 مساءً'],
                ['السهر', 'الأربعاء والسبت حتى 9 مساءً', 'غير مذكور', 'مذكورة فترة مسائية'],
              ],
            },
          ],
        },
        {
          heading: 'أين كنوز توت عنخ آمون الآن؟',
          paragraphs: [
            'في المتحف المصري الكبير. قاعات توت عنخ آمون فيه تعرض مقتنيات مقبرته مجتمعة، ومنها القناع الذهبي. ولم تعد في المتحف المصري بالتحرير. وحكاية المقبرة في [[article:tutankhamun-tomb-and-treasure|توت عنخ آمون: المقبرة والاكتشاف والكنز اليوم]].',
          ],
        },
        {
          heading: 'أين المومياوات الملكية الآن؟',
          paragraphs: [
            'في المتحف القومي للحضارة المصرية. نُقل إليه ثمانية عشر ملكًا وأربع ملكات من التحرير في أبريل 2021، وقاعة المومياوات الملكية تقع أسفل القاعة الرئيسية للمتحف.',
          ],
        },
        {
          heading: 'أي متحف تختار إن كان معك يوم واحد؟',
          paragraphs: [
            'إن كنت ستزور الأهرامات فالمتحف المصري الكبير: هو بجوارها، ويوم الجيزة عندنا يجمعهما. وإن كان معك يوم ثانٍ للمتاحف فيوم المتاحف عندنا يجمع المتحف المصري ومتحف الحضارة، فلا يفوتك من الثلاثة شيء في اليومين.',
            'وإن لم يكن أمامك إلا متحف واحد في يوم بلا أهرامات، فاختر بحسب ما تريد أن تقف أمامه: قناع توت عنخ آمون، أو المومياوات الملكية، أو تماثيل الملوك الذين بنوا الأهرامات.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'اختر بحسب ما تريد أن تراه',
              items: [
                { title: 'قناع توت عنخ آمون الذهبي', text: 'المتحف المصري الكبير، الجيزة.' },
                { title: 'المومياوات الملكية', text: 'المتحف القومي للحضارة المصرية، الفسطاط.' },
                { title: 'تماثيل بناة الأهرامات', text: 'المتحف المصري، التحرير.' },
              ],
            },
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'هل المتحف المصري الكبير هو المتحف المصري بالتحرير؟',
          answer:
            'لا. المتحف المصري الكبير هو المتحف الجديد بجوار أهرامات الجيزة. والمتحف المصري هو الأقدم في ميدان التحرير، وقد افتُتح عام 1902.',
        },
        {
          question: 'في أي متحف توجد المومياوات الملكية؟',
          answer:
            'في المتحف القومي للحضارة المصرية بالفسطاط. نُقلت إليه 22 مومياء ملكية من المتحف المصري في أبريل 2021.',
        },
        {
          question: 'في أي متحف يوجد قناع توت عنخ آمون؟',
          answer: 'في المتحف المصري الكبير بالجيزة، في قاعات توت عنخ آمون.',
        },
        {
          question: 'هل يمكن زيارة المتاحف الثلاثة في يوم واحد؟',
          answer:
            'هي في ثلاث جهات مختلفة من المدينة وكل منها واسع، ولذلك لا نرتّب اليوم هكذا. يوم الجيزة عندنا يشمل المتحف المصري الكبير، ويوم المتاحف يشمل الآخرَين.',
        },
      ],
    },
  },
};
