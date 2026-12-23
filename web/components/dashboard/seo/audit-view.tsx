'use client';

import type { Issue } from '@siyaha/seo-core';
import { fill } from '@/lib/dashboard/content/i18n';
import type { AuditReport } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Badge } from '../ui/misc';
import { PagePath, ReportFrame } from './report-frame';

const isBad = (issues: readonly Issue[]): boolean => issues.some((issue) => issue.level === 'error');

/** What a search engine trips over on our own pages, the pages with real errors first. */
export function AuditView() {
  const { t } = useDash();
  return (
    <ReportFrame<AuditReport> kind="audit">
      {({ pages, closed, found }) => {
        const bad = found.filter((page) => isBad(page.issues)).length;
        const numbers = [
          { value: pages, label: t.seo.pagesChecked },
          { value: bad, label: t.seo.withErrors },
          { value: found.length - bad, label: t.seo.withWarnings },
        ];
        return (
          <>
            {closed && <p className="mb-4 rounded-xl bg-gold/10 px-4 py-3 text-sm">{t.seo.closed}</p>}
            <p className="flex flex-wrap gap-x-6 gap-y-1">
              {numbers.map(({ value, label }) => (
                <span key={label}>
                  <bdi className="text-2xl font-semibold">{value}</bdi> {label}
                </span>
              ))}
            </p>
            {found.length === 0 ? (
              <p className="mt-4 text-sm">{t.seo.clean}</p>
            ) : (
              <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface text-sm">
                {found.map((page) => (
                  <li key={page.url} className="px-4 py-3">
                    <PagePath url={page.url} />
                    <span className="mt-2 flex flex-wrap gap-2">
                      {page.issues.map((issue, index) => (
                        <Badge key={`${issue.code}${index}`} tone={issue.level === 'error' ? 'danger' : 'gold'}>
                          {fill(t.seo.checks[issue.code], { value: issue.value ?? '' })}
                        </Badge>
                      ))}
                    </span>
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
