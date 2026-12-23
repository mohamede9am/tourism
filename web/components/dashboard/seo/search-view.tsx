'use client';

import { Pencil } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { fill } from '@/lib/dashboard/content/i18n';
import type { Opportunity, SearchReport, Totals } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Badge, Chips } from '../ui/misc';
import { ReportFrame } from './report-frame';

const count = new Intl.NumberFormat('en-US');
const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });
const one = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

/** The change since the period before. For a position, down is up: third is better than eighth. */
function Change({ now, before, lowerIsBetter = false }: { now: number; before: number; lowerIsBetter?: boolean }) {
  if (before === 0 || now === before) return null;
  const change = (now - before) / before;
  const better = change > 0 !== lowerIsBetter;
  return (
    <bdi className={`text-sm ${better ? 'text-primary' : 'text-danger'}`} dir="ltr">
      {change > 0 ? '+' : ''}
      {percent.format(change)}
    </bdi>
  );
}

function Numbers({ current, previous }: { current: Totals; previous: Totals }) {
  const { t } = useDash();
  const cells = [
    { name: 'clicks', text: count.format(current.clicks) },
    { name: 'impressions', text: count.format(current.impressions) },
    { name: 'ctr', text: percent.format(current.ctr) },
    { name: 'position', text: one.format(current.position) },
  ] as const;
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {cells.map(({ name, text }) => (
        <div key={name} className="bg-surface p-4">
          <dt className="text-sm text-muted">{t.seo[name]}</dt>
          <dd className="mt-1 flex flex-wrap items-baseline gap-2">
            <bdi className="text-2xl font-semibold">{text}</bdi>
            <Change now={current[name]} before={previous[name]} lowerIsBetter={name === 'position'} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Clicks for each day as thin bars. Time runs left to right in both languages, as dates on a chart do. */
function Days({ days }: { days: SearchReport['days'] }) {
  const { t, locale } = useDash();
  const top = Math.max(1, ...days.map((day) => day.clicks));
  const formatDate = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' });
  const [first, last] = [days[0], days.at(-1)];
  if (!first || !last) return null;
  return (
    <figure className="mt-4 rounded-2xl border border-line bg-surface p-4">
      <figcaption className="text-sm text-muted">{t.seo.chart}</figcaption>
      <div className="mt-3 flex h-28 items-end gap-0.5" dir="ltr">
        {days.map((day) => (
          <span
            key={day.date}
            title={`${formatDate.format(new Date(day.date))}: ${day.clicks}`}
            className="min-h-0.5 flex-1 rounded-t bg-primary/70 transition-colors hover:bg-primary"
            style={{ height: `${(day.clicks / top) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted" dir="ltr">
        <span>{formatDate.format(new Date(first.date))}</span>
        <span>{formatDate.format(new Date(last.date))}</span>
      </div>
    </figure>
  );
}

const TONES = { create: 'primary', refresh: 'gold', improve: 'gold', monitor: 'muted' } as const;
type Filter = 'all' | 'create' | 'refresh' | 'improve';
const FILTERS: readonly Filter[] = ['all', 'create', 'refresh', 'improve'];
const PAGE = 50;

function OpportunityRow({ item }: { item: Opportunity }) {
  const { t } = useDash();
  const action = item.articleId
    ? { href: `/dashboard/content/${item.articleId}`, label: t.seo.openArticle }
    : { href: `/dashboard/content?subject=${encodeURIComponent(item.query)}`, label: t.seo.write };
  const useful = item.advice.recommendation === 'create' || item.articleId !== undefined;
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5">
      <span className="min-w-0 flex-1 basis-64">
        <bdi className="block font-medium">{item.query}</bdi>
        <span className="block text-xs text-muted">
          {fill(t.seo.reasons[item.advice.reason], {
            position: one.format(Number(item.advice.values['position'] ?? 0)),
            path: String(item.advice.values['path'] ?? ''),
          })}
        </span>
      </span>
      <span className="text-xs text-muted">
        {t.seo.impressions} <bdi>{count.format(item.metrics.impressions)}</bdi> · {t.seo.clicks}{' '}
        <bdi>{count.format(item.metrics.clicks)}</bdi>
      </span>
      <Badge tone={TONES[item.advice.recommendation]}>{t.seo.advices[item.advice.recommendation]}</Badge>
      <span className="text-sm" title={t.seo.score}>
        <span className="sr-only">{t.seo.score} </span>
        <bdi className="font-semibold">{item.score}</bdi>
      </span>
      {useful && (
        <Link href={action.href} className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
          <Pencil size={14} aria-hidden="true" />
          {action.label}
        </Link>
      )}
    </li>
  );
}

function Opportunities({ items }: { items: readonly Opportunity[] }) {
  const { t } = useDash();
  const [filter, setFilter] = useState<Filter>('all');
  const shown = items.filter((item) => filter === 'all' || item.advice.recommendation === filter);
  return (
    <section className="mt-8">
      <Chips
        label={t.seo.advice}
        value={filter}
        onChange={setFilter}
        options={FILTERS.map((value) => ({ value, label: t.seo.filters[value] }))}
      />
      <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {shown.slice(0, PAGE).map((item) => (
          <OpportunityRow key={item.query} item={item} />
        ))}
      </ul>
    </section>
  );
}

/** How the site does in Google and what to write next, from the site's own searches. */
export function SearchView() {
  const { t } = useDash();
  return (
    <ReportFrame<SearchReport> kind="search">
      {(report) => (
        <>
          <Numbers current={report.current} previous={report.previous} />
          <p className="mt-2 text-xs text-muted">{t.seo.period}</p>
          <Days days={report.days} />
          <Opportunities items={report.opportunities} />
        </>
      )}
    </ReportFrame>
  );
}
