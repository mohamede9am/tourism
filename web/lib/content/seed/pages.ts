import type { StaticPage } from '../types';
import { DRAFT } from './shared';

/** Only what is already decided is written here. Prices, cancellation terms and company details wait for the owner. */
export const staticPages: readonly StaticPage[] = [
  {
    id: 'about',
    updatedAt: DRAFT,
    t: {
      en: {
        name: 'About',
        title: 'About us: private tours of Cairo, and its history explained',
        description: 'Who we are, how our private Cairo tours work and why we write about history.',
        paragraphs: [
          'We arrange private tours of Cairo and Giza: your own guide, your own car, and a day planned around what you want to see.',
          'We also write about the history behind the places we visit. Every article lists its sources, and every figure in it can be checked.',
          'You can ask us anything on WhatsApp before you book. A person answers.',
        ],
        faq: [],
      },
      ar: {
        name: 'من نحن',
        title: 'من نحن: جولات خاصة في القاهرة وتاريخها بشرح موثق',
        description: 'من نحن، وكيف تعمل جولاتنا الخاصة في القاهرة، ولماذا نكتب عن التاريخ.',
        paragraphs: [
          'ننظم جولات خاصة في القاهرة والجيزة: مرشد خاص بك، وسيارة خاصة بك، ويوم مرتب حسب ما تريد أن تراه.',
          'ونكتب كذلك عن تاريخ الأماكن التي نزورها. كل مقال يذكر مصادره، وكل رقم فيه يمكن التحقق منه.',
          'يمكنك أن تسألنا عن أي شيء عبر واتساب قبل الحجز، وسيرد عليك شخص حقيقي.',
        ],
        faq: [],
      },
    },
  },
  {
    id: 'contact',
    updatedAt: DRAFT,
    t: {
      en: {
        name: 'Contact',
        title: 'Contact us',
        description: 'Ask about a tour, a date or a custom plan. WhatsApp is the fastest way to reach us.',
        paragraphs: [
          'WhatsApp is the fastest way to reach us. Tell us your dates, how many you are and what you would like to see, and we reply with a plan and a price in US dollars.',
        ],
        faq: [],
      },
      ar: {
        name: 'تواصل معنا',
        title: 'تواصل معنا',
        description: 'اسأل عن جولة أو موعد أو برنامج خاص. واتساب أسرع وسيلة للوصول إلينا.',
        paragraphs: [
          'واتساب أسرع وسيلة للوصول إلينا. أخبرنا بتواريخك وعددكم وما تودون زيارته، ونرد عليك ببرنامج وسعر بالدولار الأمريكي.',
        ],
        faq: [],
      },
    },
  },
  {
    id: 'faq',
    updatedAt: DRAFT,
    t: {
      en: {
        name: 'Questions',
        title: 'Questions about our Cairo tours',
        description:
          'How booking works, what a private tour means, which languages our guides speak and how prices are shown.',
        paragraphs: [],
        faq: [
          {
            question: 'What does a private tour mean?',
            answer: 'The guide and the car are for your group only. Nobody else joins, and the day moves at your pace.',
          },
          {
            question: 'Which languages do your guides speak?',
            answer:
              'Each tour page lists the languages available for that tour. Tell us which one you need when you ask about a date.',
          },
          {
            question: 'In which currency are your prices?',
            answer: 'All prices are in US dollars, and you pay in US dollars.',
          },
          {
            question: 'How do I book?',
            answer:
              'Send us a WhatsApp message from the tour page. We confirm the date, the pickup time and the price, then send you the booking details.',
          },
          {
            question: 'Are the times in the tour programme fixed?',
            answer:
              'They are a guide to how the day runs. Your pickup time is confirmed with your booking, and a private tour can start earlier or later if you ask.',
          },
        ],
      },
      ar: {
        name: 'الأسئلة الشائعة',
        title: 'أسئلة شائعة عن جولاتنا في القاهرة',
        description: 'طريقة الحجز، ومعنى الجولة الخاصة، ولغات المرشدين، وطريقة عرض الأسعار.',
        paragraphs: [],
        faq: [
          {
            question: 'ما معنى الجولة الخاصة؟',
            answer: 'المرشد والسيارة لمجموعتك فقط. لا ينضم إليكم أحد، واليوم يسير على وتيرتكم.',
          },
          {
            question: 'ما اللغات التي يتحدثها المرشدون؟',
            answer: 'تذكر صفحة كل جولة اللغات المتاحة لها. أخبرنا باللغة التي تحتاجها عند السؤال عن الموعد.',
          },
          { question: 'بأي عملة تُعرض الأسعار؟', answer: 'كل الأسعار بالدولار الأمريكي، والدفع بالدولار الأمريكي.' },
          {
            question: 'كيف أحجز؟',
            answer:
              'أرسل لنا رسالة واتساب من صفحة الجولة. نؤكد لك التاريخ وموعد الاستقبال والسعر، ثم نرسل تفاصيل الحجز.',
          },
          {
            question: 'هل مواعيد برنامج الجولة ثابتة؟',
            answer:
              'هي تصور لسير اليوم. موعد الاستقبال يتأكد مع الحجز، ويمكن أن تبدأ الجولة الخاصة أبكر أو أبعد إذا طلبت.',
          },
        ],
      },
    },
  },
];
