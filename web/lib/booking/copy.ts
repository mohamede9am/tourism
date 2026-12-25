import { bookingDe } from '../german/booking';
import { dateLocale, inLanguage } from '../language';
import { bookingAr } from './copy-ar';
import { bookingEn, type BookingWords } from './copy-en';

export type BookingCopy = BookingWords;
export type ErrorCode = keyof BookingWords['errors'];

/** A language without words of its own shows the English until they are written. */
export const bookingCopy = (section: string): BookingCopy =>
  inLanguage(section, { en: bookingEn, ar: bookingAr, de: bookingDe });

export const errorText = (copy: BookingCopy, code: string): string =>
  copy.errors[code in copy.errors ? (code as ErrorCode) : 'failed'];

/** The language tag for dates and names in a section. */
export const localeOf = dateLocale;
