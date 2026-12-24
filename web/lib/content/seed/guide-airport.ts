import type { Article, SourceLink } from '../types';
import { SECOND_BATCH } from './shared';

const WEGO_TRANSFER: SourceLink = {
  label: 'Wego, 16 July 2026: Cairo Airport to city (terminals, taxis, ride-hailing, buses, no metro yet, times)',
  labelAr: 'ويجو، 16 يوليو 2026: من مطار القاهرة إلى المدينة (المباني، التاكسي، التطبيقات، الحافلات، المترو، والمدد)',
  url: 'https://blog.wego.com/cairo-airport-transfer/',
};
const ROME2RIO: SourceLink = {
  label: 'Rome2Rio: Cairo Airport to the Egyptian pyramids (road distance)',
  labelAr: 'روم تو ريو: من مطار القاهرة إلى الأهرامات (المسافة بالطريق)',
  url: 'https://www.rome2rio.com/s/Cairo-Airport-CAI/Egyptian-pyramids',
};
const WTG_AIRPORT: SourceLink = {
  label: 'World Travel Guide: Cairo International Airport (22 km north-east of the city)',
  labelAr: 'وورلد ترافل جايد: مطار القاهرة الدولي (22 كم شمال شرق المدينة)',
  url: 'https://www.worldtravelguide.net/guides/africa/egypt/cairo/cairo-international-airport',
};
const UK_SAFETY: SourceLink = {
  label: 'GOV.UK, Foreign travel advice for Egypt: safety and security, updated 4 December 2026 (taxis alone at night)',
  labelAr: 'الحكومة البريطانية، نصائح السفر إلى مصر: السلامة والأمن، تحديث 4 ديسمبر 2026 (التاكسي ليلًا)',
  url: 'https://www.gov.uk/foreign-travel-advice/egypt/safety-and-security',
};
const SOURCES = [WEGO_TRANSFER, ROME2RIO, WTG_AIRPORT, UK_SAFETY];

/** From the arrivals hall to Giza or downtown. Fares are not quoted: they are in pounds, and they move. */
export const airportGuide: Article = {
  id: 'cairo-airport-to-city',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['giza-pyramids', 'egyptian-museum'],
  primaryTourId: 'pyramids-gem',
  publishedAt: SECOND_BATCH,
  updatedAt: SECOND_BATCH,
  t: {
    en: {
      slug: 'cairo-airport-to-pyramids-and-downtown',
      title: 'Cairo airport to the pyramids or downtown: the ways',
      description:
        'How to get from Cairo airport to Giza or downtown: distance, taxi, ride-hailing, bus and metro compared, what to do if you land at night, and how pickup works.',
      answer:
        'Cairo International Airport is about 22 km north-east of the centre and about 36 km by road from the pyramids. There is no metro at the airport yet. Most visitors take a pre-booked car, a ride-hailing app or an official taxi: 25 to 45 minutes to downtown when traffic is kind, and longer to Giza, on the far side of the city.',
      sections: [
        {
          heading: 'What are your options from Cairo airport?',
          paragraphs: [
            'Four, and they trade money for effort. A car booked before you fly is the simplest: someone waits with your name. Ride-hailing apps work at all three terminals but need data on your phone. Official taxis queue outside arrivals day and night; agree that the meter is on, or agree the price, before the door closes.',
            'The public bus costs least and takes longest. It leaves from the airport bus station, which a free shuttle connects to the terminals.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Four ways into the city',
              columns: ['Way', 'To downtown', 'Good for'],
              rows: [
                ['Booked car', '25 to 45 minutes', 'Families, late arrivals, first visits'],
                ['Uber or Careem', '25 to 45 minutes', 'Travellers with a local SIM or roaming'],
                ['Official taxi', '25 to 45 minutes', 'When the phone has no signal'],
                ['Public bus', '50 to 75 minutes or more', 'Light bags and plenty of time'],
              ],
            },
          ],
        },
        {
          heading: 'How far is Cairo airport from the pyramids?',
          paragraphs: [
            'About 36 km by road, straight across the city from one side to the other. The road matters more than the distance: an early morning crossing is easy, and the same drive in the late afternoon can take far longer. If your first day is the pyramids, sleep in Giza and spend the crossing once.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'Giza is much further from the airport than the centre',
              unit: 'km',
              items: [
                { label: 'Airport to the centre', value: 22 },
                { label: 'Airport to the pyramids, by road', value: 36 },
              ],
            },
          ],
        },
        {
          heading: 'Is there a metro at Cairo airport?',
          paragraphs: [
            'Not yet, although some maps show one. Line 3 ends at Adly Mansour station, short of the airport, and a bus links the two. With luggage it is rarely worth it.',
          ],
        },
        {
          heading: 'What if you land at night?',
          paragraphs: [
            'Many flights do. Buses thin out after midnight, so book a car or use the official taxi rank. If you are a woman travelling alone, the British government’s advice is to take care in taxis at night and to share the driver’s details and your live location with a friend.',
            'On our tours the driver waits in arrivals with your name and has your flight number, so a delay changes nothing for you.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'From the plane to the car',
              items: [
                { title: 'Visa', text: 'Buy it before passport control, if you do not have an e-visa.' },
                { title: 'Passport and bags', text: 'Keep the hotel’s address at hand: you will be asked.' },
                { title: 'Cash and SIM', text: 'Banks and phone shops are in the arrivals hall.' },
                { title: 'The car', text: 'Your driver with your name, the app’s pickup point, or the official rank.' },
              ],
            },
          ],
        },
        {
          heading: 'Can you go straight from the airport to the pyramids?',
          paragraphs: [
            'Yes, if you land in the morning. Bags stay in the car with the driver while you visit, and you check in at the hotel in the afternoon. Between two flights it depends on your hours: see [[article:cairo-layover|what to do on a Cairo layover]]. For the visa itself, see [[article:egypt-tourist-visa|the Egypt tourist visa]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'How do I get from Cairo airport to the pyramids?',
          answer:
            'By car: pre-booked, by app or by official taxi. It is about 36 km by road across the city. There is no direct bus or metro.',
        },
        {
          question: 'How long does it take from Cairo airport to downtown?',
          answer: '25 to 45 minutes by car in ordinary traffic, and 50 to 75 minutes or more by bus.',
        },
        {
          question: 'Does Uber work at Cairo airport?',
          answer: 'Yes, Uber and Careem both do. You need data on your phone to call one and to find the pickup point.',
        },
        {
          question: 'Is there a metro from Cairo airport?',
          answer: 'No. Line 3 stops at Adly Mansour station, and a bus runs between it and the airport.',
        },
      ],
    },
    ar: {
      slug: 'من-مطار-القاهرة-إلى-الأهرامات-ووسط-البلد',
      title: 'من مطار القاهرة إلى الجيزة أو وسط البلد: كل الطرق',
      description:
        'كيف تصل من مطار القاهرة إلى الجيزة أو وسط البلد: المسافة، ومقارنة السيارة الخاصة والتطبيقات والتاكسي والحافلة، وماذا تفعل إن وصلت ليلًا ومعك عائلتك.',
      answer:
        'يقع مطار القاهرة الدولي على بعد نحو 22 كم شمال شرق وسط المدينة، ونحو 36 كم بالطريق من الأهرامات. لا يصل المترو إلى المطار حتى الآن. وأغلب الزوار يختارون سيارة محجوزة مسبقًا أو تطبيقًا أو تاكسي المطار: من 25 إلى 45 دقيقة إلى وسط البلد في الزحام المعتاد، وأطول من ذلك إلى الجيزة.',
      sections: [
        {
          heading: 'ما الطرق المتاحة من مطار القاهرة؟',
          paragraphs: [
            'أربع. السيارة المحجوزة قبل السفر أسهلها: سائق ينتظرك باسمك. وتطبيقات أوبر وكريم تعمل في المباني الثلاثة وتحتاج إنترنت على هاتفك. وتاكسي المطار يقف خارج صالات الوصول ليلًا ونهارًا، فاتفق على العداد أو السعر قبل أن تتحرك.',
            'والحافلة العامة أرخصها وأبطؤها، وتنطلق من محطة حافلات المطار التي يصلها بالمباني باص مجاني.',
          ],
          figures: [
            {
              type: 'table',
              title: 'أربع طرق إلى المدينة',
              columns: ['الطريقة', 'إلى وسط البلد', 'تناسب'],
              rows: [
                ['سيارة محجوزة', 'من 25 إلى 45 دقيقة', 'العائلات والوصول المتأخر'],
                ['أوبر أو كريم', 'من 25 إلى 45 دقيقة', 'من معه شريحة أو تجوال'],
                ['تاكسي المطار', 'من 25 إلى 45 دقيقة', 'من ليس معه إنترنت'],
                ['الحافلة العامة', 'من 50 إلى 75 دقيقة أو أكثر', 'حقيبة خفيفة ووقت طويل'],
              ],
            },
          ],
        },
        {
          heading: 'كم يبعد مطار القاهرة عن الأهرامات؟',
          paragraphs: [
            'نحو 36 كم بالطريق، من طرف المدينة إلى طرفها الآخر. والوقت أهم من المسافة: العبور في الصباح الباكر سهل، والطريق نفسه قرب المغرب قد يأخذ أكثر من ذلك بكثير. فإن كان يومك الأول للأهرامات فاسكن في الجيزة واعبر المدينة مرة واحدة.',
          ],
          figures: [
            {
              type: 'bars',
              title: 'الجيزة أبعد كثيرًا عن المطار من وسط البلد',
              unit: 'كم',
              items: [
                { label: 'من المطار إلى وسط المدينة', value: 22 },
                { label: 'من المطار إلى الأهرامات بالطريق', value: 36 },
              ],
            },
          ],
        },
        {
          heading: 'هل يوجد مترو في مطار القاهرة؟',
          paragraphs: [
            'ليس بعد، وإن ظهر في بعض الخرائط. ينتهي الخط الثالث عند محطة عدلي منصور قبل المطار، وبينهما حافلة. ومع الحقائب والأطفال لا يستحق العناء.',
          ],
        },
        {
          heading: 'ماذا لو وصلت ليلًا؟',
          paragraphs: [
            'رحلات كثيرة تصل بعد منتصف الليل، والحافلات تقل حينها. احجز سيارة أو استخدم موقف التاكسي الرسمي، ومع العائلة اطلب سيارة تتسع للحقائب ومقعد الطفل قبل السفر.',
            'وفي جولاتنا ينتظرك السائق في صالة الوصول باسمك ومعه رقم رحلتك، فإن تأخرت الطائرة لم يتغير عليك شيء.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'من الطائرة إلى السيارة',
              items: [
                { title: 'التأشيرة', text: 'تُشترى قبل الجوازات لمن يحتاجها وليست معه إلكترونية.' },
                { title: 'الجوازات والحقائب', text: 'اجعل عنوان الفندق قريبًا فسيُطلب منك.' },
                { title: 'النقد والشريحة', text: 'البنوك ومحلات الاتصالات في صالة الوصول.' },
                { title: 'السيارة', text: 'سائقك باسمك، أو نقطة التطبيق، أو الموقف الرسمي.' },
              ],
            },
          ],
        },
        {
          heading: 'هل يمكن الذهاب من المطار إلى الأهرامات مباشرة؟',
          paragraphs: [
            'نعم إن وصلت صباحًا. تبقى الحقائب في السيارة مع السائق وأنت تزور، ثم تستلم غرفتك بعد الظهر. وإن كنت بين رحلتين فالأمر بحسب ساعاتك: [[article:cairo-layover|ترانزيت القاهرة: ماذا تفعل بين رحلتين]]. وللتأشيرة اقرأ [[article:egypt-tourist-visa|تأشيرة مصر السياحية]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'كيف أصل من مطار القاهرة إلى الأهرامات؟',
          answer:
            'بالسيارة: محجوزة أو بالتطبيق أو بتاكسي المطار. المسافة نحو 36 كم بالطريق، ولا توجد حافلة مباشرة ولا مترو.',
        },
        {
          question: 'كم يستغرق الطريق من مطار القاهرة إلى وسط البلد؟',
          answer: 'من 25 إلى 45 دقيقة بالسيارة في الزحام المعتاد، ومن 50 إلى 75 دقيقة أو أكثر بالحافلة.',
        },
        {
          question: 'هل يعمل أوبر وكريم في مطار القاهرة؟',
          answer: 'نعم، كلاهما. وتحتاج إلى إنترنت على هاتفك لطلب السيارة ومعرفة نقطة اللقاء.',
        },
        {
          question: 'هل يصل المترو إلى مطار القاهرة؟',
          answer: 'لا. ينتهي الخط الثالث عند محطة عدلي منصور، وتربطها بالمطار حافلة.',
        },
      ],
    },
  },
};
