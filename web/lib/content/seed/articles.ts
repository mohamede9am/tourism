import type { Article } from '../types';
import { DRAFT, NOTE_AR, NOTE_EN } from './shared';

export const articles: readonly Article[] = [
  {
    id: 'gem-what-to-see',
    kind: 'guide',
    primaryTourId: 'pyramids-gem',
    author: 'Siyaha editorial team',
    publishedAt: DRAFT,
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'what-to-see-in-the-grand-egyptian-museum',
        title: 'What to see in the Grand Egyptian Museum',
        description:
          'A visitor guide to the Grand Egyptian Museum: how to plan the visit and how a private guide changes the day.',
        answer: NOTE_EN,
        sections: [
          {
            heading: 'Planning the visit',
            paragraphs: ['The article body is written and sourced before this page goes live.'],
          },
        ],
        sources: [],
        faq: [],
      },
    },
  },
  {
    id: 'how-pyramids-built',
    kind: 'history',
    primaryTourId: 'pyramids-gem',
    author: 'Siyaha editorial team',
    publishedAt: DRAFT,
    updatedAt: DRAFT,
    t: {
      en: {
        slug: 'how-were-the-pyramids-built',
        title: 'How were the pyramids built?',
        description:
          'What Egyptologists know about how the pyramids of Giza were built, with sources, and how to see them with a guide.',
        answer: NOTE_EN,
        sections: [
          {
            heading: 'The three pyramids of Giza',
            paragraphs: ['The written explanation is added before this page goes live. The figures below are sourced.'],
            figures: [
              {
                type: 'bars',
                title: 'Original height of each pyramid',
                unit: 'ft',
                items: [
                  { label: 'Khufu (the Great Pyramid)', value: 481 },
                  { label: 'Khafre', value: 471 },
                  { label: 'Menkaure', value: 218 },
                ],
              },
              {
                type: 'timeline',
                title: 'The kings who built them',
                items: [
                  { label: 'Khufu', period: 'c. 2551–2528 BC' },
                  { label: 'Khafre', period: 'c. 2520–2494 BC' },
                  { label: 'Menkaure', period: 'c. 2490–2472 BC' },
                ],
              },
            ],
          },
        ],
        sources: [
          {
            label: 'National Geographic: Standing Tall, Egypt’s Great Pyramids (heights of Khufu and Khafre)',
            url: 'https://www.nationalgeographic.com/history/history-magazine/article/egypt-great-pyramids-giza-plateau',
          },
          {
            label: 'National Geographic: How were the Pyramids of Giza built? (height of Menkaure)',
            url: 'https://www.nationalgeographic.com/archaeology-and-history/archaeology/giza-pyramids/',
          },
          {
            label: 'Live Science: Pyramids of Giza and the Sphinx (reign dates after the Metropolitan Museum of Art)',
            url: 'https://www.livescience.com/22621-pyramids-giza-sphinx.html',
          },
        ],
        faq: [],
      },
      ar: {
        slug: 'كيف-بنيت-الأهرامات',
        title: 'كيف بُنيت الأهرامات؟',
        description: 'ما يعرفه علماء المصريات عن طريقة بناء أهرامات الجيزة، مع المصادر، وكيف تزورها مع مرشد.',
        answer: NOTE_AR,
        sections: [
          {
            heading: 'أهرامات الجيزة الثلاثة',
            paragraphs: ['يُضاف الشرح المكتوب قبل نشر الصفحة. الأرقام في الأشكال التالية موثقة بمصادرها.'],
            figures: [
              {
                type: 'bars',
                title: 'الارتفاع الأصلي لكل هرم',
                unit: 'قدم',
                items: [
                  { label: 'خوفو (الهرم الأكبر)', value: 481 },
                  { label: 'خفرع', value: 471 },
                  { label: 'منكاورع', value: 218 },
                ],
              },
              {
                type: 'timeline',
                title: 'الملوك الذين بنوها',
                items: [
                  { label: 'خوفو', period: 'نحو 2551–2528 ق.م' },
                  { label: 'خفرع', period: 'نحو 2520–2494 ق.م' },
                  { label: 'منكاورع', period: 'نحو 2490–2472 ق.م' },
                ],
              },
            ],
          },
        ],
        sources: [
          {
            label: 'ناشيونال جيوغرافيك: ارتفاع هرمي خوفو وخفرع',
            url: 'https://www.nationalgeographic.com/history/history-magazine/article/egypt-great-pyramids-giza-plateau',
          },
          {
            label: 'ناشيونال جيوغرافيك: ارتفاع هرم منكاورع',
            url: 'https://www.nationalgeographic.com/archaeology-and-history/archaeology/giza-pyramids/',
          },
          {
            label: 'لايف ساينس: سنوات الحكم نقلًا عن متحف المتروبوليتان',
            url: 'https://www.livescience.com/22621-pyramids-giza-sphinx.html',
          },
        ],
        faq: [],
      },
    },
  },
];
