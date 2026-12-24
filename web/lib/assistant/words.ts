import type { Language } from '../language';
import { normalize } from '../search';
import { GERMAN_SAME, GERMAN_STOP, germanStem } from './words-german';

/** Words too common to say anything about what is being asked, in English, written Arabic and Egyptian Arabic. */
const STOP = new Set(
  (
    'a an the of in on at to for from by with and or but is are was were be been am it its this that these those ' +
    'what which who whom how when where why do does did can could should would will shall may might must i we you ' +
    'they he she my our your their me us them there here about as if not no yes any some please tell need want get ' +
    'go have has had many much so than then too very just also into out up am im id like know ' +
    'best good top nice recommend suggest ' +
    'ما ماذا هل في من على الي عن مع او و هو هي هذا هذه ذلك تلك التي الذي كيف متي اين لماذا كم هناك ان لا نعم انا ' +
    'نحن يوجد توجد هنا عند لدي لي لنا قد كان كانت يكون احتاج تحتاج نحتاج يحتاج اريد نريد ' +
    'وش ايش شنو وين ليش ابغي ابي نبي نبغي حق افضل احسن اجمل تنصح تنصحني تقترح ' +
    'ايه ازاي فين امتي ليه عايز عاوز عايزه ممكن لو يعني عندكم عندكو اللي ده دي بتاع بتاعت مين فيه محتاج'
  ).split(' '),
);

/** Different words for one thing, after stemming. The left side is how people ask; the right is how pages say it. */
const SAME: Readonly<Record<string, string>> = {
  cost: 'pric',
  fee: 'pric',
  fare: 'pric',
  rate: 'pric',
  kid: 'child',
  children: 'child',
  speak: 'languag',
  spoken: 'languag',
  refund: 'cancel',
  cancellation: 'cancel',
  pick: 'pickup',
  transfer: 'pickup',
  payment: 'pay',
  paid: 'pay',
  reserve: 'book',
  reservation: 'book',
  long: 'duration',
  length: 'duration',
  اسعار: 'سعر',
  تكلف: 'سعر',
  ثمن: 'سعر',
  كام: 'سعر',
  بكم: 'سعر',
  اهرام: 'هرم',
  متاحف: 'متحف',
  مواعيد: 'موعد',
  ميعاد: 'موعد',
  تذاكر: 'تذكر',
  ايام: 'يوم',
  مساجد: 'مسجد',
  جامع: 'مسجد',
  جوامع: 'مسجد',
  كنايس: 'كنيس',
  يشمل: 'شمل',
  تشمل: 'شمل',
  مشمول: 'شمل',
  شامل: 'شمل',
  يتضمن: 'شمل',
  تتضمن: 'شمل',
  يتكلم: 'لغ',
  يتحدث: 'لغ',
  تتحدث: 'لغ',
  ادفع: 'دفع',
  يدفع: 'دفع',
  احجز: 'حجز',
  يحجز: 'حجز',
  اطفال: 'طفل',
  اولاد: 'طفل',
  عيال: 'طفل',
  استرجاع: 'استرداد',
};

const AR_PREFIX = /^(وال|بال|كال|فال|لل|ال|و|ب|ل|ف)(?=.{3})/;
const AR_SUFFIX = /(ات|ون|ين|ها|هم|نا|كم|ه|ي|ا)$/;

const arabicStem = (word: string): string => {
  let stem = word.replace(AR_PREFIX, '');
  for (let pass = 0; pass < 2 && stem.length > 3; pass += 1) stem = stem.replace(AR_SUFFIX, '');
  return stem;
};

const englishStem = (word: string): string => {
  if (word.length < 5) return word.length > 3 ? word.replace(/s$/, '') : word;
  return word.replace(/(ing|ed|es|s)$/, '').replace(/(?<=.{3})e$/, '');
};

/**
 * A light stem: enough for "opening" to meet "open" and "الجولات" to meet "جولة". It is the same on both sides of
 * a match, so an odd stem costs nothing as long as two different words do not land on it.
 */
const stem = (word: string): string => {
  const cut = /^[a-z]/.test(word) ? englishStem(word) : arabicStem(word);
  return SAME[cut] ?? SAME[word] ?? cut;
};

const germanTokens = (words: readonly string[]): string[] =>
  words
    .filter((word) => !GERMAN_STOP.has(word))
    .map((word) => {
      const cut = germanStem(word);
      return GERMAN_SAME[cut] ?? GERMAN_SAME[word] ?? cut;
    });

const wordsOf = (text: string): string[] => text.split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 1);

/**
 * The words of a text that carry its meaning, in the form they are matched in. English and Arabic are told apart by
 * their letters; German has to be named, because its everyday words are other words in English.
 */
export const tokens = (text: string, language: Language = 'en'): string[] => {
  const plain = normalize(text);
  if (language === 'de') return germanTokens(wordsOf(plain));
  // "How much" asks for a price, and both of its words are otherwise too common to keep.
  const asked = plain.replace(/\bhow much\b(?! time)/g, 'price');
  return wordsOf(asked)
    .filter((word) => !STOP.has(word))
    .map(stem);
};
