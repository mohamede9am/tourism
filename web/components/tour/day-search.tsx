'use client';

import { useEffect, useMemo, useState } from 'react';
import { getToursOn, type TourOnDay } from '@/lib/booking/api';
import { addDays, cairoToday, formatUsd } from '@/lib/booking/dates';
import type { TourCardData } from '@/lib/tour-card';
import { standingOn, type OnDay } from '@/lib/tour-day';

export interface DaySearchCopy {
  readonly label: string;
  readonly people: string;
  /** With `{total}`, `{count}` and `{time}`. */
  readonly open: string;
  readonly ask: string;
  readonly failed: string;
}

const FIELD = 'min-h-11 rounded-full border border-line bg-paper px-4 py-2 text-sm';
const MOST_PEOPLE = 15;

/** What each tour's card says for the date picked. Null while no date is picked or the answer is on its way. */
export const useDay = (tours: readonly TourCardData[]) => {
  const [date, setDate] = useState('');
  const [people, setPeople] = useState(2);
  const [answer, setAnswer] = useState<{ key: string; items: readonly TourOnDay[] | null }>({ key: '', items: null });
  const key = `${date}|${people}`;

  useEffect(() => {
    if (!date) return undefined;
    let current = true;
    getToursOn(date, people)
      .then((items) => current && setAnswer({ key, items }))
      .catch(() => current && setAnswer({ key, items: null }));
    return () => {
      current = false;
    };
  }, [key]);

  const known = date !== '' && answer.key === key;
  const standing = useMemo(
    () =>
      known && answer.items
        ? new Map(tours.map((tour) => [tour.id, standingOn(tour.id, Boolean(tour.onlineText), answer.items ?? [])]))
        : null,
    [known, answer.items, tours],
  );
  return { date, setDate, people, setPeople, standing, failed: known && !answer.items };
};

type Day = ReturnType<typeof useDay>;

/** "I am in Cairo on this day": a date and a head count, asked once for every tour. */
export function DaySearch({ copy, day }: { copy: DaySearchCopy; day: Day }) {
  // Set in the browser: the page itself was drawn on another day.
  const [today, setToday] = useState('');
  useEffect(() => setToday(cairoToday()), []);
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <label className="flex items-center gap-2 text-sm">
        <span className="text-muted">{copy.label}</span>
        <input
          type="date"
          className={FIELD}
          value={day.date}
          {...(today ? { min: today, max: addDays(today, 365) } : {})}
          onChange={(event) => day.setDate(event.target.value)}
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <span className="text-muted">{copy.people}</span>
        <select className={FIELD} value={day.people} onChange={(event) => day.setPeople(Number(event.target.value))}>
          {Array.from({ length: MOST_PEOPLE }, (_, index) => index + 1).map((count) => (
            <option key={count}>{count}</option>
          ))}
        </select>
      </label>
      {day.failed && (
        <p role="alert" className="text-sm text-danger">
          {copy.failed}
        </p>
      )}
    </div>
  );
}

/** The line a card carries once a day is picked. */
export const dayNote = (copy: DaySearchCopy, people: number, standing: OnDay | undefined): string | undefined => {
  if (!standing || standing.kind === 'shut') return undefined;
  if (standing.kind === 'ask') return copy.ask;
  return copy.open
    .replace('{total}', formatUsd(standing.totalMinor))
    .replace('{count}', String(people))
    .replace('{time}', standing.startTime);
};
