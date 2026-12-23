'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Rocket } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import { fill } from '@/lib/dashboard/content/i18n';
import type { PublishingState } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { toastError } from '../ui/error-toast';

type Kind = keyof PublishingState['changes'];

/** One press puts everything approved on the site. The number on it says how much is waiting. */
export function PublishButton() {
  const { t, locale } = useDash();
  const client = useQueryClient();
  const [open, setOpen] = useState(false);
  const { data } = useQuery({
    queryKey: ['publishing'],
    queryFn: () => api<PublishingState>('/publishing'),
    refetchOnWindowFocus: true,
  });
  const publish = useMutation({
    mutationFn: () => api<PublishingState>('/publishing', { method: 'POST' }),
    onSuccess: (state) => {
      client.setQueryData(['publishing'], state);
      setOpen(false);
      toast.success(t.publishing.started);
    },
    onError: (error) => toastError(error, t.publishing.errors, t.common.failed),
  });
  if (!data) return null;
  const waiting = (Object.entries(data.changes) as [Kind, number][]).filter(([, count]) => count > 0);
  const total = waiting.reduce((sum, [, count]) => sum + count, 0);
  const formatDate = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <>
      <Button variant="outline" size="md" onClick={() => setOpen(true)}>
        <Rocket size={16} aria-hidden="true" />
        <span className="max-sm:sr-only">{t.publishing.button}</span>
        {total > 0 && (
          <bdi className="min-w-5 rounded-full bg-primary px-1.5 text-center text-xs leading-5 text-surface">
            {total}
          </bdi>
        )}
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} title={t.publishing.title} description={t.publishing.explain}>
        <p className="font-medium">{total > 0 ? fill(t.publishing.waiting, { count: total }) : t.publishing.nothing}</p>
        <ul className="mt-2 space-y-1 text-sm">
          {waiting.map(([kind, count]) => (
            <li key={kind}>
              {t.publishing.kinds[kind]}: <bdi>{count}</bdi>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">
          {t.publishing.last}:{' '}
          {data.lastPublishedAt ? formatDate.format(new Date(data.lastPublishedAt)) : t.publishing.never}
        </p>
        {!data.configured && (
          <p className="mt-4 rounded-xl bg-gold/10 px-4 py-3 text-sm">
            {t.publishing.errors.publishing_not_configured}
          </p>
        )}
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="quiet" onClick={() => setOpen(false)}>
            {t.common.cancel}
          </Button>
          <Button disabled={!data.configured || publish.isPending} onClick={() => publish.mutate()}>
            {t.publishing.confirm}
          </Button>
        </div>
      </Dialog>
    </>
  );
}
