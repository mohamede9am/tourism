'use client';

import { RefreshCw, SearchX } from 'lucide-react';
import type { ReactNode } from 'react';
import { useDash } from '../providers';
import { Button, cn } from '../ui/button';
import { EmptyState, LoadError, Skeleton } from '../ui/misc';
import { useReport } from './use-report';

interface ReportFrameProps<T> {
  readonly kind: 'search' | 'index' | 'audit';
  /** Buttons that belong to this report only, beside "Update". */
  readonly extra?: ReactNode;
  readonly children: (report: T) => ReactNode;
}

type Report = ReturnType<typeof useReport>;

function Toolbar({ report, at, extra }: { report: Report; at: string | null; extra: ReactNode }) {
  const { t, locale } = useDash();
  const { run, running } = report;
  const formatDate = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <Button onClick={() => run.mutate()} disabled={running}>
        <RefreshCw size={16} aria-hidden="true" className={cn(running && 'animate-spin')} />
        {running ? t.seo.running : t.seo.update}
      </Button>
      {extra}
      {at && (
        <span className="text-sm text-muted">
          {t.seo.lastAt}: {formatDate.format(new Date(at))}
        </span>
      )}
    </div>
  );
}

function LastError({ code }: { code: string }) {
  const { t } = useDash();
  return (
    <p role="alert" className="mb-5 rounded-xl bg-danger/10 px-4 py-3 text-sm">
      {t.seo.errors[code as keyof typeof t.seo.errors] ?? t.seo.errors.failed}
    </p>
  );
}

/** What every report shares: when it was made, the button that makes a new one, and why the last try failed. */
export function ReportFrame<T extends { readonly at: string }>({ kind, extra, children }: ReportFrameProps<T>) {
  const { t } = useDash();
  const current = useReport<T>(kind);
  const { state, running } = current;
  if (state.isPending) return <Skeleton className="h-64" />;
  if (state.isError) return <LoadError onRetry={() => void state.refetch()} />;
  const { report, task } = state.data;
  return (
    <>
      <Toolbar report={current as Report} at={report?.at ?? null} extra={extra} />
      {task.error && !running && <LastError code={task.error} />}
      {report ? children(report) : <EmptyState icon={SearchX} title={t.seo.never} hint={t.seo.neverHint} />}
    </>
  );
}

/** A page's address as people read it: no host, Arabic letters as letters. */
export function PagePath({ url }: { url: string }) {
  let path = url;
  try {
    path = decodeURI(new URL(url).pathname);
  } catch {
    // Shown as it came: it is only a label.
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="break-all text-primary underline-offset-4 hover:underline"
    >
      <bdi dir="ltr">{path}</bdi>
    </a>
  );
}
