import type { Article, SourceLink } from '../types';
import { SECOND_BATCH } from './shared';

const WEGO_TRANSIT: SourceLink = {
  label: 'Wego: Egypt transit visa 2026 (airside, 8 to 96 hours on Egyptian airlines, other airlines)',
  labelAr: 'ويجو: تأشيرة العبور إلى مصر 2026 (داخل المطار، ومن 8 إلى 96 ساعة على الطيران المصري، والشركات الأخرى)',
  url: 'https://blog.wego.com/egypt-transit-visa/',
};
const CAIROSCENE_TRANSIT: SourceLink = {
  label: 'CairoScene: EgyptAir’s free 96-hour transit visa at Cairo airport (the Transit office, the form)',
  labelAr: 'كايرو سين: تأشيرة العبور المجانية 96 ساعة من مصر للطيران في مطار القاهرة (مكتب الترانزيت والاستمارة)',
  url: 'https://cairoscene.com/Buzz/EgyptAir-Launches-No-Fee-96-Hour-Transit-Visa-at-Cairo-Int-Airport',
};
const UK_ENTRY: SourceLink = {
  label: 'GOV.UK, Foreign travel advice for Egypt: entry requirements, updated 4 December 2026 (visa on arrival)',
  labelAr: 'الحكومة البريطانية، نصائح السفر إلى مصر: شروط الدخول، تحديث 4 ديسمبر 2026 (التأشيرة عند الوصول)',
  url: 'https://www.gov.uk/foreign-travel-advice/egypt/entry-requirements',
};
const LAYOVER_TIMES: SourceLink = {
  label: 'GoWithGuide: Cairo layover tours (stay in under 6 hours, one stop at 8, back 3 hours before the flight)',
  labelAr:
    'جو ويذ جايد: جولات ترانزيت القاهرة (أقل من 6 ساعات ابق في المطار، ومحطة واحدة عند 8، والعودة قبل الرحلة بثلاث ساعات)',
  url: 'https://gowithguide.com/blog/cairo-layover-tours-how-to-leave-the-airport-without-missing-your-flight-6087',
};
const ROME2RIO: SourceLink = {
  label: 'Rome2Rio: Cairo Airport to the Egyptian pyramids (road distance)',
  labelAr: 'روم تو ريو: من مطار القاهرة إلى الأهرامات (المسافة بالطريق)',
  url: 'https://www.rome2rio.com/s/Cairo-Airport-CAI/Egyptian-pyramids',
};
const SOURCES = [WEGO_TRANSIT, CAIROSCENE_TRANSIT, UK_ENTRY, LAYOVER_TIMES, ROME2RIO];

/** What fits between two flights in Cairo. Transit rules were read on 24 December 2026; airlines change them. */
export const layoverGuide: Article = {
  id: 'cairo-layover',
  kind: 'guide',
  topicIds: ['planning-guide'],
  attractionIds: ['giza-pyramids', 'khan-el-khalili'],
  primaryTourId: 'pyramids-gem',
  publishedAt: SECOND_BATCH,
  updatedAt: SECOND_BATCH,
  t: {
    en: {
      slug: 'cairo-layover',
      title: 'Cairo layover: can you see the pyramids in time?',
      description:
        'What to do on a Cairo layover, hour by hour: when to stay in the airport, when the pyramids fit between two flights, and which visa lets you out.',
      answer:
        'With less than six hours between flights, stay in the airport. With eight, the pyramids fit if you go straight there and back. With ten or twelve, you can add the Grand Egyptian Museum or the old city. You need permission to leave the airport: a visa on arrival, an e-visa, or the free transit visa on Egyptian airlines.',
      sections: [
        {
          heading: 'How many hours do you need?',
          paragraphs: [
            'Count from landing to take-off, then take away what is not yours: passport control and the visa on the way in, the road both ways, and three hours at the airport before an international flight. The pyramids are about 36 km from the airport by road, on the other side of the city.',
          ],
          figures: [
            {
              type: 'table',
              title: 'What fits between two flights',
              columns: ['Time between flights', 'What to do'],
              rows: [
                ['Under 6 hours', 'Stay in the airport'],
                ['About 8 hours', 'One stop: the pyramids and the Sphinx'],
                ['10 to 12 hours', 'The pyramids, without hurrying, and perhaps one more stop'],
                ['Over 12 hours', 'The pyramids and the Grand Egyptian Museum, or the old city'],
              ],
            },
          ],
        },
        {
          heading: 'Do you need a visa to leave the airport?',
          paragraphs: [
            'To stay inside the transit area, no. To go out, yes, in one of three ways. Many nationalities can buy a visa on arrival. You can get an e-visa before you travel. Or, if you fly on EgyptAir, Air Cairo or Nile Air and have 8 to 96 hours between flights, you may get a free transit visa from the airline’s transit office at the airport.',
            'The free visa depends on your nationality and your ticket, and airlines change such offers. Ask yours before you fly. The other two are explained in [[article:egypt-tourist-visa|the Egypt tourist visa]].',
          ],
        },
        {
          heading: 'What does a layover at the pyramids look like?',
          paragraphs: [
            'A driver meets you in arrivals, a guide is waiting at Giza, and your bags stay in the car. You see the three pyramids from the panorama, walk down to [[attraction:sphinx|the Sphinx]], and turn back. No shops and no detours, unless you ask.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'Eight hours, in order',
              items: [
                { title: 'Land', text: 'Visa, passport control, and out to the driver.' },
                { title: 'Cross the city', text: 'Water and something to eat in the car.' },
                { title: 'Giza', text: 'The panorama, the Great Pyramid, the Sphinx.' },
                { title: 'Back', text: 'At the airport three hours before you fly.' },
              ],
            },
          ],
        },
        {
          heading: 'What if you land at night?',
          paragraphs: [
            'The pyramids are closed, but the old city is not. [[attraction:khan-el-khalili|Khan el-Khalili]] is closer to the airport than Giza and stays awake late. A night of eight hours is better spent there, or asleep: for a morning flight, choose sleep.',
          ],
        },
        {
          heading: 'What can go wrong?',
          paragraphs: [
            'Traffic, mostly. The late afternoon is the slowest, so a layover that starts at dawn is worth more than one that starts at three. If your two flights are on separate tickets, a missed connection is yours to pay for, so leave more room. We will tell you honestly when the hours do not add up.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'Can I visit the pyramids on an 8-hour layover in Cairo?',
          answer:
            'Yes, as the only stop, if you have a visa to leave the airport and land in daylight. Plan to be back three hours before an international flight.',
        },
        {
          question: 'Do I need a visa for a layover in Cairo?',
          answer:
            'Not if you stay in the transit area. To leave the airport you need a visa on arrival, an e-visa, or the free transit visa offered on Egyptian airlines for layovers of 8 to 96 hours.',
        },
        {
          question: 'Is a 5-hour layover in Cairo enough to go out?',
          answer:
            'No. After passport control, the road and the check-in for your next flight there is no time left to see anything.',
        },
        {
          question: 'Where do my bags go during a layover tour?',
          answer: 'Checked bags usually travel on to your next flight. Hand luggage stays in the car with the driver.',
        },
      ],
    },
    ar: {
      slug: 'ترانزيت-القاهرة',
      title: 'ترانزيت القاهرة: هل يكفي الوقت لزيارة الأهرامات؟',
      description:
        'ماذا تفعل في ترانزيت القاهرة بحسب عدد ساعاتك: متى تبقى في المطار، ومتى تكفي الساعات لزيارة الأهرامات بين رحلتين، وما الذي تحتاجه للخروج من المطار.',
      answer:
        'إن كان بين رحلتيك أقل من ست ساعات فابق في المطار. وثماني ساعات تكفي للأهرامات وحدها ذهابًا وعودة مباشرة. ومع عشر أو اثنتي عشرة ساعة يمكن إضافة المتحف المصري الكبير أو القاهرة القديمة. والخروج من المطار يحتاج إلى ما يسمح لك بالدخول بحسب جنسيتك: تأشيرة، أو تأشيرة العبور المجانية على الطيران المصري.',
      sections: [
        {
          heading: 'كم ساعة تحتاج؟',
          paragraphs: [
            'احسب من الهبوط إلى الإقلاع، ثم اطرح ما ليس لك: الجوازات عند الدخول، والطريق ذهابًا وعودة، وثلاث ساعات في المطار قبل الرحلة الدولية. والأهرامات على بعد نحو 36 كم من المطار بالطريق في الجهة الأخرى من المدينة.',
          ],
          figures: [
            {
              type: 'table',
              title: 'ماذا يكفي بين رحلتين؟',
              columns: ['الوقت بين الرحلتين', 'الأنسب'],
              rows: [
                ['أقل من 6 ساعات', 'ابق في المطار'],
                ['نحو 8 ساعات', 'محطة واحدة: الأهرامات وأبو الهول'],
                ['من 10 إلى 12 ساعة', 'الأهرامات بلا استعجال وربما محطة ثانية'],
                ['أكثر من 12 ساعة', 'الأهرامات والمتحف الكبير، أو القاهرة القديمة'],
              ],
            },
          ],
        },
        {
          heading: 'هل تحتاج تأشيرة للخروج من المطار؟',
          paragraphs: [
            'البقاء داخل منطقة العبور لا يحتاج إلى تأشيرة. أما الخروج فبحسب جنسيتك: تأشيرة عند الوصول، أو إلكترونية قبل السفر. ومن يسافر على مصر للطيران أو إير كايرو أو النيل للطيران وبين رحلتيه من 8 إلى 96 ساعة قد يحصل على تأشيرة عبور مجانية من مكتب الترانزيت في المطار.',
            'وهذه التأشيرة المجانية مرتبطة بالجنسية وبالتذكرة، وقد تغيّر الشركات شروطها، فاسأل شركتك قبل السفر. والتفاصيل الأخرى في [[article:egypt-tourist-visa|تأشيرة مصر السياحية]].',
          ],
        },
        {
          heading: 'كيف يبدو الترانزيت عند الأهرامات؟',
          paragraphs: [
            'سائق يستقبلك في صالة الوصول، ومرشد ينتظرك في الجيزة، وحقائب اليد تبقى في السيارة. ترى الأهرامات الثلاثة من نقطة البانوراما، ثم تنزل إلى [[attraction:sphinx|أبو الهول]]، ثم تعود. بلا محلات ولا التفاف إلا إن طلبت.',
          ],
          figures: [
            {
              type: 'steps',
              title: 'ثماني ساعات بالترتيب',
              items: [
                { title: 'الهبوط', text: 'الجوازات ثم إلى السائق.' },
                { title: 'عبور المدينة', text: 'ماء وشيء تأكله في السيارة.' },
                { title: 'الجيزة', text: 'البانوراما والهرم الأكبر وأبو الهول.' },
                { title: 'العودة', text: 'في المطار قبل رحلتك بثلاث ساعات.' },
              ],
            },
          ],
        },
        {
          heading: 'ماذا لو وصلت ليلًا؟',
          paragraphs: [
            'الأهرامات مغلقة لكن المدينة القديمة ساهرة. [[attraction:khan-el-khalili|خان الخليلي]] والحسين أقرب إلى المطار من الجيزة، ويبقيان مستيقظين إلى وقت متأخر. فعشاء هناك أفضل من انتظار الصباح في الصالة، ومن كانت رحلته مبكرة فالنوم أولى.',
          ],
        },
        {
          heading: 'ما الذي قد يفسد الخطة؟',
          paragraphs: [
            'الزحام قبل أي شيء. أبطأ الأوقات قبل المغرب، فترانزيت يبدأ فجرًا أثمن من ترانزيت يبدأ عصرًا. وإن كانت رحلتاك بتذكرتين منفصلتين فأنت من يتحمل فوات الثانية، فاترك وقتًا أوسع. وسنقول لك بصراحة إن كانت الساعات لا تكفي.',
          ],
        },
      ],
      sources: SOURCES,
      faq: [
        {
          question: 'هل تكفي 8 ساعات ترانزيت في القاهرة لزيارة الأهرامات؟',
          answer:
            'نعم إن كانت محطتك الوحيدة ووصلت نهارًا وكان خروجك من المطار مسموحًا. وعد قبل الرحلة الدولية بثلاث ساعات.',
        },
        {
          question: 'هل يحتاج ترانزيت القاهرة إلى تأشيرة؟',
          answer:
            'لا إن بقيت داخل منطقة العبور. وللخروج تحتاج إلى تأشيرة بحسب جنسيتك، أو تأشيرة العبور المجانية على الطيران المصري لمن بين رحلتيه من 8 إلى 96 ساعة.',
        },
        {
          question: 'هل تكفي 5 ساعات للخروج من مطار القاهرة؟',
          answer: 'لا. بعد الجوازات والطريق والعودة إلى المطار لا يبقى وقت لرؤية شيء.',
        },
        {
          question: 'أين أترك حقائبي في الترانزيت؟',
          answer: 'الحقائب المشحونة تنتقل عادة إلى رحلتك التالية، وحقيبة اليد تبقى في السيارة مع السائق.',
        },
      ],
    },
  },
};
