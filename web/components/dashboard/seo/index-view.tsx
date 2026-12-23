'use client';

import { useMutation } from '@tanstack/react-query';
import { Megaphone } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import { fill } from '@/lib/dashboard/content/i18n';
import type { IndexReport } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { toastError } from '../ui/error-toast';
import { PagePath, ReportFrame } from './report-frame';

function Announce() {
  const { t } = useDash();
  const word = (done: boolean) => (done ? t.seo.yes : t.seo.no);
  const announce = useMutation({
    mutationFn: () => api<{ google: boolean; indexNow: boolean }>('/seo/announce', { method: 'POST' }),
    onSuccess: ({ google, indexNow }) =>
      toast.success(fill(t.seo.announced, { google: word(google), indexNow: word(indexNow) })),
    onError: (error) => toastError(error, t.seo.errors, t.common.failed),
  });
  return (
    <Button variant="outline" disabled={announce.isPending} onClick={() => announce.mutate()}>
      <Megaphone size={16} aria-hidden="true" />
      {t.seo.announce}
    </Button>
  );
}

/** Which pages Google has taken in, and in its own words why it left the others out. */
export function IndexView() {
  const { t, locale } = useDash();
  const formatDate = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' });
  return (
    <ReportFrame<IndexReport> kind="index" extra={<Announce />}>
      {({ pages }) => {
        const missing = pages.filter((page) => page.verdict !== 'PASS');
        return (
          <>
            <p className="flex flex-wrap gap-x-6 gap-y-1">
              <span>
                <bdi className="text-2xl font-semibold text-primary">{pages.length - missing.length}</bdi>{' '}
                {t.seo.indexed}
              </span>
              <span>
                <bdi className="text-2xl font-semibold">{missing.length}</bdi> {t.seo.notIndexed}
              </span>
            </p>
            {missing.length === 0 ? (
              <p className="mt-4 text-sm">{t.seo.allIndexed}</p>
            ) : (
              <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface text-sm">
                {missing.map((page) => (
                  <li key={page.url} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
                    <span className="min-w-0 flex-1 basis-64">
                      <PagePath url={page.url} />
                    </span>
                    <bdi className="text-muted">{page.coverage || page.verdict}</bdi>
                    {page.lastCrawl && (
                      <span className="text-xs text-muted">
                        {t.seo.lastCrawl}: {formatDate.format(new Date(page.lastCrawl))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </>
        );
      }}
    </ReportFrame>
  );
}
