'use client';

import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Download, FileText, Plus, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useDeferredValue, useState } from 'react';
import { toast } from 'sonner';
import { api, query } from '@/lib/dashboard/api';
import { fill } from '@/lib/dashboard/content/i18n';
import {
  ARTICLE_STATUSES,
  type ArticleRow,
  type ArticleStatus,
  type EditorOptions,
} from '@/lib/dashboard/content/types';
import type { Page } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Input } from '../ui/field';
import { Badge, Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { NewArticle } from './new-article';
import { WriterDialog } from './writer-dialog';
import { WriterJobs } from './writer-jobs';

const TONES = { draft: 'gold', published: 'primary', archived: 'muted' } as const;
type Filter = ArticleStatus | 'all';
const FILTERS: readonly Filter[] = ['all', ...ARTICLE_STATUSES];

function Row({ row, tourName }: { row: ArticleRow; tourName: string | undefined }) {
  const { t, locale } = useDash();
  const title = row.texts[locale]?.title ?? Object.values(row.texts)[0]?.title ?? row.ref;
  const due = row.reviewAt !== '' && row.reviewAt <= new Date().toISOString().slice(0, 10);
  return (
    <li>
      <Link
        href={`/dashboard/content/${row.id}`}
        className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 transition-colors hover:bg-ink/[0.03] sm:px-5"
      >
        <span className="min-w-0 flex-1 basis-64">
          <span className="block truncate font-medium">{title}</span>
          <span className="block truncate text-xs text-muted">
            {t.content.kinds[row.kind]} · {tourName ?? t.content.noTour}
          </span>
        </span>
        {due && <Badge tone="danger">{t.content.review}</Badge>}
        <span className="flex gap-1.5">
          {(Object.keys(row.texts) as (keyof typeof row.texts)[]).map((section) => (
            <Badge key={section} tone="muted">
              {t.content.sections[section]}
            </Badge>
          ))}
        </span>
        <Badge tone={TONES[row.status]}>{t.content.statuses[row.status]}</Badge>
      </Link>
    </li>
  );
}

interface ImportResult {
  readonly created: number;
  readonly skipped: number;
  readonly stoppedAt?: string;
}

/** Copies what the site already publishes into the catalogue, once, so all of it can be edited here. */
const useImport = () => {
  const { t } = useDash();
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (): Promise<ImportResult> => {
      const response = await fetch('/dashboard/api/import', { method: 'POST' });
      if (!response.ok) throw new Error('import');
      return (await response.json()) as ImportResult;
    },
    onSuccess: async (result) => {
      await client.invalidateQueries();
      if (result.stoppedAt) toast.error(fill(t.content.importFailed, { name: result.stoppedAt }));
      else toast.success(fill(t.content.imported, { created: result.created, skipped: result.skipped }));
    },
    onError: () => toast.error(t.common.failed),
  });
};

export function ArticleList({ options }: { options: EditorOptions }) {
  const { t } = useDash();
  const params = useSearchParams();
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState<'new' | 'ai' | null>(params.get('subject') ? 'ai' : null);
  const words = useDeferredValue(search.trim());
  const bringIn = useImport();
  const address = `/content/articles${query({ limit: 100, status: filter === 'all' ? undefined : filter, search: words })}`;
  const list = useQuery({
    queryKey: ['articles', filter, words],
    queryFn: () => api<Page<ArticleRow>>(address),
    placeholderData: keepPreviousData,
  });
  const items = list.data?.items ?? [];
  const importButton = (
    <Button variant="outline" onClick={() => bringIn.mutate()} disabled={bringIn.isPending}>
      <Download size={18} aria-hidden="true" />
      {bringIn.isPending ? t.content.importing : t.content.import}
    </Button>
  );
  return (
    <>
      <PageHeader
        title={t.content.title}
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setOpen('ai')}>
              <Sparkles size={18} aria-hidden="true" />
              {t.content.withAi}
            </Button>
            <Button onClick={() => setOpen('new')}>
              <Plus size={18} aria-hidden="true" />
              {t.content.new}
            </Button>
          </div>
        }
      />
      <WriterJobs />
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <Input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t.content.search}
          aria-label={t.content.search}
          className="sm:max-w-xs"
        />
        <Chips
          label={t.content.title}
          value={filter}
          onChange={setFilter}
          options={FILTERS.map((value) => ({
            value,
            label: value === 'all' ? t.common.all : t.content.statuses[value],
          }))}
        />
      </div>
      <QueryState
        query={list}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-64" />}
        empty={<EmptyState icon={FileText} title={t.content.empty} hint={t.content.emptyHint} action={importButton} />}
      />
      {items.length > 0 && (
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
          {items.map((row) => (
            <Row key={row.id} row={row} tourName={options.tours.find((tour) => tour.id === row.primaryTourId)?.name} />
          ))}
        </ul>
      )}
      <NewArticle open={open === 'new'} onClose={() => setOpen(null)} />
      <WriterDialog
        open={open === 'ai'}
        onClose={() => setOpen(null)}
        options={options}
        subject={params.get('subject') ?? ''}
      />
    </>
  );
}
