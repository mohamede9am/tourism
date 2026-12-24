'use client';

import { useQuery } from '@tanstack/react-query';
import { Copy, FileSpreadsheet, Printer, UsersRound } from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { cairoToday } from '@/lib/booking/dates';
import { api, query } from '@/lib/dashboard/api';
import { COLUMNS, sheetRows, toCsv, toMessage, type SheetRow } from '@/lib/dashboard/selling/day-sheet';
import type { CalendarDay } from '@/lib/dashboard/types';
import { formatDay } from '../calendar/dates';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input } from '../ui/field';
import { Badge, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';

const useSheet = (date: string) => {
  const { locale } = useDash();
  const day = useQuery({
    queryKey: ['bookings', 'day', date],
    queryFn: () => api<{ days: CalendarDay[] }>(`/bookings/calendar${query({ from: date, to: date })}`),
  });
  const tours = useQuery({
    queryKey: ['availability'],
    queryFn: () => api<{ items: { tourRef: string; startTime: string }[] }>('/availability'),
  });
  const rows = useMemo(
    () =>
      sheetRows({
        bookings: day.data?.days[0]?.bookings ?? [],
        starts: new Map(tours.data?.items.map((item) => [item.tourRef, item.startTime])),
        locale,
        now: new Date().toISOString(),
      }),
    [day.data, tours.data, locale],
  );
  return { day, rows };
};

const download = (name: string, text: string): void => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
};

/** One party: a card on a phone, a row of facts on paper. */
function Party({ row }: { row: SheetRow }) {
  const { t } = useDash();
  const facts = COLUMNS.filter((key) => !['time', 'tour', 'name', 'reference'].includes(key) && row[key]);
  return (
    <li className="break-inside-avoid rounded-2xl border border-line bg-surface p-5 print:rounded-none print:border-x-0 print:border-t-0 print:px-0">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        {row.time && <bdi className="text-xl font-semibold tabular-nums">{row.time}</bdi>}
        <span className="font-semibold">{row.name}</span>
        <span className="text-sm text-muted">{row.tour}</span>
        {row.unpaid && <Badge tone="gold">{t.day.holding}</Badge>}
        <bdi className="ms-auto font-mono text-sm text-muted">{row.reference}</bdi>
      </div>
      <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {facts.map((key) => (
          <div key={key} className={key === 'notes' || key === 'pickup' ? 'sm:col-span-2 lg:col-span-3' : ''}>
            <dt className="inline text-muted">{t.day.columns[key]}: </dt>
            <dd className="inline font-medium">
              {key === 'phone' ? (
                <a href={`tel:${row.phone}`} dir="ltr" className="underline-offset-4 hover:underline">
                  <bdi>{row.phone}</bdi>
                </a>
              ) : (
                row[key]
              )}
            </dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

/** Who goes out on a day, from where and when: the paper the guide and the driver work from. */
export function DayScreen() {
  const { t, locale } = useDash();
  const [date, setDate] = useState(cairoToday);
  const { day, rows } = useSheet(date);
  const title = `${t.day.title}: ${formatDay(date, locale)}`;
  const copy = async () => {
    await navigator.clipboard.writeText(toMessage(title, rows, t.day.columns)).catch(() => undefined);
    toast.success(t.day.copied);
  };
  return (
    <>
      <PageHeader title={t.day.title} />
      <p className="-mt-3 mb-5 max-w-prose text-sm text-muted print:hidden">{t.day.intro}</p>
      <p className="mb-4 hidden text-lg font-semibold print:block">{formatDay(date, locale)}</p>
      <div className="mb-5 flex flex-wrap items-end gap-3 print:hidden">
        <Field label={t.day.date}>
          <Input type="date" value={date} onChange={(event) => event.target.value && setDate(event.target.value)} />
        </Field>
        <Button variant="outline" disabled={rows.length === 0} onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" />
          {t.day.print}
        </Button>
        <Button
          variant="outline"
          disabled={rows.length === 0}
          onClick={() => download(`day-${date}.csv`, toCsv(rows, t.day.columns))}
        >
          <FileSpreadsheet size={16} aria-hidden="true" />
          {t.day.csv}
        </Button>
        <Button variant="outline" disabled={rows.length === 0} onClick={() => void copy()}>
          <Copy size={16} aria-hidden="true" />
          {t.day.copy}
        </Button>
      </div>
      <QueryState
        query={day}
        isEmpty={rows.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={UsersRound} title={t.day.empty} hint={t.day.emptyHint} />}
      />
      {rows.length > 0 && (
        <>
          <ul className="space-y-3 print:space-y-0">
            {rows.map((row) => (
              <Party key={row.reference} row={row} />
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted print:hidden">{t.day.private}</p>
        </>
      )}
    </>
  );
}
