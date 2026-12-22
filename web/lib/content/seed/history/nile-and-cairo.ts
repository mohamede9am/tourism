import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { EGYMON_HISTORIC_CAIRO, IDAHO_CAIRO, MIT_FUSTAT, NATGEO_GENIZA, UNESCO_CAIRO } from './sources';

const SOURCES = [MIT_FUSTAT, IDAHO_CAIRO, NATGEO_GENIZA, EGYMON_HISTORIC_CAIRO, UNESCO_CAIRO];

export const nileAndCairo: Article = {
  id: 'why-cairo-is-here',
  kind: 'history',
  topicIds: ['islamic-cairo-history'],
  attractionIds: ['hanging-church', 'ibn-tulun', 'citadel'],
  primaryTourId: 'old-city',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'why-cairo-was-built-here',
      title: 'The Nile and Cairo: why the city was built here',
      description:
        'Why Egypt’s capital stands where the Nile valley opens into the delta, and how four capitals in a row were founded on the same stretch of the east bank.',
      answer:
        'Cairo stands where the Nile valley opens into the delta, the point from which both halves of Egypt can be reached. The Romans held it with the fortress of Babylon. The Arabs founded Fustat beside that fortress in 641, and Cairo, founded in 969, was the fourth capital on the same stretch of the east bank.',
      sections: [
        {
          heading: 'What is special about this spot on the Nile?',
          paragraphs: [
            'It is where the river’s narrow valley fans out to form the delta. Whoever holds this point sits between Upper Egypt to the south and Lower Egypt to the north.',
            'The Romans understood this. Their fortress of Babylon stood on the east bank and guarded the head of the delta. Its remains are the oldest part of the city today: [[article:coptic-cairo-history|Coptic Cairo]] grew inside and around it.',
          ],
        },
        {
          heading: 'Why did the Arabs not keep Alexandria as the capital?',
          paragraphs: [
            'Because this site served them better. After the conquest of 640–641, the new capital, Fustat, was placed beside Babylon. It was closer to the Arabian Peninsula than Alexandria was, and it made it easier to communicate with both Upper and Lower Egypt.',
            'Sources give the year of Fustat’s founding as 641 or 642. We use 641 here.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'Four steps on the same bank of the river',
              items: [
                { label: 'Roman fortress of Babylon guards the head of the delta', period: 'Before 641' },
                { label: 'Fustat founded beside the fortress', period: '641' },
                { label: 'Mosque of Ibn Tulun built', period: '876–879' },
                { label: 'Cairo founded as the Fatimid capital', period: '969' },
              ],
            },
          ],
        },
        {
          heading: 'How many capitals were founded here?',
          paragraphs: [
            'Four, one after another. Cairo, founded as the capital of the Fatimid caliphate, was the fourth capital of Egypt’s Islamic period, after Fustat, al-Askar and al-Qatai. Each was laid out close to the one before it.',
            'In time they grew into one city. That is the story told in [[article:historic-cairo-thousand-years|Historic Cairo: a thousand years in one walk]].',
          ],
        },
        {
          heading: 'What can I still see of this story?',
          paragraphs: [
            'The beginning and the later chapters. The Roman fortress survives in Coptic Cairo. The Mosque of Ibn Tulun, built in 876–879, is older than Cairo itself. And the Fatimid city is the old walled city around al-Azhar.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Is Cairo the first capital on this site?',
          answer: 'No. It was the fourth capital of the Islamic period, after Fustat, al-Askar and al-Qatai.',
        },
        {
          question: 'When was Fustat founded?',
          answer:
            'In 641 according to most of our sources; some give 642. It was placed beside the Roman fortress of Babylon.',
        },
      ],
    },
    ar: {
      slug: 'لماذا-بنيت-القاهرة-هنا',
      title: 'النيل والقاهرة: لماذا بُنيت المدينة هنا؟',
      description:
        'لماذا تقوم عاصمة مصر حيث ينفتح وادي النيل على الدلتا، وكيف تأسست أربع عواصم متتالية على الشريط نفسه من الضفة الشرقية.',
      answer:
        'تقوم القاهرة حيث ينفتح وادي النيل على الدلتا، وهي النقطة التي يمكن منها الوصول إلى شطري مصر. أمسك بها الرومان بحصن بابليون. ثم أسس العرب الفسطاط بجوار الحصن عام 641، والقاهرة التي تأسست عام 969 كانت العاصمة الرابعة على الشريط نفسه من الضفة الشرقية.',
      sections: [
        {
          heading: 'ما المميز في هذا الموضع من النيل؟',
          paragraphs: [
            'هنا ينفتح وادي النهر الضيق ليكوّن الدلتا. ومن يمسك بهذه النقطة يقف بين الصعيد جنوبًا والوجه البحري شمالًا.',
            'وقد فهم الرومان ذلك. كان حصن بابليون على الضفة الشرقية يحرس رأس الدلتا. وبقاياه اليوم أقدم جزء في المدينة: [[article:coptic-cairo-history|القاهرة القبطية]] نشأت داخله وحوله.',
          ],
        },
        {
          heading: 'لماذا لم يُبقِ العرب على الإسكندرية عاصمة؟',
          paragraphs: [
            'لأن هذا الموقع كان أنسب لهم. بعد الفتح في 640–641 أقيمت العاصمة الجديدة، الفسطاط، بجوار بابليون. كانت أقرب إلى الجزيرة العربية من الإسكندرية، ويسّرت الاتصال بالصعيد والوجه البحري معًا.',
            'تذكر المصادر تأسيس الفسطاط عام 641 أو 642. ونعتمد هنا 641.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'أربع خطوات على الضفة نفسها من النهر',
              items: [
                { label: 'حصن بابليون الروماني يحرس رأس الدلتا', period: 'قبل 641' },
                { label: 'تأسيس الفسطاط بجوار الحصن', period: '641' },
                { label: 'بناء جامع ابن طولون', period: '876–879' },
                { label: 'تأسيس القاهرة عاصمة للفاطميين', period: '969' },
              ],
            },
          ],
        },
        {
          heading: 'كم عاصمة تأسست هنا؟',
          paragraphs: [
            'أربع، واحدة بعد الأخرى. القاهرة، التي تأسست عاصمة للخلافة الفاطمية، كانت رابع عواصم مصر في العصر الإسلامي بعد الفسطاط والعسكر والقطائع. وكل واحدة أقيمت قريبًا من سابقتها.',
            'ومع الوقت صارت مدينة واحدة. وهذه هي الحكاية في مقال [[article:historic-cairo-thousand-years|القاهرة التاريخية: ألف سنة في جولة واحدة]].',
          ],
        },
        {
          heading: 'ماذا بقي من هذه الحكاية لأراه؟',
          paragraphs: [
            'البداية والفصول التالية. الحصن الروماني باقٍ في القاهرة القبطية. وجامع ابن طولون، المبني في 876–879، أقدم من القاهرة نفسها. والمدينة الفاطمية هي المدينة القديمة المسوّرة حول الأزهر.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'هل القاهرة أول عاصمة في هذا الموقع؟',
          answer: 'لا. كانت رابع عواصم العصر الإسلامي بعد الفسطاط والعسكر والقطائع.',
        },
        {
          question: 'متى تأسست الفسطاط؟',
          answer: 'عام 641 بحسب أغلب مصادرنا، وبعضها يذكر 642. وقد أقيمت بجوار حصن بابليون الروماني.',
        },
      ],
    },
  },
};
