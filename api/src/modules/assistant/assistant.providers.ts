import { buildCalendar, type BookingsRepository } from '../bookings';
import { summarise, type ListingsRepository } from '../integrations';
import type { NotesRepository } from '../notes';
import type { KnowledgeProvider } from './assistant.types';

const SHARED_NOTES_LIMIT = 200;
const LOOKAHEAD_DAYS = 30;

/** Notes the admin left switched on for the assistant. */
export const notesKnowledge = (notes: NotesRepository): KnowledgeProvider => ({
  key: 'notes',
  title: 'Notebook',
  collect: async () =>
    (await notes.listShared(SHARED_NOTES_LIMIT)).map((note) => ({
      title: `[${note.category}] ${note.title}`,
      text: note.body,
      updatedAt: note.updatedAt,
    })),
});

/** Where our tours stand on each booking platform. */
export const listingsKnowledge = (listings: ListingsRepository): KnowledgeProvider => ({
  key: 'integrations',
  title: 'Booking platforms',
  collect: async () =>
    Object.entries(summarise(await listings.statuses())).map(([channel, counts]) => ({
      title: channel,
      text: Object.entries(counts)
        .map(([status, count]) => `${status}: ${count}`)
        .join(', '),
    })),
});

const today = (): string => new Date().toISOString().slice(0, 10);
const addDays = (day: string, days: number): string =>
  new Date(Date.parse(`${day}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

/** The coming weeks as counts only: trips, guests and where the bookings came from. No customer details. */
export const bookingsKnowledge = (bookings: BookingsRepository): KnowledgeProvider => ({
  key: 'bookings',
  title: 'Upcoming bookings',
  collect: async () => {
    const from = today();
    const to = addDays(from, LOOKAHEAD_DAYS);
    return buildCalendar(from, to, await bookings.between(from, to))
      .filter((day) => day.guests > 0)
      .map((day) => ({
        title: day.date,
        text: `${day.guests} guests. Sources: ${Object.entries(day.bySource)
          .map(([source, count]) => `${source} ${count}`)
          .join(', ')}`,
      }));
  },
});
