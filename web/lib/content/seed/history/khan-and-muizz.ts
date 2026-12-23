import type { Article } from '../../types';
import { DRAFT } from '../shared';
import { EGYMON_MUIZZ, EGYPT_TODAY_MUIZZ, MIT_KHAN, WIKIPEDIA_KHAN } from './sources';

const SOURCES = [EGYMON_MUIZZ, EGYPT_TODAY_MUIZZ, WIKIPEDIA_KHAN, MIT_KHAN];

export const khanAndMuizz: Article = {
  id: 'khan-el-khalili-and-al-muizz',
  kind: 'history',
  topicIds: ['islamic-cairo-history'],
  attractionIds: ['khan-el-khalili', 'al-azhar'],
  primaryTourId: 'old-city',
  publishedAt: DRAFT,
  updatedAt: DRAFT,
  t: {
    en: {
      slug: 'khan-el-khalili-and-al-muizz-street-history',
      title: 'Khan el-Khalili and al-Muizz Street: a short history',
      description:
        'Where Cairo’s old bazaar got its name, who built the first khan in the 1380s, and how al-Muizz Street ties the old city together from gate to gate.',
      answer:
        'Khan el-Khalili is named after one building: a khan, or merchants’ inn, put up between 1382 and 1389 by the Mamluk emir Jaharkas al-Khalili. The name spread to the whole market around it. Beside it runs al-Muizz Street, the old city’s main street, from the gate of Bab al-Futuh to Bab Zuwayla.',
      sections: [
        {
          heading: 'Where does the name Khan el-Khalili come from?',
          paragraphs: [
            'From a man and a building. Jaharkas al-Khalili was Master of the Stables to Sultan Barquq. During the sultan’s first reign, from 1382 to 1389, he built a large khan in the middle of the city, and it took his name.',
            'A khan was an inn for merchants and their goods. In time the name stopped meaning one building and came to mean the whole trading district.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'From a caliph’s street to today’s bazaar',
              items: [
                { label: 'Reign of al-Muizz, the caliph the street is named after', period: '953–975' },
                { label: 'Jaharkas al-Khalili builds his khan', period: '1382–1389' },
                { label: 'Sultan al-Ghuri rebuilds on the site of the first khan', period: '1511' },
                { label: 'Restoration of al-Muizz Street begins', period: '1997' },
              ],
            },
          ],
        },
        {
          heading: 'Is the first khan still there?',
          paragraphs: [
            'Not as it was built. In 1511 Sultan al-Ghuri put up a new trading building on the site of the original khan. What you walk through today is a district that kept the name while its buildings changed.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'How the name of one building became the name of a district',
              items: [
                {
                  title: '1382–1389',
                  text: 'Jaharkas al-Khalili builds a khan, an inn for merchants and their goods.',
                },
                { title: 'The name spreads', text: 'It comes to mean the whole trading district around the khan.' },
                {
                  title: '1511',
                  text: 'Sultan al-Ghuri puts up a new trading building on the site of the first khan.',
                },
                { title: 'Today', text: 'The district keeps the name; its buildings have changed.' },
              ],
            },
          ],
        },
        {
          heading: 'What is al-Muizz Street?',
          paragraphs: [
            'The spine of the old walled city. It is named after the Fatimid caliph al-Muizz li-Din Allah, who reigned from 953 to 975 and first laid it out.',
            'It runs for about one kilometre between two gates of the old city walls: Bab al-Futuh in the north and Bab Zuwayla in the south. On the way it passes Khan el-Khalili and al-Ghuriyya.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'Al-Muizz Street in three numbers',
              items: [
                { value: 'About 1 km', label: 'From Bab al-Futuh in the north to Bab Zuwayla in the south' },
                { value: '953–975', label: 'The reign of the caliph it is named after' },
                { value: '1997', label: 'The year its restoration began' },
              ],
            },
          ],
        },
        {
          heading: 'How do I see both?',
          paragraphs: [
            'On foot, and together. The bazaar opens off the street, so one walk takes in both. A restoration that began in 1997 turned the street into what is often called an open-air museum.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'How old is Khan el-Khalili?',
          answer: 'The khan that gave it its name was built between 1382 and 1389, more than six centuries ago.',
        },
        {
          question: 'How long is al-Muizz Street?',
          answer: 'About one kilometre, from Bab al-Futuh in the north to Bab Zuwayla in the south.',
        },
      ],
    },
    ar: {
      slug: 'تاريخ-خان-الخليلي-وشارع-المعز',
      title: 'خان الخليلي وشارع المعز: تاريخ مختصر',
      description:
        'من أين جاء اسم سوق القاهرة القديم، ومن بنى الخان الأول في ثمانينيات القرن الرابع عشر، وكيف يربط شارع المعز المدينة القديمة من باب إلى باب.',
      answer:
        'خان الخليلي سُمي على مبنى واحد: خان للتجار بناه الأمير المملوكي جهاركس الخليلي بين عامي 1382 و1389. ثم امتد الاسم إلى السوق كله من حوله. وبجواره يمتد شارع المعز، الشارع الرئيسي للمدينة القديمة، من باب الفتوح إلى باب زويلة.',
      sections: [
        {
          heading: 'من أين جاء اسم خان الخليلي؟',
          paragraphs: [
            'من رجل ومبنى. كان جهاركس الخليلي أمير آخور السلطان برقوق، أي المسؤول عن إسطبلاته. وفي فترة حكم السلطان الأولى، من 1382 إلى 1389، بنى خانًا كبيرًا في وسط المدينة فحمل اسمه.',
            'والخان نُزُل للتجار وبضائعهم. ومع الوقت لم يعد الاسم يعني مبنى واحدًا، بل الحي التجاري كله.',
          ],
          figures: [
            {
              type: 'timeline',
              title: 'من شارع الخليفة إلى سوق اليوم',
              items: [
                { label: 'حكم المعز، الخليفة الذي سُمي الشارع باسمه', period: '953–975' },
                { label: 'جهاركس الخليلي يبني خانه', period: '1382–1389' },
                { label: 'السلطان الغوري يبني في موقع الخان الأول', period: '1511' },
                { label: 'بدء ترميم شارع المعز', period: '1997' },
              ],
            },
          ],
        },
        {
          heading: 'هل الخان الأول ما زال موجودًا؟',
          paragraphs: [
            'ليس كما بُني. في عام 1511 أقام السلطان الغوري مبنى تجاريًا جديدًا في موقع الخان الأصلي. وما تمشي فيه اليوم حي احتفظ بالاسم وتغيرت مبانيه.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'كيف صار اسم مبنى واحد اسمًا لحيّ كامل',
              items: [
                { title: '1382–1389', text: 'يبني جهاركس الخليلي خانًا، أي نُزُلًا للتجار وبضائعهم.' },
                { title: 'الاسم ينتشر', text: 'يصير اسمًا للحي التجاري كله حول الخان.' },
                { title: '1511', text: 'يقيم السلطان الغوري مبنى تجاريًّا جديدًا في موقع الخان الأول.' },
                { title: 'اليوم', text: 'بقي الاسم للحي وتغيّرت مبانيه.' },
              ],
            },
          ],
        },
        {
          heading: 'ما هو شارع المعز؟',
          paragraphs: [
            'هو عمود المدينة القديمة المسوّرة. سُمي باسم الخليفة الفاطمي المعز لدين الله، الذي حكم من 953 إلى 975 وكان أول من أنشأه.',
            'يمتد نحو كيلومتر واحد بين بابين من أبواب سور المدينة القديمة: باب الفتوح شمالًا وباب زويلة جنوبًا. ويمر في طريقه بخان الخليلي والغورية.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'شارع المعز في ثلاثة أرقام',
              items: [
                { value: 'نحو 1 كم', label: 'من باب الفتوح شمالًا إلى باب زويلة جنوبًا' },
                { value: '953–975', label: 'حكم الخليفة الذي سُمي باسمه' },
                { value: '1997', label: 'عام بدء ترميمه' },
              ],
            },
          ],
        },
        {
          heading: 'كيف أرى الاثنين؟',
          paragraphs: [
            'مشيًا، ومعًا. السوق يتفرع من الشارع، فجولة واحدة تكفي للاثنين. وقد حوّل الترميم الذي بدأ عام 1997 الشارع إلى ما يوصف كثيرًا بأنه متحف مفتوح.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'كم عمر خان الخليلي؟',
          answer: 'الخان الذي أعطاه اسمه بُني بين عامي 1382 و1389، أي قبل أكثر من ستة قرون.',
        },
        {
          question: 'كم طول شارع المعز؟',
          answer: 'نحو كيلومتر واحد، من باب الفتوح شمالًا إلى باب زويلة جنوبًا.',
        },
      ],
    },
  },
};
