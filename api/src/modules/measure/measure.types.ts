import { z } from 'zod';

/**
 * What a visitor does on the way to a booking. Only counts are kept: how many times each thing happened on each page
 * on each day. No visitor, address, device or session is stored, so there is nobody to recognise in the numbers.
 */
export const EVENTS = ['view', 'book_open', 'trip_ask', 'whatsapp', 'request_sent', 'audio_play'] as const;
export type EventName = (typeof EVENTS)[number];

const sitePath = z
  .string()
  .max(300)
  .regex(/^\/[^\s?#]*$/, 'A path on the site, with no query');

export const eventInput = z.object({ event: z.enum(EVENTS), path: sitePath });
export type EventInput = z.infer<typeof eventInput>;

const day = z.string().date();
export const measureQuery = z
  .object({ from: day, to: day })
  .refine(({ from, to }) => from <= to, 'The first day comes after the last');
export type MeasureQuery = z.infer<typeof measureQuery>;

export type Counts = Readonly<Record<EventName, number>>;
export interface PageCounts {
  readonly path: string;
  readonly counts: Counts;
}

export interface MeasureStore {
  add(input: EventInput, day: string): Promise<void>;
  /** One line per page, the most viewed first. */
  byPage(query: MeasureQuery): Promise<PageCounts[]>;
}

export const NO_COUNTS: Counts = { view: 0, book_open: 0, trip_ask: 0, whatsapp: 0, request_sent: 0, audio_play: 0 };

/** Joins the counts of single events into one line per page. */
export const toPages = (rows: readonly { path: string; event: EventName; count: number }[]): PageCounts[] => {
  const pages = new Map<string, Counts>();
  for (const { path, event, count } of rows) {
    const counts = pages.get(path) ?? NO_COUNTS;
    pages.set(path, { ...counts, [event]: counts[event] + count });
  }
  return [...pages]
    .map(([path, counts]) => ({ path, counts }))
    .sort((one, other) => other.counts.view - one.counts.view || one.path.localeCompare(other.path));
};
