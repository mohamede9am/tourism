'use client';

import type { ArticleIssue } from '@siyaha/seo-core';
import { CircleAlert, CircleCheck, Lightbulb } from 'lucide-react';
import { fill } from '@/lib/dashboard/content/i18n';
import { useDash } from '../providers';

interface IssuesPanelProps {
  readonly issues: readonly ArticleIssue[];
  /** The title of another article that already answers the same search, if one does. */
  readonly holder: string | undefined;
}

/** What the article still needs, read again with every letter typed. The API applies the same list when it saves. */
export function IssuesPanel({ issues, holder }: IssuesPanelProps) {
  const { t } = useDash();
  const sorted = [...issues].sort((a, b) => Number(b.level === 'error') - Number(a.level === 'error'));
  return (
    <aside className="rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:sticky lg:top-36">
      <h2 className="font-semibold">{t.editor.issues}</h2>
      {holder && (
        <p className="mt-3 rounded-xl bg-gold/10 px-3 py-2 text-sm">{fill(t.editor.holder, { title: holder })}</p>
      )}
      {sorted.length === 0 ? (
        <p className="mt-3 flex items-center gap-2 text-sm text-primary">
          <CircleCheck size={18} aria-hidden="true" />
          {t.editor.allGood}
        </p>
      ) : (
        <ul className="mt-3 space-y-2.5 text-sm">
          {sorted.map((issue) => {
            const must = issue.level === 'error';
            const Icon = must ? CircleAlert : Lightbulb;
            return (
              <li key={`${issue.code}${issue.section ?? ''}`} className="flex gap-2">
                <Icon
                  size={17}
                  className={`mt-0.5 shrink-0 ${must ? 'text-danger' : 'text-gold'}`}
                  aria-hidden="true"
                />
                <span>
                  <span className="sr-only">{must ? t.editor.mustFix : t.editor.better}: </span>
                  {fill(t.editor.checks[issue.code], { value: issue.value ?? '' })}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
