'use client';

import { ExternalLink, FileText } from 'lucide-react';
import { useState } from 'react';
import type { ContentKind, ContentRow } from '@/lib/dashboard/content-rows';
import { useDash } from '../providers';
import { Badge, Chips, EmptyState, PageHeader } from '../ui/misc';

type Filter = ContentKind | 'all';
const FILTERS: readonly Filter[] = ['all', 'history', 'guide', 'itinerary'];

function Row({ row }: { row: ContentRow }) {
  const { t, locale } = useDash();
  const other = locale === 'ar' ? 'en' : 'ar';
  const title = row.titles[locale] ?? row.titles[other] ?? row.id;
  const topic = row.topics[locale] ?? row.topics[other];
  const tour = row.tours[locale] ?? row.tours[other];
  return (
    <li className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold">{title}</p>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
            <Badge tone="primary">{t.content.kinds[row.kind]}</Badge>
            {topic && <Badge tone="muted">{topic}</Badge>}
            {row.sources !== null && (
              <Badge tone={row.sources === 0 ? 'danger' : 'muted'}>
                {t.content.sources}: {row.sources}
              </Badge>
            )}
          </p>
        </div>
        <ul className="flex shrink-0 gap-2">
          {(['ar', 'en'] as const).map((section) => {
            const path = row.paths[section];
            return (
              <li key={section}>
                {path ? (
                  <a
                    href={path}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-line px-2.5 py-1 text-sm hover:border-primary"
                  >
                    {t.content.languages[section]}
                    <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                ) : (
                  <Badge tone="danger">
                    {t.content.languages[section]}: {t.content.missing}
                  </Badge>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      {tour && (
        <p className="mt-3 text-sm text-muted">
          {t.content.tour}: <span className="text-ink">{tour}</span>
        </p>
      )}
    </li>
  );
}

/** What the public site publishes to read and plan with, as one list. Editing these comes with the article editor. */
export function ContentScreen({ rows }: { rows: readonly ContentRow[] }) {
  const { t } = useDash();
  const [filter, setFilter] = useState<Filter>('all');
  const shown = rows.filter((row) => filter === 'all' || row.kind === filter);
  const count = (value: Filter) => rows.filter((row) => value === 'all' || row.kind === value).length;
  return (
    <>
      <PageHeader title={t.content.title} />
      <p className="mb-5 max-w-prose text-sm text-muted">{t.content.hint}</p>
      <Chips
        value={filter}
        onChange={setFilter}
        label={t.content.title}
        options={FILTERS.map((value) => ({
          value,
          label: `${value === 'all' ? t.content.all : t.content.kinds[value]} (${count(value)})`,
        }))}
      />
      {shown.length === 0 ? (
        <EmptyState icon={FileText} title={t.content.empty} hint={t.content.hint} />
      ) : (
        <ul className="mt-5 grid gap-3">
          {shown.map((row) => (
            <Row key={`${row.kind}:${row.id}`} row={row} />
          ))}
        </ul>
      )}
    </>
  );
}
