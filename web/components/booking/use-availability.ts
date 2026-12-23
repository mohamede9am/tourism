'use client';

import { useEffect, useMemo, useState } from 'react';
import { ShopError, getAvailability, type Availability, type DayView, type Party } from '@/lib/booking/api';
import { addMonths, cairoToday, monthOf } from '@/lib/booking/dates';

/** Six weeks covers any month's grid. */
const WINDOW_DAYS = 42;

interface Loaded {
  readonly key: string;
  readonly data: Availability | null;
  readonly error: string | null;
}

/**
 * The days of the month on screen, for the party chosen. It asks again when the month or the party changes, and
 * keeps the last answer on screen meanwhile so the calendar does not flash empty.
 */
export function useAvailability(tourRef: string, party: Party) {
  const today = useMemo(() => cairoToday(), []);
  const [month, setMonth] = useState(() => monthOf(today));
  const [loaded, setLoaded] = useState<Loaded>({ key: '', data: null, error: null });
  const key = `${tourRef}|${month}|${party.adults}|${party.children}`;

  useEffect(() => {
    let current = true;
    const from = month > today ? month : today;
    getAvailability(tourRef, { from, count: WINDOW_DAYS, ...party })
      .then((data) => current && setLoaded({ key, data, error: null }))
      .catch((error: unknown) => {
        const code = error instanceof ShopError ? error.code : 'failed';
        if (current) setLoaded({ key, data: null, error: code });
      });
    return () => {
      current = false;
    };
    // `key` carries every input: the party is a new object on each render, so it is not listed itself.
  }, [key]);

  const days = useMemo(
    () => new Map<string, DayView>((loaded.data?.days ?? []).map((day) => [day.date, day])),
    [loaded.data],
  );
  const lastMonth = monthOf(loaded.data?.lastDay ?? addMonths(month, 12));

  return {
    today,
    month,
    days,
    data: loaded.data,
    error: loaded.error,
    loading: loaded.key !== key,
    canGoBack: month > monthOf(today),
    canGoOn: month < lastMonth,
    goTo: (day: string) => setMonth(monthOf(day)),
    step: (count: 1 | -1) => setMonth((shown) => addMonths(shown, count)),
  };
}
