import { inLanguage, numberLocale } from '../language';

const en = {
  name: 'Audio guide',
  title: 'Free audio guide to Cairo and the pyramids',
  intro:
    'Stand in front of the place, press play and put the phone to your ear. Short stops with moving pictures and the full text, free and without an app.',
  listen: 'Listen to this place',
  listenNote: 'Free audio, {minutes}',
  play: 'Play',
  pause: 'Pause',
  back: 'Back 10 seconds',
  forward: 'Forward 10 seconds',
  speed: 'Speed',
  position: 'Where you are in the recording',
  stand: 'Where to stand',
  chapters: 'The full text, chapter by chapter',
  from: 'Play from here',
  save: 'Save for no internet',
  saving: 'Saving…',
  saved: 'Saved on this phone',
  saveFailed: 'It could not be saved. Try again',
  voice: 'The voice is made by a computer. Every fact it tells comes from the sources below.',
  more: 'More stops',
  read: 'Read the whole story',
  failed: 'The recording did not load. Check your connection and press play again.',
  how: 'How it works',
  steps: [
    'Open the stop before you leave the hotel and save it. It then plays without internet.',
    'Stand where the page tells you to and press play. The picture moves with the voice.',
    'Lost a word? Every sentence is written under the player, and any chapter plays from its own button.',
  ],
};

export type AudioCopy = typeof en;

const ar: AudioCopy = {
  name: 'الدليل الصوتي',
  title: 'دليل صوتي مجاني للقاهرة والأهرامات',
  intro: 'قف أمام المكان واضغط تشغيل وضع الهاتف على أذنك. محطات قصيرة برسوم متحركة والنص كاملًا، مجانًا وبلا تطبيق.',
  listen: 'استمع إلى حكاية المكان',
  listenNote: 'تسجيل مجاني، {minutes}',
  play: 'تشغيل',
  pause: 'إيقاف مؤقت',
  back: 'رجوع 10 ثوانٍ',
  forward: 'تقديم 10 ثوانٍ',
  speed: 'السرعة',
  position: 'موضعك في التسجيل',
  stand: 'أين تقف',
  chapters: 'النص كاملًا، فصلًا بعد فصل',
  from: 'شغّل من هنا',
  save: 'احفظه ليعمل بلا إنترنت',
  saving: 'جارٍ الحفظ…',
  saved: 'محفوظ على هذا الهاتف',
  saveFailed: 'تعذّر الحفظ. حاول مرة أخرى',
  voice:
    'الصوت من إنتاج الحاسوب، ويحكي بالعامية المصرية ما هو مكتوب هنا بالفصحى. وكل معلومة فيه مأخوذة من المصادر بالأسفل.',
  more: 'محطات أخرى',
  read: 'اقرأ الحكاية كاملة',
  failed: 'لم يُحمّل التسجيل. تأكد من الاتصال ثم اضغط تشغيل مرة أخرى.',
  how: 'كيف تستخدمه',
  steps: [
    'افتح المحطة قبل أن تغادر الفندق واحفظها، فتعمل بعدها بلا إنترنت.',
    'قف في المكان الذي تحدده الصفحة واضغط تشغيل. تتحرك الرسمة مع الصوت.',
    'فاتتك كلمة؟ كل جملة مكتوبة تحت المشغّل، ولكل فصل زر يشغّله وحده.',
  ],
};

export const audioCopy = (section: string): AudioCopy => inLanguage(section, { en, ar });

/** Whole minutes, never less than one. */
export const minutesOf = (section: string, seconds: number): string =>
  new Intl.NumberFormat(numberLocale(section), { style: 'unit', unit: 'minute', unitDisplay: 'long' }).format(
    Math.max(1, Math.round(seconds / 60)),
  );
