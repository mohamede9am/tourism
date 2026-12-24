import { assistantDe } from '../german/assistant';
import { inLanguage } from '../language';

/** The assistant's own words, apart from the answers. */
const en = {
  open: 'Ask about your trip',
  title: 'Trip assistant',
  note: 'Answers come from the pages of this site. For anything about your own booking, ask the team.',
  placeholder: 'Ask about tours, places or opening hours',
  send: 'Send',
  close: 'Close',
  thinking: 'Looking through the site…',
  readMore: 'Read more',
  you: 'You',
  assistant: 'Assistant',
  whatsapp: 'Ask a person on WhatsApp',
  whatsappHello: 'Hello, I have a question:',
  found: 'This is what the site says:',
  nothing: 'I could not find that on the site. The team can answer it on WhatsApp.',
  failed: 'Something went wrong. Please try again in a moment.',
  busy: 'Too many questions in a short time. Please wait a minute.',
  suggestions: [
    'What are the Grand Egyptian Museum opening hours?',
    'How many days do I need in Cairo?',
    'Which tour covers the pyramids and the museum?',
    'What is included in the tour price?',
  ],
};

type Copy = typeof en;

const ar: Copy = {
  open: 'اسأل عن رحلتك',
  title: 'مساعد الرحلة',
  note: 'الإجابات من صفحات هذا الموقع. لأي شيء يخص حجزك أنت اسأل الفريق.',
  placeholder: 'اسأل عن الجولات أو الأماكن أو المواعيد',
  send: 'إرسال',
  close: 'إغلاق',
  thinking: 'جارٍ البحث في الموقع…',
  readMore: 'اقرأ المزيد',
  you: 'أنت',
  assistant: 'المساعد',
  whatsapp: 'اسأل أحد الفريق على واتساب',
  whatsappHello: 'مرحبًا، عندي سؤال:',
  found: 'هذا ما يقوله الموقع:',
  nothing: 'لم أجد هذا في الموقع. الفريق يجيبك عنه على واتساب.',
  failed: 'حدث خطأ. حاول مرة أخرى بعد لحظات.',
  busy: 'أسئلة كثيرة في وقت قصير. انتظر دقيقة من فضلك.',
  suggestions: [
    'ما مواعيد المتحف المصري الكبير؟',
    'كم يومًا أحتاج في القاهرة؟',
    'أي جولة تشمل الأهرامات والمتحف؟',
    'ماذا يشمل سعر الجولة؟',
  ],
};

export type AssistantCopy = Copy;

export const assistantCopy = (section: string): AssistantCopy => inLanguage(section, { en, ar, de: assistantDe });
