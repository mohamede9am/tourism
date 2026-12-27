'use client';

import { useQuery } from '@tanstack/react-query';
import { ChartNoAxesColumn } from 'lucide-react';
import { useState } from 'react';
import { api, query } from '@/lib/dashboard/api';
import { addDays, today } from '../calendar/dates';
import { useDash } from '../providers';
import { Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';

const EVENTS = ['view', 'book_open', 'trip_ask', 'whatsapp', 'request_sent', 'audio_play'] as const;
type EventName = (typeof EVENTS)[number];
interface PageCounts {
  readonly path: string;
  readonly counts: Readonly<Record<EventName, number>>;
}

const PERIODS = ['7', '28', '90'] as const;
type Period = (typeof PERIODS)[number];

const useResults = (period: Period) => {
  const to = today();
  const from = addDays(to, 1 - Number(period));
  return useQuery({
    queryKey: ['measure', from, to],
    queryFn: () => api<{ items: PageCounts[] }>(`/measure${query({ from, to })}`),
  });
};

/** Of a hundred views, how many ended in a request. Nothing is said about a page too few people have seen. */
const ENOUGH_VIEWS = 30;
export const rate = ({ view, request_sent }: PageCounts['counts']): number | null =>
  view < ENOUGH_VIEWS ? null : request_sent / view;

function Row({ item }: { item: PageCounts }) {
  const { t, locale } = useDash();
  const share = rate(item.counts);
  const percent = new Intl.NumberFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en', {
    style: 'percent',
    maximumFractionDigits: 1,
  });
  return (
    <tr>
      <th scope="row" className="max-w-72 truncate px-4 py-3 text-start font-medium">
        <bdi dir="ltr">{item.path}</bdi>
      </th>
      {EVENTS.map((event) => (
        <td key={event} className="px-4 py-3 tabular-nums">
          {item.counts[event]}
        </td>
      ))}
      <td className="px-4 py-3 tabular-nums">{share === null ? t.results.few : percent.format(share)}</td>
    </tr>
  );
}

/** What visitors do on each page on the way to a booking: seen, box opened, sent. Counts only. */
export function ResultsScreen() {
  const { t } = useDash();
  const [period, setPeriod] = useState<Period>('28');
  const results = useResults(period);
  const items = results.data?.items ?? [];
  return (
    <>
      <PageHeader title={t.results.title} />
      <p className="mb-5 max-w-prose text-sm text-muted">{t.results.intro}</p>
      <div className="mb-5">
        <Chips
          label={t.results.period}
          value={period}
          onChange={setPeriod}
          options={PERIODS.map((value) => ({ value, label: `${value} ${t.results.days}` }))}
        />
      </div>
      <QueryState
        query={results}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-64" />}
        empty={<EmptyState icon={ChartNoAxesColumn} title={t.results.empty} hint={t.results.emptyHint} />}
      />
      {items.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface" tabIndex={0}>
          <table className="w-full min-w-[44rem] text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 text-start font-medium">
                  {t.results.page}
                </th>
                {EVENTS.map((event) => (
                  <th key={event} scope="col" className="px-4 py-3 text-start font-medium">
                    {t.results.events[event]}
                  </th>
                ))}
                <th scope="col" className="px-4 py-3 text-start font-medium">
                  {t.results.rate}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {items.map((item) => (
                <Row key={item.path} item={item} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
