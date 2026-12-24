'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CircleCheck, Link2 } from 'lucide-react';
import { api } from '@/lib/dashboard/api';
import type { SeoConnection } from '@/lib/dashboard/content/types';
import { useCan } from '../me';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { toastError } from '../ui/error-toast';

/** Connecting the owner's Google account. The sign-in itself happens on Google's own page. */
export function ConnectView({ connection }: { connection: SeoConnection }) {
  const { t } = useDash();
  const mayConnect = useCan()({ write: 'seo/google' });
  const client = useQueryClient();
  const failed = (error: unknown) => toastError(error, t.seo.errors, t.common.failed);
  const connect = useMutation({
    mutationFn: () => api<{ url: string }>('/seo/google/start', { method: 'POST' }),
    onSuccess: ({ url }) => window.location.assign(url),
    onError: failed,
  });
  const disconnect = useMutation({
    mutationFn: () => api('/seo/google', { method: 'DELETE' }),
    onSuccess: () => client.invalidateQueries({ queryKey: ['seo'] }),
    onError: failed,
  });
  return (
    <section className="max-w-xl rounded-2xl border border-line bg-surface p-5 sm:p-6">
      {connection.connected && (
        <p className="mb-4 flex items-center gap-2 font-medium text-primary">
          <CircleCheck size={20} aria-hidden="true" />
          {t.seo.connected}
          <bdi className="text-sm font-normal text-muted">{connection.property}</bdi>
        </p>
      )}
      <p className="text-sm text-muted">{t.seo.connectHint}</p>
      {connection.missing.length > 0 && (
        <div className="mt-4 rounded-xl bg-gold/10 px-4 py-3 text-sm">
          <p>{t.seo.missing}</p>
          <ul className="mt-1" dir="ltr">
            {connection.missing.map((name) => (
              <li key={name}>
                <code>{name}</code>
              </li>
            ))}
          </ul>
        </div>
      )}
      {mayConnect ? (
        <div className="mt-5 flex flex-wrap gap-2">
          <Button disabled={connection.missing.length > 0 || connect.isPending} onClick={() => connect.mutate()}>
            <Link2 size={18} aria-hidden="true" />
            {t.seo.connect}
          </Button>
          {connection.connectedAt && (
            <Button variant="quiet" disabled={disconnect.isPending} onClick={() => disconnect.mutate()}>
              {t.seo.disconnect}
            </Button>
          )}
        </div>
      ) : (
        <p className="mt-5 rounded-xl bg-ink/5 px-4 py-3 text-sm">{t.account.ownerOnly}</p>
      )}
    </section>
  );
}
