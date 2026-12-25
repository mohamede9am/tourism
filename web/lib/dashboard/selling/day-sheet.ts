import { csvOf } from '../csv';
import type { Booking } from '../types';

/** One party on the guide's sheet. */
export interface SheetRow {
  readonly time: string;
  readonly reference: string;
  readonly tour: string;
  readonly name: string;
  readonly phone: string;
  readonly people: string;
  readonly language: string;
  readonly pickup: string;
  readonly extras: string;
  readonly notes: string;
  readonly unpaid: boolean;
}

/** A booking that goes out: not cancelled, and not one a visitor left at the payment page. */
const goesOut = ({ status, online }: Booking, now: string): boolean =>
  status !== 'cancelled' &&
  !(status === 'pending' && online?.paymentStatus === 'unpaid' && online.holdExpiresAt <= now);

/** What only a booking made on the site knows: children apart from adults, the guide's language, the extras. */
const onlineCells = (
  { online, partySize }: Booking,
  locale: 'ar' | 'en',
): Pick<SheetRow, 'people' | 'language' | 'extras'> => {
  if (!online) return { people: String(partySize), language: '', extras: '' };
  const { adults, children, guideLanguage, extras = [] } = online;
  const names = new Intl.DisplayNames([locale], { type: 'language' });
  return {
    people: children > 0 ? `${adults} + ${children}` : String(adults),
    language: guideLanguage ? (names.of(guideLanguage) ?? guideLanguage) : '',
    extras: extras.map((item) => (locale === 'ar' && item.ar ? item.ar : item.en)).join(' + '),
  };
};

interface SheetInput {
  readonly bookings: readonly Booking[];
  /** The start time of each tour, by its reference. */
  readonly starts: ReadonlyMap<string, string>;
  readonly locale: 'ar' | 'en';
  readonly now: string;
}

export const sheetRows = ({ bookings, starts, locale, now }: SheetInput): SheetRow[] => {
  return bookings
    .filter((booking) => goesOut(booking, now))
    .map((booking) => ({
      time: starts.get(booking.itemRef) ?? '',
      reference: booking.reference,
      tour: booking.itemTitle,
      name: booking.customerName,
      phone: booking.customerPhone ?? '',
      pickup: booking.pickup ?? '',
      notes: booking.notes,
      unpaid: booking.online?.paymentStatus === 'unpaid' && booking.status === 'pending',
      ...onlineCells(booking, locale),
    }))
    .sort((one, other) => (one.time || '99').localeCompare(other.time || '99'));
};

export type SheetColumn = Exclude<keyof SheetRow, 'unpaid'>;
export const COLUMNS: readonly SheetColumn[] = [
  'time',
  'tour',
  'name',
  'people',
  'phone',
  'language',
  'pickup',
  'extras',
  'notes',
  'reference',
];

/** The sheet as a file for a spreadsheet. */
export const toCsv = (rows: readonly SheetRow[], names: Readonly<Record<SheetColumn, string>>): string =>
  csvOf([COLUMNS.map((key) => names[key]), ...rows.map((row) => COLUMNS.map((key) => row[key]))]);

/** The sheet as a message for the guide or the driver, one short block for each party. */
export const toMessage = (
  title: string,
  rows: readonly SheetRow[],
  names: Readonly<Record<SheetColumn, string>>,
): string =>
  [
    title,
    ...rows.map((row, index) =>
      [
        `${index + 1}. ${[row.time, row.tour].filter(Boolean).join(' ')}`,
        ...COLUMNS.filter((key) => key !== 'time' && key !== 'tour' && row[key]).map(
          (key) => `${names[key]}: ${row[key]}`,
        ),
      ].join('\n'),
    ),
  ].join('\n\n');
