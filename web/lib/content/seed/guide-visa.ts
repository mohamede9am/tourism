import type { Article, SourceLink } from '../types';
import { DRAFT, SECOND_BATCH } from './shared';

const PORTAL: SourceLink = {
  label: 'Egypt e-Visa Portal, the official government portal: FAQ (visa types and fees, what to carry, who may apply)',
  labelAr:
    'بوابة التأشيرة الإلكترونية المصرية الرسمية: الأسئلة الشائعة (أنواع التأشيرات ورسومها، والمستندات، ومن يحق له التقديم)',
  url: 'https://visa2egypt.gov.eg/eVisa/FAQ',
};
const PORTAL_HOME: SourceLink = {
  label: 'Egypt e-Visa Portal: how to apply (apply at least 7 days before departure; payment by card)',
  labelAr: 'بوابة التأشيرة الإلكترونية المصرية: خطوات التقديم (قبل السفر بسبعة أيام على الأقل؛ الدفع بالبطاقة)',
  url: 'https://visa2egypt.gov.eg/',
};
const UK_ENTRY: SourceLink = {
  label:
    'GOV.UK, Foreign travel advice for Egypt: entry requirements, updated 4 December 2026 (visa on arrival, prices, Sharm el-Sheikh, agents)',
  labelAr:
    'الحكومة البريطانية، نصائح السفر إلى مصر: شروط الدخول، تحديث 4 ديسمبر 2026 (التأشيرة عند الوصول، الأسعار، شرم الشيخ، الوسطاء)',
  url: 'https://www.gov.uk/foreign-travel-advice/egypt/entry-requirements',
};
const US_ENTRY: SourceLink = {
  label: 'U.S. Department of State: Egypt, travel requirements (visa on arrival for U.S. citizens)',
  labelAr: 'وزارة الخارجية الأمريكية: مصر، متطلبات السفر (التأشيرة عند الوصول للمواطنين الأمريكيين)',
  url: 'https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Egypt.html',
};
const SOURCES = [PORTAL, PORTAL_HOME, UK_ENTRY, US_ENTRY];

/**
 * Entry rules are the Egyptian government's, and they differ by nationality. This page gives what the official
 * portal and two governments' advice pages said on 23 December 2026, with the prices they state in US dollars.
 */
export const visaGuide: Article = {
  id: 'egypt-tourist-visa',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['giza-pyramids', 'gem'],
  primaryTourId: 'pyramids-gem',
  publishedAt: DRAFT,
  updatedAt: SECOND_BATCH,
  t: {
    en: {
      slug: 'egypt-tourist-visa',
      title: 'Egypt tourist visa: e-visa, visa on arrival and cost',
      description:
        'How to get a tourist visa for Egypt: the official e-visa, the visa on arrival at Cairo airport, what each costs in US dollars and what to carry.',
      answer:
        'Most visitors get an Egyptian tourist visa in one of two ways: online, on the government’s e-Visa Portal, for 30 US dollars for a single entry; or on arrival at the airport. At Cairo International Airport the visa on arrival can be paid by card and costs 36 US dollars. Rules differ by nationality, so check yours before you fly.',
      sections: [
        {
          heading: 'How do you get an Egypt e-visa online?',
          paragraphs: [
            'On the Egypt e-Visa Portal, the government’s own website. You create an account, fill in the application and pay by credit or debit card. The portal asks you to apply at least seven days before you leave.',
            'A single-entry tourist visa costs 30 US dollars there and a multiple-entry one 65 US dollars. The fee is not refunded. Each traveller applies in their own account; parents can apply for their children from theirs.',
            'The portal lists the nationalities that may apply, 78 countries when we read it. The United States, the United Kingdom, Germany, Russia, China and the six Gulf Cooperation Council states are all on the list.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'The e-visa in four steps',
              items: [
                { title: 'Create an account', text: 'On the official e-Visa Portal. One account per traveller.' },
                { title: 'Apply and pay', text: 'By card, at least seven days before you leave.' },
                { title: 'Wait for the email', text: 'The portal writes when the application has been processed.' },
                { title: 'Print it', text: 'The printout is shown at the port of entry.' },
              ],
            },
          ],
        },
        {
          heading: 'Can you get a visa on arrival at Cairo airport?',
          paragraphs: [
            'Many nationalities can. The British government describes two ways for its citizens. At approved airports you buy a visa at a kiosk before immigration for 30 US dollars in cash, valid for up to 30 days.',
            'At Cairo International Airport there is also a digital visa on arrival, since 1 August 2026: you pay 36 US dollars by card at a self-service machine or on the Visa on Arrival portal. That price includes a digital service fee of 6 US dollars. The U.S. Department of State gives the same 36 dollars for its citizens.',
            'You do not need an agent. The British advice notes that agents often charge more than the official 30 US dollars.',
          ],
          figures: [
            {
              type: 'table',
              title: 'Three ways to pay for a single-entry tourist visa',
              columns: ['Where', 'Price', 'How you pay'],
              rows: [
                ['Online, on the e-Visa Portal', 'US$30', 'Card, before you travel'],
                ['Kiosk at an approved airport', 'US$30', 'Cash, before immigration'],
                ['Digital, at Cairo International Airport', 'US$36', 'Card, at a machine or online'],
              ],
            },
          ],
        },
        {
          heading: 'What do you need to carry?',
          paragraphs: [
            'A passport valid for at least six months from the day you arrive. For an e-visa, the portal also lists the printout of the visa, your travel itinerary, and your hotel bookings or details of the places you will visit.',
            'A tourist e-visa is valid for up to three months, according to the British advice.',
          ],
        },
        {
          heading: 'Does the free Sharm el-Sheikh entry stamp cover Cairo?',
          paragraphs: [
            'No. Visitors who fly into Sharm el-Sheikh and stay less than 15 days in the resorts of Sharm el-Sheikh, Dahab, Nuweiba or Taba get a free entry stamp and need no visa. The British advice is clear that leaving those resorts needs a visa, which you can get at the airport or online. If Cairo and the pyramids are part of your trip, get the visa.',
          ],
        },
        {
          heading: 'Do the rules depend on your nationality?',
          paragraphs: [
            'Yes. Everything above is what the portal and the British and American advice pages said when we read them on 23 December 2026, and those two pages are written for their own citizens. Some nationalities must get a visa from an Egyptian consulate before travelling. Check the e-Visa Portal or the nearest Egyptian consulate for your passport.',
            'Once the visa is sorted, the rest is easier: [[article:how-many-days-in-cairo|how many days you need in Cairo]] and [[article:best-time-to-visit-cairo|the best time to come]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'How much is a tourist visa for Egypt?',
          answer:
            'A single-entry tourist e-visa costs 30 US dollars on the official e-Visa Portal, and a multiple-entry one 65 US dollars. The digital visa on arrival at Cairo International Airport costs 36 US dollars.',
        },
        {
          question: 'Can I pay for the visa on arrival by card?',
          answer:
            'At Cairo International Airport, yes: the digital visa on arrival is paid by card. The kiosk visa at approved airports is 30 US dollars in cash.',
        },
        {
          question: 'How long before my trip should I apply for the e-visa?',
          answer: 'The official e-Visa Portal asks you to apply at least seven days before you leave.',
        },
        {
          question: 'Do I need a visa agent at the airport?',
          answer:
            'No. The British government’s advice says you do not need an agent and that agents often charge more than the official price.',
        },
      ],
    },
    ar: {
      slug: 'تأشيرة-مصر-السياحية',
      title: 'تأشيرة مصر السياحية: الإلكترونية وعند الوصول والرسوم',
      description:
        'كيف تحصل على تأشيرة سياحية لمصر: التأشيرة الإلكترونية الرسمية، والتأشيرة عند الوصول في مطار القاهرة، ورسوم كل منهما بالدولار وما تحمله معك.',
      answer:
        'يحصل أغلب الزوار على تأشيرة مصر السياحية بإحدى طريقتين: إلكترونيًا من بوابة التأشيرة الإلكترونية الحكومية بثلاثين دولارًا لدخول واحد، أو عند الوصول إلى المطار. وفي مطار القاهرة الدولي يمكن دفع تأشيرة الوصول بالبطاقة وتكلفتها 36 دولارًا. القواعد تختلف حسب الجنسية، فراجع ما يخص جوازك قبل السفر.',
      sections: [
        {
          heading: 'كيف تحصل على تأشيرة مصر الإلكترونية؟',
          paragraphs: [
            'من بوابة التأشيرة الإلكترونية المصرية، وهي موقع الحكومة نفسه. تنشئ حسابًا، وتملأ الطلب، وتدفع ببطاقة ائتمان أو خصم. وتطلب البوابة أن تقدّم قبل سفرك بسبعة أيام على الأقل.',
            'رسوم التأشيرة السياحية لدخول واحد 30 دولارًا أمريكيًا، ولعدة دخلات 65 دولارًا. والرسوم لا تُسترد. كل مسافر يقدّم من حسابه، ويمكن للوالدين التقديم لأبنائهم من حسابهما.',
            'تعرض البوابة الجنسيات التي يحق لها التقديم، وكانت 78 دولة حين راجعناها. ومنها دول مجلس التعاون الخليجي الست، والولايات المتحدة، والمملكة المتحدة، وألمانيا، وروسيا، والصين.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'التأشيرة الإلكترونية في أربع خطوات',
              items: [
                { title: 'أنشئ حسابًا', text: 'في بوابة التأشيرة الإلكترونية الرسمية. حساب لكل مسافر.' },
                { title: 'قدّم وادفع', text: 'بالبطاقة، قبل السفر بسبعة أيام على الأقل.' },
                { title: 'انتظر البريد', text: 'تراسلك البوابة حين يُنجز الطلب.' },
                { title: 'اطبعها', text: 'النسخة المطبوعة تُقدَّم في منفذ الدخول.' },
              ],
            },
          ],
        },
        {
          heading: 'هل توجد تأشيرة عند الوصول في مطار القاهرة؟',
          paragraphs: [
            'نعم لجنسيات كثيرة. تذكر الحكومة البريطانية لمواطنيها طريقتين. في المطارات المعتمدة تشتري التأشيرة من كشك قبل الجوازات بثلاثين دولارًا نقدًا، وهي صالحة حتى 30 يومًا.',
            'وفي مطار القاهرة الدولي توجد أيضًا تأشيرة رقمية عند الوصول منذ 1 أغسطس 2026: تدفع 36 دولارًا بالبطاقة من ماكينة خدمة ذاتية أو من بوابة التأشيرة عند الوصول. ويشمل هذا السعر 6 دولارات رسوم خدمة رقمية. وتذكر وزارة الخارجية الأمريكية المبلغ نفسه لمواطنيها.',
            'ولا تحتاج إلى وسيط. تنبّه النصائح البريطانية إلى أن الوسطاء كثيرًا ما يطلبون أكثر من السعر الرسمي وهو 30 دولارًا.',
          ],
          figures: [
            {
              type: 'table',
              title: 'ثلاث طرق لدفع رسوم التأشيرة السياحية لدخول واحد',
              columns: ['المكان', 'السعر', 'طريقة الدفع'],
              rows: [
                ['إلكترونيًا من بوابة التأشيرة', '30 دولارًا', 'بالبطاقة قبل السفر'],
                ['كشك في مطار معتمد', '30 دولارًا', 'نقدًا قبل الجوازات'],
                ['رقميًا في مطار القاهرة الدولي', '36 دولارًا', 'بالبطاقة من ماكينة أو إلكترونيًا'],
              ],
            },
          ],
        },
        {
          heading: 'ما الذي تحمله معك؟',
          paragraphs: [
            'جواز سفر صالح ستة أشهر على الأقل من يوم وصولك. وللتأشيرة الإلكترونية تذكر البوابة أيضًا: النسخة المطبوعة من التأشيرة، وبرنامج رحلتك، وحجوزات الفندق أو تفاصيل الأماكن التي ستزورها.',
            'والتأشيرة السياحية الإلكترونية صالحة حتى ثلاثة أشهر، بحسب النصائح البريطانية.',
          ],
        },
        {
          heading: 'هل ختم شرم الشيخ المجاني يكفي لزيارة القاهرة؟',
          paragraphs: [
            'لا. من يصل جوًا إلى شرم الشيخ ويقيم أقل من 15 يومًا في منتجعات شرم الشيخ أو دهب أو نويبع أو طابا يحصل على ختم دخول مجاني ولا يحتاج تأشيرة. لكن النصائح البريطانية واضحة: الخروج من هذه المنتجعات يحتاج تأشيرة، وتحصل عليها من المطار أو إلكترونيًا. فإن كانت القاهرة والأهرامات ضمن رحلتك فاحصل على التأشيرة.',
          ],
        },
        {
          heading: 'هل تختلف القواعد حسب الجنسية؟',
          paragraphs: [
            'نعم. كل ما سبق هو ما ذكرته البوابة وصفحتا النصائح البريطانية والأمريكية حين راجعناها في 23 ديسمبر 2026، وهاتان الصفحتان مكتوبتان لمواطني البلدين. وقواعد مواطني دول الخليج تغيّرت أكثر من مرة في السنوات الماضية، ولم نجد لها نصًا رسميًا حديثًا نعتمد عليه، فراجع بوابة التأشيرة الإلكترونية أو أقرب قنصلية مصرية قبل السفر.',
            'وبعد التأشيرة يصبح الباقي أسهل: [[article:how-many-days-in-cairo|كم يومًا تحتاج في القاهرة]] و[[article:best-time-to-visit-cairo|أفضل وقت للزيارة]].',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'كم رسوم تأشيرة مصر السياحية؟',
          answer:
            'التأشيرة السياحية الإلكترونية لدخول واحد 30 دولارًا في بوابة التأشيرة الرسمية، ولعدة دخلات 65 دولارًا. والتأشيرة الرقمية عند الوصول في مطار القاهرة الدولي 36 دولارًا.',
        },
        {
          question: 'هل يمكن دفع تأشيرة الوصول بالبطاقة؟',
          answer:
            'في مطار القاهرة الدولي نعم: التأشيرة الرقمية عند الوصول تُدفع بالبطاقة. أما تأشيرة الكشك في المطارات المعتمدة فثلاثون دولارًا نقدًا.',
        },
        {
          question: 'قبل السفر بكم يوم أقدّم على التأشيرة الإلكترونية؟',
          answer: 'تطلب بوابة التأشيرة الإلكترونية الرسمية التقديم قبل السفر بسبعة أيام على الأقل.',
        },
        {
          question: 'هل أحتاج إلى وسيط للتأشيرة في المطار؟',
          answer:
            'لا. تذكر نصائح الحكومة البريطانية أنك لا تحتاج إلى وسيط، وأن الوسطاء كثيرًا ما يطلبون أكثر من السعر الرسمي.',
        },
      ],
    },
  },
};
