import type { Article, SourceLink } from '../types';

/** The museum's own ticketing site. Everything on this page was read there on the date in `CHECKED`. */
const GEM_TICKETS: SourceLink = {
  label: 'Grand Egyptian Museum: official ticketing website (opening hours, ticket types, visit rules)',
  labelAr: 'المتحف المصري الكبير: الموقع الرسمي للتذاكر (مواعيد العمل، أنواع التذاكر، قواعد الزيارة)',
  url: 'https://tickets.gem.eg/',
};

/** The day the hours and rules were last read on the official site. Re-check before changing it. */
const CHECKED = '2026-12-23T00:00:00.000Z';

/**
 * Tickets and hours for the Grand Egyptian Museum. Hours and rules are the museum's own, with the date they were
 * read. It states no ticket price: the museum prices by nationality and age and changes them, so the page sends
 * the reader to the official list instead of copying a number that will go stale.
 */
export const gemTickets: Article = {
  id: 'gem-tickets-hours',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['gem', 'giza-pyramids'],
  primaryTourId: 'pyramids-gem',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  t: {
    en: {
      slug: 'grand-egyptian-museum-tickets-opening-hours',
      title: 'Grand Egyptian Museum tickets and opening hours',
      description:
        'Grand Egyptian Museum opening hours for every day of the week, the late evenings, last entry, what a ticket covers and how to book on the official site.',
      answer:
        'The galleries of the Grand Egyptian Museum open at 9:00 AM every day. They close at 6:00 PM, and at 9:00 PM on Wednesdays and Saturdays. Last entry is one hour before the galleries close. Tickets are booked for an entry time on the museum’s official ticketing website, checked on 23 December 2026.',
      sections: [
        {
          heading: 'What are the Grand Egyptian Museum opening hours?',
          paragraphs: [
            'The galleries open at 9:00 AM seven days a week. On Sunday, Monday, Tuesday, Thursday and Friday they close at 6:00 PM. On Wednesday and Saturday they stay open until 9:00 PM.',
            'The museum complex around the galleries opens half an hour earlier, at 8:30 AM. It closes at 7:00 PM, and at 10:00 PM on the two late days.',
          ],
          figures: [
            {
              type: 'week',
              title: 'Gallery hours through the week',
              caption:
                'Wednesday and Saturday are the late days. The complex opens at 8:30 AM and closes an hour after the galleries.',
              items: [
                { day: 'Sunday', hours: '9:00 – 18:00' },
                { day: 'Monday', hours: '9:00 – 18:00' },
                { day: 'Tuesday', hours: '9:00 – 18:00' },
                { day: 'Wednesday', hours: '9:00 – 21:00', late: true, note: 'Late evening' },
                { day: 'Thursday', hours: '9:00 – 18:00' },
                { day: 'Friday', hours: '9:00 – 18:00' },
                { day: 'Saturday', hours: '9:00 – 21:00', late: true, note: 'Late evening' },
              ],
            },
            {
              type: 'table',
              title: 'Complex and galleries, side by side',
              columns: ['Days', 'Complex', 'Galleries', 'Last entry'],
              rows: [
                ['Sun, Mon, Tue, Thu, Fri', '8:30 AM – 7:00 PM', '9:00 AM – 6:00 PM', '5:00 PM'],
                ['Wed, Sat', '8:30 AM – 10:00 PM', '9:00 AM – 9:00 PM', '8:00 PM'],
              ],
            },
          ],
        },
        {
          heading: 'When is last entry?',
          paragraphs: [
            'One hour before the galleries close: 5:00 PM on most days, and 8:00 PM on Wednesday and Saturday. That is the latest you can go in, not a sensible time to arrive. The museum is large, and an hour shows you very little of it.',
          ],
        },
        {
          heading: 'How do you buy Grand Egyptian Museum tickets?',
          paragraphs: [
            'On the museum’s official ticketing website. The museum states that it is the only official website for buying its tickets and that it is not responsible for tickets bought on other platforms.',
            'You choose a date, then an entry time, then the number of tickets in each category. The entry time is the window in which you may walk in. It does not limit how long you stay.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Booking in four steps',
              items: [
                { title: 'Pick the date', text: 'A day can show as sold out when it reaches capacity.' },
                { title: 'Pick the entry time', text: 'It is when you go in, not how long you stay.' },
                { title: 'Pick the ticket', text: 'Admission, or a guided tour that includes admission.' },
                {
                  title: 'Bring your ID',
                  text: 'It proves a free or reduced ticket, and it is the deposit for an audio guide.',
                },
              ],
            },
          ],
        },
        {
          heading: 'How much is a ticket?',
          paragraphs: [
            'The museum sets the price by nationality and by age, and it shows the amount for your category when you choose a date on the official website. We do not copy the figure here, because it changes and a wrong price is worse than none. The official list is the first link in the sources below.',
            'Children under six and visitors with disabilities enter free with ID. A guided tour, if they join one, is still paid for.',
          ],
        },
        {
          heading: 'What does the ticket cover?',
          paragraphs: [
            'One admission ticket covers the Tutankhamun Galleries, the Main Galleries, the Grand Hall, the Grand Stairs, Khufu’s Boats Museum, the commercial area and the gardens outside.',
            'The museum also sells a guided tour ticket. It is a group tour, not a private one, it is given in Arabic or English, and it includes admission.',
          ],
          figures: [
            {
              type: 'table',
              title: 'The two tickets',
              columns: ['Ticket', 'What it is', 'Admission included'],
              rows: [
                ['Admission', 'Entry to the galleries, the halls and Khufu’s Boats Museum', 'Yes'],
                ['Guided tour', 'A group tour in Arabic or English, run by the museum', 'Yes'],
              ],
            },
          ],
        },
        {
          heading: 'What rules catch visitors out?',
          paragraphs: [
            'Three of them. A ticket is not refunded or exchanged once bought. It is for one entry, so you cannot leave and come back in. And it cannot be passed to someone else.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'Worth knowing before you pay',
              items: [
                { value: '1', label: 'entry per ticket: no coming back in' },
                { value: '0', label: 'refunds or exchanges after buying' },
                { value: '1 hr', label: 'before closing is the last entry' },
              ],
            },
          ],
        },
        {
          heading: 'Should you see the museum and the pyramids on the same day?',
          paragraphs: [
            'Yes, and in that order: the pyramids and the Sphinx in the morning, the museum in the afternoon. They are next to each other, and the museum is the indoor half of the day. The order is laid out in [[article:giza-plateau-visit-order|Giza in one day]] and in [[itinerary:cairo-1-day|one day in Cairo]].',
            'A Wednesday or a Saturday gives you three more hours in the galleries, which takes the pressure off the afternoon. What is inside is in [[attraction:gem|the Grand Egyptian Museum]] and [[article:tutankhamun-tomb-and-treasure|Tutankhamun’s tomb and treasures]].',
          ],
        },
      ],
      sources: [GEM_TICKETS],
      faq: [
        {
          question: 'Is the Grand Egyptian Museum open every day?',
          answer:
            'Yes. The official ticketing website lists opening hours for all seven days of the week, with the galleries open from 9:00 AM.',
        },
        {
          question: 'Which days does the Grand Egyptian Museum stay open late?',
          answer: 'Wednesday and Saturday. The galleries close at 9:00 PM and the complex at 10:00 PM.',
        },
        {
          question: 'Is Khufu’s Boats Museum a separate ticket?',
          answer: 'No. The museum lists Khufu’s Boats Museum among the places an admission ticket covers.',
        },
        {
          question: 'Can I get a refund on a Grand Egyptian Museum ticket?',
          answer:
            'No. The museum states that tickets are non-refundable after purchase and that unused tickets are not refunded or exchanged.',
        },
        {
          question: 'Does the entry time limit how long I can stay?',
          answer:
            'No. The museum says the entry time is the period in which you can enter and does not limit how long you stay.',
        },
      ],
    },
    ar: {
      slug: 'تذاكر-المتحف-المصري-الكبير-ومواعيد-الزيارة',
      title: 'تذاكر المتحف المصري الكبير ومواعيد الزيارة',
      description:
        'مواعيد المتحف المصري الكبير لكل أيام الأسبوع، وأيام السهر، وآخر موعد للدخول، وما تشمله التذكرة، وطريقة الحجز من الموقع الرسمي.',
      answer:
        'تفتح قاعات المتحف المصري الكبير الساعة 9 صباحًا كل يوم، وتغلق الساعة 6 مساءً، وتمتد إلى 9 مساءً يومي الأربعاء والسبت. آخر دخول قبل إغلاق القاعات بساعة. تُحجز التذاكر بموعد دخول من الموقع الرسمي لتذاكر المتحف، وآخر مراجعة لهذه المعلومات 23 ديسمبر 2026.',
      sections: [
        {
          heading: 'ما مواعيد المتحف المصري الكبير؟',
          paragraphs: [
            'تفتح القاعات الساعة 9 صباحًا طوال أيام الأسبوع. في أيام الأحد والاثنين والثلاثاء والخميس والجمعة تغلق الساعة 6 مساءً، وفي الأربعاء والسبت تبقى مفتوحة حتى 9 مساءً.',
            'أما مجمّع المتحف المحيط بالقاعات فيفتح قبلها بنصف ساعة، الساعة 8:30 صباحًا، ويغلق الساعة 7 مساءً، و10 مساءً في يومي السهر.',
          ],
          figures: [
            {
              type: 'week',
              title: 'مواعيد القاعات على مدار الأسبوع',
              caption: 'الأربعاء والسبت يوما السهر. المجمّع يفتح 8:30 صباحًا ويغلق بعد القاعات بساعة.',
              items: [
                { day: 'الأحد', hours: '9:00 – 18:00' },
                { day: 'الاثنين', hours: '9:00 – 18:00' },
                { day: 'الثلاثاء', hours: '9:00 – 18:00' },
                { day: 'الأربعاء', hours: '9:00 – 21:00', late: true, note: 'سهرة' },
                { day: 'الخميس', hours: '9:00 – 18:00' },
                { day: 'الجمعة', hours: '9:00 – 18:00' },
                { day: 'السبت', hours: '9:00 – 21:00', late: true, note: 'سهرة' },
              ],
            },
            {
              type: 'table',
              title: 'المجمّع والقاعات جنبًا إلى جنب',
              columns: ['الأيام', 'المجمّع', 'القاعات', 'آخر دخول'],
              rows: [
                ['الأحد، الاثنين، الثلاثاء، الخميس، الجمعة', '8:30 ص – 7:00 م', '9:00 ص – 6:00 م', '5:00 م'],
                ['الأربعاء، السبت', '8:30 ص – 10:00 م', '9:00 ص – 9:00 م', '8:00 م'],
              ],
            },
          ],
        },
        {
          heading: 'متى آخر موعد للدخول؟',
          paragraphs: [
            'قبل إغلاق القاعات بساعة: 5 مساءً في أغلب الأيام، و8 مساءً يومي الأربعاء والسبت. هذا آخر وقت يُسمح فيه بالدخول، لا الوقت المناسب للوصول؛ فالمتحف كبير، وساعة واحدة لا تكفي إلا لجزء صغير منه.',
          ],
        },
        {
          heading: 'كيف تحجز تذاكر المتحف المصري الكبير؟',
          paragraphs: [
            'من الموقع الرسمي لتذاكر المتحف. يذكر المتحف أنه الموقع الرسمي الوحيد لشراء تذاكره، وأنه غير مسؤول عن التذاكر المشتراة من منصات أخرى.',
            'تختار اليوم، ثم موعد الدخول، ثم عدد التذاكر من كل فئة. موعد الدخول هو الفترة التي يُسمح لك فيها بالدخول، ولا يحدد مدة بقائك داخل المتحف.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'الحجز في أربع خطوات',
              items: [
                { title: 'اختر اليوم', text: 'قد يظهر اليوم «مكتمل» إذا بلغ الطاقة القصوى.' },
                { title: 'اختر موعد الدخول', text: 'هو وقت دخولك، لا مدة زيارتك.' },
                { title: 'اختر التذكرة', text: 'دخول فقط، أو جولة إرشادية تشمل الدخول.' },
                { title: 'أحضر إثبات الشخصية', text: 'لإثبات التذكرة المجانية أو المخفّضة، وهو تأمين الدليل الصوتي.' },
              ],
            },
          ],
        },
        {
          heading: 'كم سعر التذكرة؟',
          paragraphs: [
            'يحدد المتحف السعر حسب الجنسية والعمر، ويعرض المبلغ الخاص بفئتك عند اختيار اليوم في الموقع الرسمي. لا ننقل الرقم هنا لأنه يتغير، والسعر الخطأ أسوأ من عدم ذكره. القائمة الرسمية هي أول رابط في المصادر أسفل الصفحة.',
            'الأطفال دون ست سنوات وذوو الهمم يدخلون مجانًا بإثبات الشخصية، وتبقى رسوم الجولة الإرشادية مستحقة إن انضموا إليها.',
          ],
        },
        {
          heading: 'ماذا تشمل التذكرة؟',
          paragraphs: [
            'تذكرة الدخول الواحدة تشمل قاعات توت عنخ آمون، والقاعات الرئيسية، والبهو العظيم، والدرج العظيم، ومتحف مراكب خوفو، والمنطقة التجارية، والحدائق الخارجية.',
            'ويبيع المتحف كذلك تذكرة جولة إرشادية: جولة جماعية لا خاصة، بالعربية أو الإنجليزية، وتشمل الدخول.',
          ],
          figures: [
            {
              type: 'table',
              title: 'نوعا التذاكر',
              columns: ['التذكرة', 'ما هي', 'هل تشمل الدخول'],
              rows: [
                ['دخول', 'دخول القاعات والأبهاء ومتحف مراكب خوفو', 'نعم'],
                ['جولة إرشادية', 'جولة جماعية بالعربية أو الإنجليزية ينظمها المتحف', 'نعم'],
              ],
            },
          ],
        },
        {
          heading: 'ما القواعد التي يُفاجأ بها الزوار؟',
          paragraphs: [
            'ثلاث قواعد: التذكرة لا تُسترد ولا تُستبدل بعد الشراء، وهي لدخول واحد فلا يمكنك الخروج ثم العودة، ولا يجوز التنازل عنها لشخص آخر.',
          ],
          figures: [
            {
              type: 'stats',
              title: 'اعرفها قبل الدفع',
              items: [
                { value: '1', label: 'دخول واحد لكل تذكرة: لا عودة بعد الخروج' },
                { value: '0', label: 'استرداد أو استبدال بعد الشراء' },
                { value: 'ساعة', label: 'قبل الإغلاق هي آخر موعد للدخول' },
              ],
            },
          ],
        },
        {
          heading: 'هل تزور المتحف والأهرامات في يوم واحد؟',
          paragraphs: [
            'نعم، وبهذا الترتيب: الأهرامات وأبو الهول صباحًا، ثم المتحف بعد الظهر. المكانان متجاوران، والمتحف هو النصف المغلق من اليوم. الترتيب مشروح في [[article:giza-plateau-visit-order|الجيزة في يوم واحد]] وفي [[itinerary:cairo-1-day|يوم واحد في القاهرة]].',
            'يوم الأربعاء أو السبت يمنحك ثلاث ساعات إضافية في القاعات، فيخفّ ضغط الوقت بعد الظهر. وما بداخل المتحف تجده في [[attraction:gem|المتحف المصري الكبير]] و[[article:tutankhamun-tomb-and-treasure|مقبرة توت عنخ آمون وكنوزها]].',
          ],
        },
      ],
      sources: [GEM_TICKETS],
      faq: [
        {
          question: 'هل المتحف المصري الكبير مفتوح كل يوم؟',
          answer: 'نعم. يعرض الموقع الرسمي للتذاكر مواعيد عمل لأيام الأسبوع السبعة، والقاعات تفتح من 9 صباحًا.',
        },
        {
          question: 'ما الأيام التي يسهر فيها المتحف المصري الكبير؟',
          answer: 'الأربعاء والسبت. تغلق القاعات 9 مساءً والمجمّع 10 مساءً.',
        },
        {
          question: 'هل لمتحف مراكب خوفو تذكرة منفصلة؟',
          answer: 'لا. يذكر المتحف متحف مراكب خوفو ضمن الأماكن التي تشملها تذكرة الدخول.',
        },
        {
          question: 'هل يمكن استرداد ثمن تذكرة المتحف المصري الكبير؟',
          answer: 'لا. يذكر المتحف أن التذاكر لا تُسترد بعد الشراء، وأن التذاكر غير المستخدمة لا تُسترد ولا تُستبدل.',
        },
        {
          question: 'هل يحدد موعد الدخول مدة بقائي؟',
          answer: 'لا. يذكر المتحف أن موعد الدخول هو الفترة التي يُسمح فيها بالدخول، وأنه لا يحدد مدة بقائك.',
        },
      ],
    },
  },
};
