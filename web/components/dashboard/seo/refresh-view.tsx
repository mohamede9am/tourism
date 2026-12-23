'use client';

import { fill } from '@/lib/dashboard/content/i18n';
import type { SearchReport } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Badge } from '../ui/misc';
import { PagePath, ReportFrame } from './report-frame';

const BOX = 'mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface text-sm';

function Decaying({ pages }: { pages: SearchReport['decaying'] }) {
  const { t } = useDash();
  return (
    <section>
      <h2 className="text-lg font-semibold">{t.seo.decaying}</h2>
      <p className="text-sm text-muted">{t.seo.decayingHint}</p>
      {pages.length === 0 ? (
        <p className="mt-3 text-sm">{t.seo.noneDecaying}</p>
      ) : (
        <ul className={BOX}>
          {pages.map((page) => (
            <li key={page.url} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
              <span className="min-w-0 flex-1 basis-64">
                <PagePath url={page.url} />
                <span className="block text-xs text-muted">
                  {t.seo.topQuery}: <bdi>{page.topQuery}</bdi>
                </span>
              </span>
              <span className="text-muted">{fill(t.seo.wasNow, { before: page.before, after: page.after })}</span>
              <Badge tone="danger">
                <bdi dir="ltr">{page.dropPercent}%</bdi>
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Competing({ groups }: { groups: SearchReport['competing'] }) {
  const { t } = useDash();
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">{t.seo.competing}</h2>
      <p className="text-sm text-muted">{t.seo.competingHint}</p>
      {groups.length === 0 ? (
        <p className="mt-3 text-sm">{t.seo.noneCompeting}</p>
      ) : (
        <ul className={BOX}>
          {groups.map((group) => (
            <li key={group.query} className="px-4 py-3">
              <bdi className="font-medium">{group.query}</bdi>
              <ul className="mt-1 space-y-1">
                {group.pages.map((page, index) => (
                  <li key={page.url} className="flex flex-wrap items-center gap-3">
                    <PagePath url={page.url} />
                    <span className="text-xs text-muted">
                      {t.seo.clicks} <bdi>{page.clicks}</bdi>
                    </span>
                    {index === 0 && <Badge tone="primary">{t.seo.keep}</Badge>}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function RefreshView() {
  return (
    <ReportFrame<SearchReport> kind="search">
      {(report) => (
        <>
          <Decaying pages={report.decaying} />
          <Competing groups={report.competing} />
        </>
      )}
    </ReportFrame>
  );
}
