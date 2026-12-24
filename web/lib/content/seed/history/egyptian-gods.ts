import type { Article, SourceLink } from '../../types';
import { MINISTRY_SERAPEUM, UNESCO_MEMPHIS } from '../place-kit';
import { SECOND_BATCH } from '../shared';

const AUSTRALIAN_GODS: SourceLink = {
  label: 'Australian Museum: Religion and gods in ancient Egypt (hundreds of gods, how each was shown, their families)',
  labelAr: 'المتحف الأسترالي: الديانة والآلهة في مصر القديمة (مئات الآلهة، وهيئة كل منها وأسرته)',
  url: 'https://australian.museum/learn/cultures/international-collection/ancient-egyptian/religion-and-gods-in-ancient-egypt/',
};
const MET_DIVINE: SourceLink = {
  label:
    'The Metropolitan Museum of Art: Divine Egypt (Horus by about 3100 BC, Hathor by about 2600 BC, Re, Maat, Ptah)',
  labelAr: 'متحف المتروبوليتان: مصر الإلهية (حورس منذ نحو 3100 ق.م، وحتحور منذ نحو 2600 ق.م، ورع وماعت وبتاح)',
  url: 'https://www.metmuseum.org/exhibitions/divine-egypt/inside-the-exhibition',
};
const RSC_OSIRIS: SourceLink = {
  label: 'Royal Society of Chemistry, Education: Egyptian myths (the story of Osiris, Isis and the box)',
  labelAr: 'الجمعية الملكية للكيمياء، التعليم: أساطير مصرية (قصة أوزوريس وإيزيس والصندوق)',
  url: 'https://edu.rsc.org/resources/egyptian-myths/1619.article',
};
const SOURCES = [AUSTRALIAN_GODS, MET_DIVINE, RSC_OSIRIS, MINISTRY_SERAPEUM, UNESCO_MEMPHIS];

/** The gods a visitor meets on a wall or in a museum case, and how to tell one from another. */
export const egyptianGods: Article = {
  id: 'egyptian-gods',
  kind: 'history',
  topicIds: ['ancient-egypt-history'],
  attractionIds: ['egyptian-museum', 'memphis', 'saqqara'],
  primaryTourId: 'museums-day',
  publishedAt: SECOND_BATCH,
  updatedAt: SECOND_BATCH,
  t: {
    en: {
      slug: 'egyptian-gods-names-and-meanings',
      title: 'Egyptian gods: names, and how to tell them apart',
      description:
        'The Egyptian gods you will meet in Cairo’s museums and temples: Re, Osiris, Isis, Horus, Anubis, Hathor and Thoth, what each stood for and how to spot them.',
      answer:
        'The ancient Egyptians had hundreds of gods, but a visitor meets the same dozen again and again. Look at the head first: a falcon is Horus or the sun god Re, a jackal is Anubis, an ibis is Thoth, a lioness is Sakhmet, and a man wrapped like a mummy is Osiris. The crown and what is held in the hand settle the rest.',
      sections: [
        {
          heading: 'How do you recognise an Egyptian god?',
          paragraphs: [
            'By the head, then the crown. Gods were shown as people, as animals, or as a person with an animal’s head. The animal was not worshipped as the god: it was a sign, a way to say what the god could do.',
            'One sign can belong to several gods, and gods could merge, so the name written beside the figure is what decides. That is the moment a guide who reads hieroglyphs earns the day.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Who is that on the wall?',
              columns: ['What you see', 'God', 'Known for'],
              rows: [
                ['Falcon’s head', 'Horus', 'Kingship and the sky'],
                ['Jackal’s head', 'Anubis', 'Embalming, guarding the dead'],
                ['Ibis’s head', 'Thoth', 'Wisdom and writing'],
                ['Lioness’s head', 'Sakhmet', 'War and destruction'],
                ['Cat’s head', 'Bastet', 'Protecting the home'],
                ['Cow’s horns and a sun disk', 'Hathor', 'Many sides of life'],
                ['An ostrich feather', 'Maat', 'What is right'],
              ],
            },
          ],
        },
        {
          heading: 'Who were Osiris, Isis and Horus?',
          paragraphs: [
            'A family, and the best-known story of ancient Egypt. Osiris was a good king who taught people to farm. His brother Seth tricked him into a box and killed him. Isis, his wife, searched for his body and brought it back together. Osiris became the ruler of the dead, and their son Horus took the throne of the living.',
            'Every pharaoh stood inside that story: Horus while he lived, Osiris when he died. It is also why the dead were made into mummies, as Osiris had been: [[article:mummification-step-by-step|how a mummy was made]].',
          ],
          figures: [
            {
              type: 'steps',
              title: 'The story in four moments',
              items: [
                { title: 'Osiris rules', text: 'He gives people laws and shows them how to grow food.' },
                { title: 'Seth kills him', text: 'With a box made to fit no one else.' },
                { title: 'Isis finds him', text: 'She searches Egypt until his body is whole again.' },
                { title: 'Horus is king', text: 'The son rules the living, the father the dead.' },
              ],
            },
          ],
        },
        {
          heading: 'Who was the most important god?',
          paragraphs: [
            'It depends on when and where you ask. The sun god Re was among the greatest: he was born each morning, crossed the sky by day and passed through the underworld by night, and that circle kept the world in order. Two others are among the oldest we can name: Horus is shown by about 3100 BC, Hathor by about 2600 BC.',
            'Each city had its own gods, and when a city became powerful its god rose with it. Amun joined with Re and became Amun-Re, the supporter of kings. In Memphis, [[attraction:memphis|the old capital]] south of Cairo, people said that Ptah had made the world by speaking.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'One day in the life of Re',
              items: [
                { title: 'Dawn', text: 'He is born again, and light returns.' },
                { title: 'Day', text: 'He crosses the sky from east to west.' },
                { title: 'Night', text: 'He passes through the underworld.' },
                { title: 'Dawn again', text: 'The world has held together for another day.' },
              ],
            },
          ],
        },
        {
          heading: 'Where do you meet the gods in Cairo?',
          paragraphs: [
            'In [[attraction:egyptian-museum|the Egyptian Museum]], where they stand in stone and bronze at eye level. At [[attraction:saqqara|Saqqara]], in the Serapeum, the underground galleries where the Apis bulls, sacred to Ptah, were buried. And at [[attraction:memphis|Memphis]], where Ptah’s great temple stood.',
            'The ages these gods lived through are laid out in [[article:ancient-egypt-in-one-page|ancient Egypt on one page]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'How many gods did ancient Egypt have?',
          answer:
            'Hundreds are known by name. Many were local to one city, and many had similar roles or were merged with each other over time.',
        },
        {
          question: 'Which Egyptian god has a jackal’s head?',
          answer: 'Anubis, the god of embalming, who guarded the dead and guided them through the underworld.',
        },
        {
          question: 'What is the difference between Horus and Re?',
          answer:
            'Both can have a falcon’s head. Horus stood for kingship and the sky; Re was the sun itself. The name written beside the figure tells you which one it is.',
        },
        {
          question: 'Who was the Egyptian god of the dead?',
          answer:
            'Osiris, shown wrapped like a mummy, wearing a tall white crown with feathers and holding a crook and a flail.',
        },
      ],
    },
    ar: {
      slug: 'آلهة-مصر-القديمة',
      title: 'آلهة مصر القديمة: أسماؤهم وكيف تميّز بينهم',
      description:
        'المعبودات التي ستراها في متاحف القاهرة ومعابدها: رع وأوزوريس وإيزيس وحورس وأنوبيس وحتحور وتحوت، وما الذي مثّله كل منهم في عقيدة المصريين وكيف تعرفه.',
      answer:
        'عبد المصريون القدماء مئات الآلهة، لكن الزائر يقابل نحو عشرة منها مرة بعد مرة. انظر إلى الرأس أولًا: الصقر لحورس أو لإله الشمس رع، وابن آوى لأنوبيس، وطائر أبو منجل لتحوت، واللبؤة لسخمت، والرجل الملفوف كالمومياء هو أوزوريس. ثم يحسم التاج وما في اليد بقية الأمر.',
      sections: [
        {
          heading: 'كيف تتعرف على المعبود المصري؟',
          paragraphs: [
            'من الرأس ثم التاج. كانت المعبودات تُصوَّر في هيئة بشر أو حيوان أو جسد إنسان برأس حيوان. ولم يكن الحيوان نفسه هو المعبود، بل علامة تقول ما يقدر عليه في نظرهم.',
            'وقد تشترك أكثر من شخصية في علامة واحدة، وقد يندمج معبودان في واحد، فالاسم المكتوب بجوار الصورة هو الفاصل. وهنا تظهر قيمة مرشد يقرأ الهيروغليفية.',
          ],
          figures: [
            {
              type: 'table',
              title: 'من هذا الذي على الجدار؟',
              columns: ['ما تراه', 'الاسم', 'ارتبط بـ'],
              rows: [
                ['رأس صقر', 'حورس', 'الملك والسماء'],
                ['رأس ابن آوى', 'أنوبيس', 'التحنيط وحراسة الموتى'],
                ['رأس أبو منجل', 'تحوت', 'الحكمة والكتابة'],
                ['رأس لبؤة', 'سخمت', 'الحرب والدمار'],
                ['رأس قطة', 'باستت', 'حماية البيت'],
                ['قرنا بقرة بينهما قرص الشمس', 'حتحور', 'جوانب كثيرة من الحياة'],
                ['ريشة نعام', 'ماعت', 'الحق والنظام'],
              ],
            },
          ],
        },
        {
          heading: 'من هم أوزوريس وإيزيس وحورس؟',
          paragraphs: [
            'أسرة واحدة، وأشهر أسطورة في مصر القديمة. تحكي الأسطورة أن أوزوريس كان ملكًا صالحًا علّم الناس الزراعة، فخدعه أخوه ست بصندوق وقتله. فبحثت زوجته إيزيس عن جسده حتى جمعته. وصار أوزوريس حاكم عالم الموتى، وجلس ابنهما حورس على عرش الأحياء.',
            'وكان كل ملك يرى نفسه داخل هذه القصة: هو حورس في حياته وأوزوريس بعد موته. ولهذا أيضًا حُنّط الموتى كما حدث لأوزوريس في الأسطورة: [[article:mummification-step-by-step|كيف كانت تُصنع المومياء]].',
          ],
          figures: [
            {
              type: 'steps',
              title: 'الأسطورة في أربع لحظات',
              items: [
                { title: 'أوزوريس يحكم', text: 'يضع القوانين ويعلّم الناس الزراعة.' },
                { title: 'ست يقتله', text: 'بصندوق صُنع على مقاسه وحده.' },
                { title: 'إيزيس تجده', text: 'تبحث في مصر حتى يكتمل جسده.' },
                { title: 'حورس ملكًا', text: 'الابن يحكم الأحياء والأب يحكم الموتى.' },
              ],
            },
          ],
        },
        {
          heading: 'من كان أهم الآلهة عندهم؟',
          paragraphs: [
            'يختلف الجواب باختلاف العصر والمدينة. كان رع، إله الشمس، من أعظمهم: يولد كل صباح ويعبر السماء نهارًا ثم يمر بالعالم السفلي ليلًا، وبهذه الدورة يبقى العالم منتظمًا في عقيدتهم. ومن أقدم الأسماء المعروفة حورس، ويظهر منذ نحو 3100 ق.م، وحتحور منذ نحو 2600 ق.م.',
            'وكان لكل مدينة معبودها، فإذا قويت المدينة علا شأنه معها. اندمج آمون مع رع فصار آمون رع سند الملوك. وفي ممفيس، [[attraction:memphis|العاصمة القديمة]] جنوب القاهرة، قالوا إن بتاح خلق العالم بالكلمة.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'يوم من رحلة رع كما تخيلها المصريون',
              items: [
                { title: 'الفجر', text: 'يولد من جديد ويعود الضوء.' },
                { title: 'النهار', text: 'يعبر السماء من الشرق إلى الغرب.' },
                { title: 'الليل', text: 'يمر بالعالم السفلي.' },
                { title: 'الفجر مرة أخرى', text: 'تماسك العالم يومًا آخر.' },
              ],
            },
          ],
        },
        {
          heading: 'أين تراهم في القاهرة؟',
          paragraphs: [
            'في [[attraction:egyptian-museum|المتحف المصري]] حيث تقف تماثيلهم من الحجر والبرونز أمام عينيك. وفي [[attraction:saqqara|سقارة]] في السرابيوم، وهو سراديب دُفنت فيها عجول أبيس المقدسة لبتاح. وفي [[attraction:memphis|ممفيس]] حيث قام معبد بتاح الكبير.',
            'أما العصور التي عاشت فيها هذه العقائد فتجدها في [[article:ancient-egypt-in-one-page|مصر القديمة في صفحة واحدة]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'كم عدد آلهة مصر القديمة؟',
          answer:
            'المعروف منها بالاسم مئات. كثير منها خاص بمدينة واحدة، وكثير تشابهت أدواره أو اندمج مع غيره عبر الزمن.',
        },
        {
          question: 'من المعبود الذي له رأس ابن آوى؟',
          answer: 'أنوبيس، وقد ارتبط بالتحنيط وبحراسة الموتى وإرشادهم في العالم السفلي بحسب عقيدتهم.',
        },
        {
          question: 'ما الفرق بين حورس ورع؟',
          answer:
            'كلاهما قد يظهر برأس صقر. ارتبط حورس بالملك والسماء، أما رع فهو الشمس نفسها. والاسم المكتوب بجوار الصورة يحسم أيهما.',
        },
        {
          question: 'من كان إله الموتى عند المصريين القدماء؟',
          answer: 'أوزوريس، ويظهر ملفوفًا كالمومياء وعلى رأسه تاج أبيض عالٍ تحفّه ريشتان وفي يديه عصا معقوفة ومذبّة.',
        },
      ],
    },
  },
};
