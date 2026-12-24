'use client';

import { useEffect, useState } from 'react';
import type { TourCardData } from '@/lib/tour-card';
import {
  NO_CHOICE,
  fits,
  fromQuery,
  matches,
  sorted,
  toQuery,
  type Choice,
  type Length,
  type Sort,
} from '@/lib/tour-filter';
import { byDay } from '@/lib/tour-day';
import { DaySearch, dayNote, useDay, type DaySearchCopy } from './day-search';
import { TourCard } from './tour-card';

export interface TourFilterCopy {
  readonly all: string;
  readonly type: string;
  readonly length: string;
  readonly halfDay: string;
  readonly fullDay: string;
  readonly none: string;
  readonly guide: string;
  readonly anyLanguage: string;
  readonly sortBy: string;
  readonly sorts: Readonly<Record<Sort, string>>;
  readonly clear: string;
  /** With `{count}` where the number goes. */
  readonly count: string;
  readonly day: DaySearchCopy;
}

interface Option {
  readonly id: string;
  readonly name: string;
}

interface TourFilterProps {
  readonly tours: readonly TourCardData[];
  readonly categories: readonly Option[];
  readonly languages: readonly Option[];
  readonly copy: TourFilterCopy;
}

const CHIP = 'min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors';
const chip = (active: boolean) =>
  `${CHIP} ${active ? 'border-ink bg-ink text-paper' : 'border-line bg-paper hover:border-ink'}`;
const SELECT = 'min-h-11 rounded-full border border-line bg-paper px-4 py-2 text-sm';

interface ChipsProps {
  readonly label: string;
  readonly options: readonly Option[];
  readonly value: string;
  readonly onPick: (id: string) => void;
}

function ChipRow({ label, options, value, onPick }: ChipsProps) {
  return (
    <div role="group" aria-label={label} hidden={options.length === 0} className="chip-row">
      {options.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={value === item.id}
          onClick={() => onPick(item.id)}
          className={chip(value === item.id)}
        >
          {item.name}
        </button>
      ))}
    </div>
  );
}

interface PickerProps {
  readonly label: string;
  readonly options: readonly Option[];
  readonly value: string;
  readonly onPick: (id: string) => void;
}

function Picker({ label, options, value, onPick }: PickerProps) {
  if (options.length < 2) return null;
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted">{label}</span>
      <select value={value} onChange={(event) => onPick(event.target.value)} className={SELECT}>
        {options.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </label>
  );
}

/** The choice a shared link carries, read once the page is in the browser, and kept in the address as it changes. */
const useChoice = (allowed: { categories: readonly string[]; languages: readonly string[] }) => {
  const [choice, setChoice] = useState<Choice>(NO_CHOICE);
  useEffect(() => {
    setChoice(fromQuery(window.location.search, allowed));
    // The lists come from the server with the page and do not change while it is open.
  }, []);
  const change = (next: Partial<Choice>) => {
    const merged = { ...choice, ...next };
    setChoice(merged);
    window.history.replaceState(null, '', `${window.location.pathname}${toQuery(merged)}`);
  };
  return [choice, change] as const;
};

/**
 * Filters and sorts the list in the browser, so there is one indexable tours page and no thin filtered copies of
 * it. A client component because the choice is state; every card is still in the server-rendered HTML.
 */
export function TourFilter({ tours, categories, languages, copy }: TourFilterProps) {
  const [choice, change] = useChoice({
    categories: categories.map((item) => item.id),
    languages: languages.map((item) => item.id),
  });
  const day = useDay(tours);
  const chosen = sorted(
    tours.filter((tour) => matches(tour, choice)),
    choice.sort,
  );
  const shown = day.standing ? byDay(chosen, day.standing) : chosen;
  // Asked only when some tour can answer: the rest are arranged by message, whatever the day.
  const datable = tours.some((tour) => tour.onlineText);
  // A length nobody can pick a tour from is not offered; with one length only, the whole row goes.
  const offered = (
    [
      { id: 'half', name: copy.halfDay },
      { id: 'full', name: copy.fullDay },
    ] as const
  ).filter((item) => tours.some((tour) => fits(tour, 'all', item.id)));
  const lengths = offered.length > 1 ? [{ id: 'all', name: copy.all }, ...offered] : [];
  const priced = tours.filter((tour) => tour.priceMinor !== undefined).length > 1;
  const sorts = (['ours', 'short', 'long', ...(priced ? (['price'] as const) : [])] as const).map((id) => ({
    id,
    name: copy.sorts[id],
  }));
  const picked = toQuery(choice) !== '';

  return (
    <div>
      <div className="space-y-3">
        {datable && <DaySearch copy={copy.day} day={day} />}
        <ChipRow
          label={copy.type}
          options={[{ id: 'all', name: copy.all }, ...categories]}
          value={choice.category}
          onPick={(category) => change({ category })}
        />
        <ChipRow
          label={copy.length}
          options={lengths}
          value={choice.length}
          onPick={(length) => change({ length: length as Length })}
        />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Picker
            label={copy.guide}
            options={[{ id: 'all', name: copy.anyLanguage }, ...languages]}
            value={choice.language}
            onPick={(language) => change({ language })}
          />
          <Picker
            label={copy.sortBy}
            options={sorts}
            value={choice.sort}
            onPick={(sort) => change({ sort: sort as Sort })}
          />
        </div>
      </div>
      <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted" aria-live="polite">
        <span>{copy.count.replace('{count}', String(shown.length))}</span>
        {picked && (
          <button type="button" onClick={() => change(NO_CHOICE)} className="underline underline-offset-4">
            {copy.clear}
          </button>
        )}
      </p>
      {shown.length === 0 && <p className="mt-6 text-muted">{copy.none}</p>}
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((tour, index) => (
          <TourCard
            key={tour.id}
            tour={tour}
            level="h2"
            eager={index < 3}
            note={dayNote(copy.day, day.people, day.standing?.get(tour.id))}
          />
        ))}
      </div>
    </div>
  );
}
