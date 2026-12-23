'use client';

import { useQuery } from '@tanstack/react-query';
import { Link2 } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { api } from '@/lib/dashboard/api';
import type { SeoConnection } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { AuditView } from './audit-view';
import { ConnectView } from './connect-view';
import { IndexView } from './index-view';
import { RefreshView } from './refresh-view';
import { SearchView } from './search-view';

type Tab = 'search' | 'refresh' | 'index' | 'audit' | 'connect';
const TABS: readonly Tab[] = ['search', 'refresh', 'index', 'audit', 'connect'];
/** These three read Google's data; the page audit reads only our own pages and works from the first day. */
const NEEDS_GOOGLE: readonly Tab[] = ['search', 'refresh', 'index'];

const VIEWS: Readonly<Record<Exclude<Tab, 'connect'>, () => ReactNode>> = {
  search: () => <SearchView />,
  refresh: () => <RefreshView />,
  index: () => <IndexView />,
  audit: () => <AuditView />,
};

export function SeoScreen() {
  const { t } = useDash();
  const [tab, setTab] = useState<Tab>('search');
  const connection = useQuery({
    queryKey: ['seo', 'connection'],
    queryFn: () => api<SeoConnection>('/seo/connection'),
  });
  const { data } = connection;
  const locked = data && !data.connected && NEEDS_GOOGLE.includes(tab);
  return (
    <>
      <PageHeader title={t.seo.title} />
      <div className="mb-6">
        <Chips
          label={t.seo.title}
          value={tab}
          onChange={setTab}
          options={TABS.map((value) => ({ value, label: t.seo.tabs[value] }))}
        />
      </div>
      <QueryState query={connection} isEmpty={false} loading={<Skeleton className="h-64" />} empty={null} />
      {locked && (
        <EmptyState
          icon={Link2}
          title={t.seo.notConnected}
          hint={t.seo.connectHint}
          action={<Button onClick={() => setTab('connect')}>{t.seo.goConnect}</Button>}
        />
      )}
      {data && !locked && (tab === 'connect' ? <ConnectView connection={data} /> : VIEWS[tab]())}
    </>
  );
}
