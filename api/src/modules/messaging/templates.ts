import type { Booking } from '../bookings';
import type { Kind, Language } from './messaging.types';

/**
 * The words to submit to WhatsApp for each template, and what fills each blank. The dashboard shows them to be copied
 * into Hena; what is sent is the approved template there, so changing a line here changes nothing already approved.
 */
export const TEMPLATE_TEXTS: Readonly<Record<Kind, Readonly<Record<Language, string>>>> = {
  booking_confirmed: {
    en: 'Hello {{1}}, your booking is confirmed.\n\n{{2}}\nDate: {{3}}\nBooking number: {{4}}\n\nYour voucher and all the details: {{5}}\n\nReply here with any question.',
    ar: 'أهلًا {{1}}، تم تأكيد حجزك.\n\n{{2}}\nالتاريخ: {{3}}\nرقم الحجز: {{4}}\n\nقسيمة الحجز وكل التفاصيل: {{5}}\n\nلأي سؤال اكتب لنا هنا.',
  },
  trip_reminder: {
    en: 'Hello {{1}}, your trip is tomorrow.\n\n{{2}}\nStart: {{3}}\nPickup: {{4}}\n\nReply here if anything has changed.',
    ar: 'أهلًا {{1}}، رحلتك غدًا.\n\n{{2}}\nالبداية: {{3}}\nمكان اللقاء: {{4}}\n\nلو تغيّر أي شيء اكتب لنا هنا.',
  },
  review_request: {
    en: 'Hello {{1}}, thank you for travelling with us on {{2}}.\n\nHow was it? Your review helps the next traveller: {{3}}\n\nThank you.',
    ar: 'أهلًا {{1}}، شكرًا لأنك كنت معنا في {{2}}.\n\nكيف كانت الرحلة؟ تقييمك يساعد المسافر التالي: {{3}}\n\nشكرًا لك.',
  },
  booking_cancelled: {
    en: 'Hello {{1}}, your booking has been cancelled.\n\n{{2}}\nDate: {{3}}\nBooking number: {{4}}\n\nIf you did not expect this, reply here.',
    ar: 'أهلًا {{1}}، تم إلغاء حجزك.\n\n{{2}}\nالتاريخ: {{3}}\nرقم الحجز: {{4}}\n\nلو لم تكن تتوقع ذلك اكتب لنا هنا.',
  },
};

/** How many blanks a template has: the highest number in it. */
export const blanksOf = (text: string): number =>
  Math.max(0, ...[...text.matchAll(/\{\{(\d+)\}\}/g)].map((found) => Number(found[1])));

const ARABIC = /[\u0600-\u06FF]/;

/** The section the customer booked in; for a booking the team typed, the letters it was typed in. */
export const languageOf = ({ online, customerName, itemTitle }: Booking): Language => {
  if (online) return online.section === 'ar' || online.section === 'eg' ? 'ar' : 'en';
  return ARABIC.test(`${customerName}${itemTitle}`) ? 'ar' : 'en';
};

const LATER: Record<Language, string> = { en: 'we will confirm it here', ar: 'نؤكده لك هنا' };

const longDate = (day: string, language: Language): string =>
  new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${day}T00:00:00Z`));

/** WhatsApp refuses a value with a line break, a tab or a long run of spaces. */
const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim().slice(0, 300);

export interface Blanks {
  readonly booking: Booking;
  readonly startTime: string | null;
  /** The customer's own page for the booking. */
  readonly link: string;
}

/** The values of a message, in the order of its blanks. */
export const valuesFor = (kind: Kind, { booking, startTime, link }: Blanks): string[] => {
  const language = languageOf(booking);
  const { customerName, itemTitle, date, reference, pickup } = booking;
  const values: Record<Kind, readonly string[]> = {
    booking_confirmed: [customerName, itemTitle, longDate(date, language), reference, link],
    trip_reminder: [customerName, itemTitle, startTime ?? LATER[language], pickup || LATER[language]],
    review_request: [customerName, itemTitle, link],
    booking_cancelled: [customerName, itemTitle, longDate(date, language), reference],
  };
  return values[kind].map(oneLine);
};
