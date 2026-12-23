'use client';

import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Route, Trash2 } from 'lucide-react';
import { useDeferredValue, useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { api, query } from '@/lib/dashboard/api';
import type { Redirect } from '@/lib/dashboard/content/types';
import type { Page } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { toastError } from '../ui/error-toast';
import { Field, Input } from '../ui/field';
import { IconButton } from '../ui/icon-button';
import { Badge, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { useResourceMutations } from '../use-resource';

function AddRedirect() {
  const { t } = useDash();
  const client = useQueryClient();
  const [pair, setPair] = useState({ from: '', to: '' });
  const add = useMutation({
    mutationFn: () => api('/redirects', { method: 'POST', body: pair }),
    onSuccess: async () => {
      setPair({ from: '', to: '' });
      await client.invalidateQueries({ queryKey: ['redirects'] });
      toast.success(t.common.saved);
    },
    onError: (error) => toastError(error, t.redirects.errors, t.common.failed),
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    add.mutate();
  };
  return (
    <form
      onSubmit={submit}
      className="mb-6 grid items-end gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-[1fr_1fr_auto]"
    >
      <Field label={t.redirects.from}>
        <Input
          dir="ltr"
          required
          value={pair.from}
          placeholder="/en/history/old-name"
          onChange={(event) => setPair({ ...pair, from: event.target.value })}
        />
      </Field>
      <Field label={t.redirects.to}>
        <Input
          dir="ltr"
          required
          value={pair.to}
          placeholder="/en/history/new-name"
          onChange={(event) => setPair({ ...pair, to: event.target.value })}
        />
      </Field>
      <Button type="submit" disabled={add.isPending}>
        {t.redirects.add}
      </Button>
    </form>
  );
}

export function RedirectsScreen() {
  const { t, dir } = useDash();
  const [search, setSearch] = useState('');
  const words = useDeferredValue(search.trim());
  const list = useQuery({
    queryKey: ['redirects', words],
    queryFn: () => api<Page<Redirect>>(`/redirects${query({ limit: 100, search: words })}`),
    placeholderData: keepPreviousData,
  });
  const { remove } = useResourceMutations('/redirects', 'redirects');
  const items = list.data?.items ?? [];
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  return (
    <>
      <PageHeader title={t.redirects.title} />
      <p className="mb-5 max-w-prose text-sm text-muted">{t.redirects.intro}</p>
      <AddRedirect />
      <Input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder={t.redirects.search}
        aria-label={t.redirects.search}
        className="mb-4 sm:max-w-xs"
      />
      <QueryState
        query={list}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={Route} title={t.redirects.empty} hint={t.redirects.emptyHint} />}
      />
      {items.length > 0 && (
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 px-4 py-3 text-sm sm:px-5">
              <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
                <bdi className="break-all text-muted line-through decoration-muted/50">{item.from}</bdi>
                <Arrow size={16} className="shrink-0 text-muted" aria-hidden="true" />
                <bdi className="break-all">{item.to}</bdi>
              </span>
              <Badge tone="muted">{t.redirects.reasons[item.reason]}</Badge>
              <IconButton icon={Trash2} label={t.common.delete} danger onClick={() => remove.mutate(item.id)} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
