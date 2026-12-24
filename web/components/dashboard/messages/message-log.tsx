'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { MessageCircle } from 'lucide-react';
import { api } from '@/lib/dashboard/api';
import type { MessageStatus, SentMessage } from '@/lib/dashboard/messages/types';
import type { Page } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { toastError } from '../ui/error-toast';
import { Badge, EmptyState, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';

const KEY = ['messages', 'log'] as const;
const TONES: Record<MessageStatus, 'primary' | 'gold' | 'danger' | 'muted'> = {
  waiting: 'gold',
  accepted: 'primary',
  sent: 'primary',
  delivered: 'primary',
  read: 'primary',
  failed: 'danger',
  skipped: 'muted',
};

function Row({ message, busy, onRetry }: { message: SentMessage; busy: boolean; onRetry: () => void }) {
  const { t, locale } = useDash();
  const m = t.messages;
  const when = new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5">
      <div className="min-w-0 flex-1 basis-56">
        <p className="font-medium">
          {m.kinds[message.kind].name} <bdi className="font-mono text-sm text-muted">{message.bookingReference}</bdi>
        </p>
        <p className="text-xs text-muted">{when.format(new Date(message.createdAt))}</p>
        {message.error && (
          <p className="mt-1 text-sm text-danger">
            {m.errors[message.error] ?? m.reason.replace('{code}', message.error)}
          </p>
        )}
      </div>
      {message.test && <Badge tone="gold">{m.test}</Badge>}
      <Badge tone={TONES[message.status]}>{m.statuses[message.status]}</Badge>
      {message.status === 'failed' && (
        <Button variant="outline" size="sm" disabled={busy} onClick={onRetry}>
          {t.common.retry}
        </Button>
      )}
    </li>
  );
}

/** What was sent lately and what became of it. A failed message can be tried again. */
export function MessageLog() {
  const { t } = useDash();
  const client = useQueryClient();
  const log = useQuery({
    queryKey: KEY,
    queryFn: () => api<Page<SentMessage>>('/messaging/log?limit=50'),
    refetchInterval: 30_000,
  });
  const retry = useMutation({
    mutationFn: (id: string) => api(`/messaging/log/${id}/retry`, { method: 'POST' }),
    onSuccess: () => client.invalidateQueries({ queryKey: KEY }),
    onError: (error) => toastError(error, {}, t.common.failed),
  });
  const items = log.data?.items ?? [];
  return (
    <>
      <h2 className="mb-3 mt-8 text-xl font-semibold">{t.messages.log}</h2>
      <QueryState
        query={log}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-32" />}
        empty={<EmptyState icon={MessageCircle} title={t.messages.empty} hint={t.messages.emptyHint} />}
      />
      <ul
        hidden={items.length === 0}
        className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
      >
        {items.map((message) => (
          <Row key={message.id} message={message} busy={retry.isPending} onRetry={() => retry.mutate(message.id)} />
        ))}
      </ul>
    </>
  );
}
