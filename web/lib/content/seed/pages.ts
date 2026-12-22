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
        title: 'About us: private Cairo tours and its history',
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
        description: 'من نحن، وكيف تعمل جولاتنا الخاصة في القاهرة والجيزة، ولماذا نكتب عن تاريخ الأماكن التي نزورها.',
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
        description:
          'اسأل عن جولة أو موعد أو برنامج خاص في القاهرة. واتساب أسرع وسيلة للوصول إلينا، ويرد عليك شخص حقيقي.',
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
          {
            question: 'What is included in a day tour?',
            answer:
              'A private guide, a private air-conditioned car, and pickup and drop-off at your hotel. Each tour page lists what is included; anything not on that list is not included.',
          },
          {
            question: 'Where do you pick me up?',
            answer: 'From any hotel in Cairo or Giza. Your guide meets you in the hotel lobby.',
          },
          {
            question: 'Can you plan several days for me?',
            answer:
              'Yes. The itineraries pages show ready plans for one, two and three days, and the trip planner sends us your dates and interests so we can lay the days out for you.',
          },
          {
            question: 'What do you do with my details?',
            answer:
              'The site does not ask for your name or phone number. When you send a request we record what you filled in, such as dates and group size, and WhatsApp opens with your message. The privacy page has the details.',
          },
        ],
      },
      ar: {
        name: 'الأسئلة الشائعة',
        title: 'أسئلة شائعة عن جولاتنا في القاهرة',
        description:
          'إجابات عن جولاتنا في القاهرة: طريقة الحجز، ومعنى الجولة الخاصة، ولغات المرشدين، وطريقة عرض الأسعار.',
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
          {
            question: 'ماذا تشمل الجولة اليومية؟',
            answer:
              'مرشدًا خاصًا، وسيارة خاصة مكيفة، والاستقبال والتوصيل من وإلى فندقك. صفحة كل جولة تذكر ما تشمله، وكل ما لم يُذكر فيها غير مشمول.',
          },
          {
            question: 'من أين يكون الاستقبال؟',
            answer: 'من أي فندق في القاهرة أو الجيزة. يلتقي بك المرشد في بهو الفندق.',
          },
          {
            question: 'هل يمكن أن ترتبوا لي عدة أيام؟',
            answer:
              'نعم. صفحات خطط الزيارة تعرض خططًا جاهزة ليوم ويومين وثلاثة أيام، وصفحة «خطط رحلتك» ترسل لنا تواريخك واهتماماتك لنرتب لك الأيام.',
          },
          {
            question: 'ماذا تفعلون ببياناتي؟',
            answer:
              'الموقع لا يطلب اسمك ولا رقم هاتفك. عند إرسال الطلب نسجل ما كتبته، مثل التواريخ وعدد الأفراد، ويُفتح واتساب برسالتك. التفاصيل في صفحة الخصوصية.',
          },
        ],
      },
    },
  },
  {
    // A plain account of what the site does today (docs/engineering/07-leads.md). It is not legal advice and makes
    // no legal claims: the owner reviews it, and adds the company's name and contact, before the site opens.
    id: 'privacy',
    updatedAt: DRAFT,
    t: {
      en: {
        name: 'Privacy',
        title: 'Privacy: what this site records',
        description: 'What we record when you use this site, what we do not, and which other services are involved.',
        paragraphs: [
          'Draft for review. This page describes what the site does today, in plain words.',
          'When you send a request from a tour page or from “Plan your trip”, we record what you filled in: the tour or plan, your dates, how many people, your interests, the guide language and your note. We do not ask for your name or phone number on the site, and we do not record them.',
          'Your request also opens WhatsApp with a message you can read and change before you send it. The message carries a short code so we can match your chat to your request. Once you send it, the conversation happens in WhatsApp, which is run by Meta under its own terms.',
          'The maps on this site are drawn with map images from OpenStreetMap. Your browser asks its servers for those images, so they see your address as any website you visit does.',
          'The site sets one cookie, which remembers the language you were shown. It runs no advertising or tracking scripts.',
          'To ask what we hold about a request or to have it removed, send us its code on WhatsApp.',
        ],
        faq: [],
      },
      ar: {
        name: 'الخصوصية',
        title: 'الخصوصية: ما الذي يسجله هذا الموقع',
        description: 'ما نسجله عند استخدامك لهذا الموقع، وما لا نسجله، والخدمات الأخرى المشاركة.',
        paragraphs: [
          'مسودة للمراجعة. تصف هذه الصفحة ما يفعله الموقع اليوم بكلمات بسيطة.',
          'عندما ترسل طلبًا من صفحة جولة أو من «خطط رحلتك»، نسجل ما كتبته: الجولة أو الخطة، وتواريخك، وعدد الأفراد، واهتماماتك، ولغة المرشد، وملاحظتك. لا نطلب اسمك ولا رقم هاتفك في الموقع، ولا نسجلهما.',
          'يفتح طلبك كذلك واتساب برسالة يمكنك قراءتها وتعديلها قبل إرسالها. تحمل الرسالة رمزًا قصيرًا لنربط محادثتك بطلبك. بعد الإرسال تجري المحادثة في واتساب، وهو خدمة تديرها شركة ميتا بشروطها.',
          'الخرائط في هذا الموقع تُرسم بصور خرائط من OpenStreetMap. يطلب متصفحك هذه الصور من خوادمها، فترى عنوانك كما يراه أي موقع تزوره.',
          'يضع الموقع ملف تعريف ارتباط واحدًا يتذكر اللغة التي عُرضت لك. ولا يشغّل إعلانات أو أدوات تتبع.',
          'لتسأل عما نحتفظ به عن طلب ما أو لتطلب حذفه، أرسل لنا رمزه عبر واتساب.',
        ],
        faq: [],
      },
    },
  },
];
