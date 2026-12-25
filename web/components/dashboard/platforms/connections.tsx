'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowDownLeft, ArrowUpRight, ExternalLink, Plug } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import type { ChannelCall, Connection, HandTask } from '@/lib/dashboard/channels/types';
import { formatDay } from '../calendar/dates';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Badge, Skeleton } from '../ui/misc';

const KEY = 'channels';
/** Bookings arrive by themselves, so an open screen is read again now and then. */
const FRESH_MS = 60_000;

const useItems = <T,>(path: string) =>
  useQuery({
    queryKey: [KEY, path],
    queryFn: async () => (await api<{ items: T[] }>(`/channels${path}`)).items,
    refetchInterval: FRESH_MS,
  });

const dayWords = ({ day }: Connection, words: { day: string; quiet: string }): string =>
  day.ok + day.failed === 0
    ? words.quiet
    : words.day.replace('{ok}', String(day.ok)).replace('{failed}', String(day.failed));

function ConnectionCard({ item }: { item: Connection }) {
  const { t } = useDash();
  const words = t.channelsLink;
  return (
    <li className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="flex items-center gap-2 font-medium">
          <Plug size={16} aria-hidden="true" className={item.ready ? 'text-primary' : 'text-muted'} />
          <bdi>{t.platforms.channels[item.channel]}</bdi>
        </p>
        <span className="shrink-0">
          <Badge tone={item.ready ? 'primary' : 'muted'}>{item.ready ? words.ready : words.waiting}</Badge>
        </span>
      </div>
      <p className="mt-2 text-sm text-muted">{words.ways[item.channel]}</p>
      <p className="mt-3 text-sm">{words.listings.replace('{count}', String(item.connected))}</p>
      <p className={`text-sm ${item.day.failed > 0 ? 'text-danger' : 'text-muted'}`}>{dayWords(item, words)}</p>
      {!item.ready && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer py-1 text-muted">{words.missing}</summary>
          <ul className="mt-1 space-y-0.5" dir="ltr">
            {item.missing.map((name) => (
              <li key={name} className="break-all font-mono text-xs">
                {name}
              </li>
            ))}
          </ul>
        </details>
      )}
    </li>
  );
}

function HandTasks() {
  const { t, locale } = useDash();
  const client = useQueryClient();
  const tasks = useItems<HandTask>('/by-hand');
  const done = useMutation({
    mutationFn: ({ listingId, date, action }: HandTask) =>
      api('/channels/by-hand/done', { method: 'POST', body: { listingId, date, action } }),
    onSuccess: () => client.invalidateQueries({ queryKey: [KEY, '/by-hand'] }),
    onError: () => toast.error(t.common.failed),
  });
  const items = tasks.data ?? [];
  if (items.length === 0) return null;
  const words = t.channelsLink;
  return (
    <section className="mt-6 rounded-2xl border border-gold/50 bg-gold/5 p-5">
      <h2 className="font-semibold">{words.byHand}</h2>
      <p className="mt-1 max-w-prose text-sm text-muted">{words.byHandHint}</p>
      <ul className="mt-3 divide-y divide-line">
        <AnimatePresence initial={false}>
          {items.map((task) => (
            <motion.li
              key={`${task.listingId}|${task.date}|${task.action}`}
              layout
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3"
            >
              <div className="min-w-0 flex-1 basis-56">
                <p className="font-medium">
                  {task.action === 'close' ? words.close : words.open}: {formatDay(task.date, locale)}
                </p>
                <p className="text-sm text-muted">
                  <bdi>{t.platforms.channels[task.channel]}</bdi>، {task.title}
                </p>
              </div>
              {task.url && (
                <a
                  href={task.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-2 text-sm underline underline-offset-4"
                >
                  {t.platforms.open}
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
              <Button size="sm" variant="outline" disabled={done.isPending} onClick={() => done.mutate(task)}>
                {words.done}
              </Button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

function CallRow({ call }: { call: ChannelCall }) {
  const { t, locale } = useDash();
  const time = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Cairo',
  });
  const Icon = call.direction === 'in' ? ArrowDownLeft : ArrowUpRight;
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5 text-sm">
      <Icon size={16} aria-hidden="true" className={call.ok ? 'text-primary' : 'text-danger'} />
      <span className="min-w-0 flex-1 basis-48">
        {t.channelsLink.calls[call.call] ?? call.call}{' '}
        <bdi className="text-muted">{t.platforms.channels[call.channel]}</bdi>{' '}
        {call.reference && <bdi className="font-mono text-xs">{call.reference}</bdi>}
      </span>
      {call.code && (
        <bdi dir="ltr" className="font-mono text-xs text-danger">
          {call.code}
        </bdi>
      )}
      <time className="text-muted" dateTime={call.at}>
        {time.format(new Date(call.at))}
      </time>
    </li>
  );
}

function CallLog() {
  const { t } = useDash();
  const calls = useItems<ChannelCall>('/log');
  const items = calls.data ?? [];
  if (items.length === 0) return null;
  return (
    <details className="mt-6 rounded-2xl border border-line bg-surface p-5">
      <summary className="cursor-pointer font-semibold">{t.channelsLink.log}</summary>
      <p className="mt-1 text-sm text-muted">{t.channelsLink.logHint}</p>
      <ul className="mt-2 divide-y divide-line">
        {items.map((call) => (
          <CallRow key={call.id} call={call} />
        ))}
      </ul>
    </details>
  );
}

/** What sells from our calendar by itself, what still has to be done by hand, and how the calls went. */
export function Connections() {
  const { t } = useDash();
  const connections = useItems<Connection>('');
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold">{t.channelsLink.title}</h2>
      <p className="mt-1 max-w-prose text-sm text-muted">{t.channelsLink.intro}</p>
      {connections.isPending && <Skeleton className="mt-4 h-40" />}
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {(connections.data ?? []).map((item) => (
          <ConnectionCard key={item.channel} item={item} />
        ))}
      </ul>
      <CallLog />
    </section>
  );
}

export { HandTasks };
