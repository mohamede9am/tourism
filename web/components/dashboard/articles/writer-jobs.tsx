'use client';

import { useQueryClient } from '@tanstack/react-query';
import { TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';
import { fill } from '@/lib/dashboard/content/i18n';
import type { WritingJob } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Badge } from '../ui/misc';
import { useWriterState } from './use-writer';

const TONES = { queued: 'muted', running: 'gold', done: 'primary', failed: 'danger' } as const;

function Job({ job }: { job: WritingJob }) {
  const { t } = useDash();
  const step = job.step && fill(t.writer.steps[job.step.name], { count: job.step.count });
  const error = job.error && (t.writer.errors[job.error as keyof typeof t.writer.errors] ?? t.writer.errors.failed);
  return (
    <li className="px-4 py-3 sm:px-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Badge tone={TONES[job.status]}>{t.writer.statuses[job.status]}</Badge>
        <span className="min-w-0 flex-1 basis-48 truncate text-sm font-medium">{job.title}</span>
        {job.articleId && (
          <Link
            href={`/dashboard/content/${job.articleId}`}
            className="text-sm text-primary underline-offset-4 hover:underline"
          >
            {t.writer.open}
          </Link>
        )}
      </div>
      {(error || (step && job.status === 'running')) && (
        <p className="mt-1 text-sm text-muted" aria-live="polite">
          {error || step}
        </p>
      )}
      {job.warnings.length > 0 && (
        <ul className="mt-2 space-y-1 text-sm">
          {job.warnings.map((warning) => (
            <li key={`${warning.where}${warning.value}`} className="flex gap-2">
              <TriangleAlert size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              {fill(t.writer.warnings[warning.code], { value: warning.value, where: warning.where })}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** What is being written and what was written lately. Nothing is shown until the writer has been used. */
export function WriterJobs() {
  const { t } = useDash();
  const client = useQueryClient();
  const { data } = useWriterState();
  const finished = data?.jobs.filter((job) => job.status === 'done').length ?? 0;
  useEffect(() => {
    // A finished job made or changed an article: the list and the open editor read it again.
    if (finished > 0) void client.invalidateQueries({ queryKey: ['articles'] });
  }, [finished, client]);
  if (!data || data.jobs.length === 0) return null;
  return (
    <section className="mb-6">
      <h2 className="mb-2 text-sm font-medium text-muted">{t.writer.jobs}</h2>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {data.jobs.slice(0, 5).map((job) => (
          <Job key={job.id} job={job} />
        ))}
      </ul>
    </section>
  );
}
