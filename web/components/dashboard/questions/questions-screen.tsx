'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { MessageCircleQuestion, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import type { Page, VisitorQuestion } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Badge, Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';

type Filter = 'open' | 'answered' | 'all';

const QUERY: Record<Filter, string> = { open: '&answered=false', answered: '&answered=true', all: '' };

function QuestionRow({ item, onDelete }: { item: VisitorQuestion; onDelete: () => void }) {
  const { t, locale } = useDash();
  const when = new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en-GB', { day: 'numeric', month: 'short' });
  return (
    <li className="flex flex-wrap items-start gap-x-4 gap-y-2 px-4 py-4 sm:px-5">
      <div className="min-w-0 flex-1">
        <p className="font-medium leading-relaxed" dir="auto">
          {item.question}
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
          <Badge tone={item.answered ? 'primary' : 'gold'}>
            {item.answered ? t.questions.answered : t.questions.open}
          </Badge>
          <span>
            {t.questions.asked} {item.count}
          </span>
          <span>{when.format(new Date(item.lastAskedAt))}</span>
          <span dir="ltr">/{item.section}</span>
          {item.topPath && (
            <a href={item.topPath} target="_blank" rel="noreferrer" className="truncate underline" dir="ltr">
              {decodeURI(item.topPath)}
            </a>
          )}
        </p>
      </div>
      <Button size="sm" variant="quiet" className="hover:text-danger" onClick={onDelete} aria-label={t.common.delete}>
        <Trash2 size={16} aria-hidden="true" />
      </Button>
    </li>
  );
}

/**
 * What visitors asked the site's assistant, most asked first. The questions the site could not answer are the
 * list of pages and answers to write next.
 */
export function QuestionsScreen() {
  const { t } = useDash();
  const client = useQueryClient();
  const [filter, setFilter] = useState<Filter>('open');
  const questions = useQuery({
    queryKey: ['questions', filter],
    queryFn: () => api<Page<VisitorQuestion>>(`/questions?limit=100${QUERY[filter]}`),
  });
  const remove = useMutation({
    mutationFn: (id: string) => api(`/questions/${id}`, { method: 'DELETE' }),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['questions'] });
      toast.success(t.common.deleted);
    },
    onError: () => toast.error(t.common.failed),
  });
  const items = questions.data?.items ?? [];
  const options = (['open', 'answered', 'all'] as const).map((value) => ({
    value,
    label: value === 'all' ? t.common.all : t.questions[value],
  }));

  return (
    <>
      <PageHeader title={t.questions.title} />
      <p className="mb-4 max-w-prose text-sm text-muted">{t.questions.intro}</p>
      <div className="mb-5">
        <Chips options={options} value={filter} onChange={setFilter} label={t.questions.title} />
      </div>
      <QueryState
        query={questions}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={MessageCircleQuestion} title={t.questions.empty} hint={t.questions.emptyHint} />}
      />
      <ul
        hidden={items.length === 0}
        className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
      >
        {items.map((item) => (
          <QuestionRow key={item.id} item={item} onDelete={() => remove.mutate(item.id)} />
        ))}
      </ul>
    </>
  );
}
