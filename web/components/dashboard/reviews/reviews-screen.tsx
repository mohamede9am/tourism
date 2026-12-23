'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Star, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import {
  REVIEW_STATUSES,
  type AdminReview,
  type CatalogTour,
  type Page,
  type ReviewStatus,
} from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Textarea } from '../ui/field';
import { Badge, Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { ImportForm, type ImportedReviewBody } from './import-form';

const TONE: Record<ReviewStatus, 'gold' | 'primary' | 'muted'> = {
  pending: 'gold',
  published: 'primary',
  hidden: 'muted',
};

interface RowProps {
  readonly review: AdminReview;
  readonly onPatch: (patch: { status?: ReviewStatus; reply?: string }) => void;
  readonly onDelete: () => void;
}

function ReviewRow({ review, onPatch, onDelete }: RowProps) {
  const { t } = useDash();
  const [reply, setReply] = useState(review.reply);
  const origin =
    review.source === 'verified' ? `${t.reviews.verified} ${review.bookingReference ?? ''}` : (review.sourceName ?? '');
  return (
    <li className="px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1 font-semibold tabular-nums">
          {review.rating}
          <Star size={16} className="fill-gold text-gold" aria-hidden="true" />
        </span>
        <span className="font-medium">
          <bdi>{review.authorName}</bdi>
        </span>
        <Badge tone={TONE[review.status]}>{t.reviews.statuses[review.status]}</Badge>
        <Badge>
          <bdi dir="ltr">{origin}</bdi>
        </Badge>
        <span className="text-xs text-muted" dir="ltr">
          {review.tourRef}
        </span>
      </div>
      <p className="mt-2 max-w-prose leading-relaxed" dir="auto">
        {review.text}
      </p>
      <div className="mt-3 max-w-prose">
        <Textarea
          className="min-h-16"
          value={reply}
          onChange={(event) => setReply(event.target.value)}
          placeholder={t.reviews.replyPlaceholder}
          maxLength={1000}
          aria-label={t.reviews.reply}
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {review.status !== 'published' && (
          <Button size="sm" onClick={() => onPatch({ status: 'published' })}>
            {t.reviews.publish}
          </Button>
        )}
        {review.status !== 'hidden' && (
          <Button size="sm" variant="outline" onClick={() => onPatch({ status: 'hidden' })}>
            {t.reviews.hide}
          </Button>
        )}
        <Button size="sm" variant="outline" disabled={reply === review.reply} onClick={() => onPatch({ reply })}>
          {t.reviews.saveReply}
        </Button>
        <Button size="sm" variant="quiet" className="hover:text-danger" onClick={onDelete} aria-label={t.common.delete}>
          <Trash2 size={16} aria-hidden="true" />
        </Button>
      </div>
    </li>
  );
}

type Filter = ReviewStatus | 'all';

/** What travellers wrote: read it, publish it, answer it. Hiding is for abuse and personal details only. */
export function ReviewsScreen() {
  const { t } = useDash();
  const client = useQueryClient();
  const [filter, setFilter] = useState<Filter>('pending');
  const [adding, setAdding] = useState(false);
  const query = filter === 'all' ? '' : `&status=${filter}`;
  const reviews = useQuery({
    queryKey: ['reviews', filter],
    queryFn: () => api<Page<AdminReview>>(`/reviews?limit=50${query}`),
  });
  const tours = useQuery({ queryKey: ['tours'], queryFn: () => api<Page<CatalogTour>>('/catalog/tours?limit=100') });
  const refresh = async (message: string) => {
    await client.invalidateQueries({ queryKey: ['reviews'] });
    toast.success(message);
  };
  const failed = () => toast.error(t.common.failed);
  const patch = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Record<string, unknown> }) =>
      api(`/reviews/${id}`, { method: 'PATCH', body }),
    onSuccess: () => refresh(t.common.saved),
    onError: failed,
  });
  const remove = useMutation({
    mutationFn: (id: string) => api(`/reviews/${id}`, { method: 'DELETE' }),
    onSuccess: () => refresh(t.common.deleted),
    onError: failed,
  });
  const add = useMutation({
    mutationFn: (body: ImportedReviewBody) => api('/reviews', { method: 'POST', body }),
    onSuccess: async () => {
      setAdding(false);
      await refresh(t.common.saved);
    },
    onError: failed,
  });
  const items = reviews.data?.items ?? [];
  const options = [...REVIEW_STATUSES, 'all' as const].map((value) => ({
    value,
    label: value === 'all' ? t.common.all : t.reviews.statuses[value],
  }));
  const addButton = (
    <Button onClick={() => setAdding(true)} disabled={(tours.data?.items.length ?? 0) === 0}>
      <Plus size={18} aria-hidden="true" />
      {t.reviews.import}
    </Button>
  );

  return (
    <>
      <PageHeader title={t.reviews.title} action={addButton} />
      <p className="mb-4 max-w-prose text-sm text-muted">{t.reviews.intro}</p>
      <div className="mb-5">
        <Chips options={options} value={filter} onChange={setFilter} label={t.reviews.title} />
      </div>
      <QueryState
        query={reviews}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={Star} title={t.reviews.empty} hint={t.reviews.emptyHint} />}
      />
      <ul
        hidden={items.length === 0}
        className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
      >
        {items.map((review) => (
          <ReviewRow
            key={review.id}
            review={review}
            onPatch={(body) => patch.mutate({ id: review.id, body })}
            onDelete={() => remove.mutate(review.id)}
          />
        ))}
      </ul>
      <Dialog open={adding} onClose={() => setAdding(false)} title={t.reviews.import} variant="sheet">
        <ImportForm
          tours={tours.data?.items ?? []}
          busy={add.isPending}
          onSubmit={(body) => add.mutate(body)}
          onCancel={() => setAdding(false)}
        />
      </Dialog>
    </>
  );
}
