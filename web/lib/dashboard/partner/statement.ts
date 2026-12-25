import { csvOf } from '../csv';
import type { AccountTrip, MonthAccount } from './types';

export const STATEMENT_COLUMNS = ['date', 'reference', 'trip', 'people', 'cost', 'note'] as const;
export type StatementColumn = (typeof STATEMENT_COLUMNS)[number];

interface StatementWords {
  readonly columns: Readonly<Record<StatementColumn, string>>;
  readonly total: string;
  readonly paid: string;
  readonly due: string;
}

const dollars = (minor: number): string => (minor / 100).toFixed(2);

const cells = (trip: AccountTrip): string[] => [
  trip.date,
  trip.reference,
  trip.itemTitle,
  String(trip.partySize),
  trip.netMinor === null ? '' : dollars(trip.netMinor),
  trip.note,
];

/**
 * The month as a file to send to the partner. It holds what they are owed and nothing else: what the customer paid,
 * what is left for us and the customer's name stay here.
 */
export const statementCsv = ({ trips, totals }: MonthAccount, words: StatementWords): string => {
  const line = (name: string, minor: number) => ['', '', name, '', dollars(minor), ''];
  return csvOf([
    STATEMENT_COLUMNS.map((key) => words.columns[key]),
    ...trips.map(cells),
    line(words.total, totals.netMinor),
    line(words.paid, totals.paidMinor),
    line(words.due, totals.dueMinor),
  ]);
};
