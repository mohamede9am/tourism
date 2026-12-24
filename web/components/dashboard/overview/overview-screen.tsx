'use client';

import { useQuery } from '@tanstack/react-query';
import { Pin } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { api, query } from '@/lib/dashboard/api';
import type { ArticleRow } from '@/lib/dashboard/content/types';
import { CHANNELS, type CalendarDay, type ChannelSummary, type Note, type Page } from '@/lib/dashboard/types';
import { addDays, formatDay, today } from '../calendar/dates';
import { useCan } from '../me';
import { useDash } from '../providers';
import { PageHeader, Skeleton } from '../ui/misc';

function Panel({
  title,
  link,
  children,
}: {
  title: string;
  link?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-semibold">{title}</h2>
        {link && (
          <Link href={link.href} className="text-sm text-primary underline-offset-4 hover:underline">
            {link.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Stat({ value, label }: { value: number | undefined; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      {value === undefined ? (
        <Skeleton className="h-9 w-16" />
      ) : (
        <p className="text-4xl font-semibold tabular-nums text-primary">{value}</p>
      )}
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}

const sum = (values: readonly number[]): number => values.reduce((total, value) => total + value, 0);

/** A package runs over several days and appears on each of them: count it once. */
const countBookings = (days: readonly CalendarDay[]): number =>
  new Set(days.flatMap((day) => day.bookings.map((booking) => booking.id))).size;

const useWeek = () => {
  const from = today();
  return useQuery({
    queryKey: ['bookings', 'calendar', 'week', from],
    queryFn: () => api<{ days: CalendarDay[] }>(`/bookings/calendar${query({ from, to: addDays(from, 6) })}`),
  });
};

function WeekPanel() {
  const { t, locale } = useDash();
  const days = useWeek().data?.days;
  const busy = (days ?? []).filter((day) => day.guests > 0);
  return (
    <Panel title={t.overview.week} link={{ href: '/dashboard/calendar', label: t.overview.openCalendar }}>
      {days && busy.length === 0 && <p className="text-sm text-muted">{t.overview.noTrips}</p>}
      <ul className="divide-y divide-line">
        {busy.map((day) => (
          <li key={day.date} className="flex items-center justify-between gap-3 py-2.5 text-sm">
            <span>{formatDay(day.date, locale)}</span>
            <span className="tabular-nums text-muted">
              {day.guests} {t.overview.guests}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function PinnedPanel() {
  const { t } = useDash();
  const notes = useQuery({ queryKey: ['notes', 'pinned'], queryFn: () => api<Page<Note>>('/notes?limit=50') });
  const pinned = (notes.data?.items ?? []).filter((note) => note.pinned);
  return (
    <Panel title={t.overview.pinned} link={{ href: '/dashboard/notes', label: t.overview.openNotes }}>
      {notes.isSuccess && pinned.length === 0 && <p className="text-sm text-muted">{t.overview.noPinned}</p>}
      <ul className="space-y-3">
        {pinned.map((note) => (
          <li key={note.id} className="flex gap-2 text-sm">
            <Pin size={14} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
            <span>
              <span className="font-medium">{note.title}</span>
              <span className="line-clamp-2 block text-muted">{note.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/** The numbers a salesperson starts the day with. */
function SalesNumbers() {
  const { t } = useDash();
  const days = useWeek().data?.days;
  const summary = useQuery({
    queryKey: ['listings', 'summary'],
    queryFn: () => api<{ summary: ChannelSummary }>('/integrations/summary'),
  }).data?.summary;
  const live = summary && sum(CHANNELS.map((channel) => summary[channel].live));
  const week = `· ${t.overview.week}`;
  const newLeads = useQuery({
    queryKey: ['leads', 'new-count'],
    queryFn: () => api<{ counts: { new: number } }>('/leads?limit=1'),
  }).data?.counts.new;
  return (
    <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Link href="/dashboard/leads" className="rounded-2xl">
        <Stat value={newLeads} label={t.overview.newLeads} />
      </Link>
      <Stat value={days && countBookings(days)} label={`${t.overview.trips} ${week}`} />
      <Stat value={days && sum(days.map((day) => day.guests))} label={`${t.overview.guests} ${week}`} />
      <Stat value={live} label={t.overview.live} />
    </div>
  );
}

/** Where an editor's work stands. */
function DraftsPanel() {
  const { t } = useDash();
  const drafts = useQuery({
    queryKey: ['articles', 'drafts'],
    queryFn: () => api<Page<ArticleRow>>('/content/articles?status=draft&limit=6'),
  }).data;
  return (
    <Panel title={t.overview.drafts} link={{ href: '/dashboard/content', label: t.overview.openContent }}>
      {drafts?.items.length === 0 && <p className="text-sm text-muted">{t.overview.noDrafts}</p>}
      <ul className="divide-y divide-line">
        {drafts?.items.map((item) => (
          <li key={item.id}>
            <Link href={`/dashboard/content/${item.id}`} className="block truncate py-2.5 text-sm hover:text-primary">
              {Object.values(item.texts)[0]?.title ?? item.ref}
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/** What needs attention first, for the work the person does. */
export function OverviewScreen() {
  const { t } = useDash();
  const can = useCan();
  const sells = can({ read: 'bookings' });
  return (
    <>
      <PageHeader title={t.overview.title} />
      {sells && <SalesNumbers />}
      <div className="grid gap-4 lg:grid-cols-2">
        {sells && <WeekPanel />}
        {can({ write: 'content' }) && <DraftsPanel />}
        <PinnedPanel />
      </div>
    </>
  );
}
