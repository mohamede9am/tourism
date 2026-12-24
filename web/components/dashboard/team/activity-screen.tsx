'use client';

import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { History } from 'lucide-react';
import { useState } from 'react';
import { api, query } from '@/lib/dashboard/api';
import type { AuditEntry, TeamMember } from '@/lib/dashboard/team/types';
import type { Page } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Select } from '../ui/field';
import { Badge, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';

const PAGE = 50;
const TONES = { create: 'primary', update: 'neutral', delete: 'danger', run: 'gold' } as const;
/** The name the API gives to changes made with the server's own key. */
const SERVER = 'server-key';

const useActivity = (actorId: string) =>
  useInfiniteQuery({
    queryKey: ['audit', actorId],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => api<Page<AuditEntry>>(`/audit${query({ limit: PAGE, page: pageParam, actorId })}`),
    getNextPageParam: ({ total }, pages) => (pages.length * PAGE < total ? pages.length + 1 : undefined),
  });

function Entry({ entry }: { entry: AuditEntry }) {
  const { t, locale } = useDash();
  const at = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(entry.at));
  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-3 text-sm sm:px-5">
      <span className="font-medium">{entry.actorId === SERVER ? t.activity.server : entry.actorName}</span>
      <Badge tone={TONES[entry.action]}>{t.activity.actions[entry.action]}</Badge>
      <span>{t.activity.areas[entry.area] ?? entry.area}</span>
      <bdi className="min-w-0 truncate text-muted">{entry.target}</bdi>
      <time dateTime={entry.at} className="ms-auto shrink-0 text-xs text-muted">
        {at}
      </time>
    </li>
  );
}

export function ActivityScreen() {
  const { t } = useDash();
  const [actorId, setActorId] = useState('');
  const log = useActivity(actorId);
  const team = useQuery({ queryKey: ['team'], queryFn: () => api<{ items: TeamMember[] }>('/users') });
  const entries = log.data?.pages.flatMap(({ items }) => items) ?? [];
  return (
    <>
      <PageHeader title={t.activity.title} />
      <p className="mb-5 max-w-prose text-sm text-muted">{t.activity.intro}</p>
      <Select
        aria-label={t.team.title}
        value={actorId}
        onChange={(event) => setActorId(event.target.value)}
        className="mb-4 sm:max-w-xs"
      >
        <option value="">{t.activity.everyone}</option>
        {team.data?.items.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </Select>
      <QueryState
        query={log}
        isEmpty={entries.length === 0}
        loading={<Skeleton className="h-64" />}
        empty={<EmptyState icon={History} title={t.activity.empty} hint={t.activity.emptyHint} />}
      />
      {entries.length > 0 && (
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
          {entries.map((entry) => (
            <Entry key={entry.id} entry={entry} />
          ))}
        </ul>
      )}
      {log.hasNextPage && (
        <Button
          variant="outline"
          className="mt-4"
          disabled={log.isFetchingNextPage}
          onClick={() => void log.fetchNextPage()}
        >
          {t.activity.more}
        </Button>
      )}
    </>
  );
}
