'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { formatUsd } from '@/lib/booking/dates';
import { profitBy, type Grouping, type ProfitRow } from '@/lib/dashboard/partner/profit';
import type { AccountTrip } from '@/lib/dashboard/partner/types';
import { useDash } from '../providers';
import { Chips } from '../ui/misc';

const GROUPINGS: readonly Grouping[] = ['tour', 'level', 'source'];

interface Part {
  readonly name: string;
  readonly minor: number;
  readonly tone: string;
}

/** A sale cut into who keeps what. The amounts are written beside the bar, so its colours are never the only way. */
function SplitBar({ parts, share }: { parts: readonly Part[]; share: number }) {
  const total = parts.reduce((sum, { minor }) => sum + Math.max(minor, 0), 0) || 1;
  return (
    <div aria-hidden="true" className="mt-2 flex h-3 gap-0.5" style={{ width: `${Math.max(share * 100, 6)}%` }}>
      {parts
        .filter(({ minor }) => minor > 0)
        .map(({ name, minor, tone }) => (
          <motion.span
            key={name}
            className={`h-full rounded-sm ${tone}`}
            initial={{ width: 0 }}
            animate={{ width: `${(minor / total) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
    </div>
  );
}

function Row({ row, most }: { row: ProfitRow; most: number }) {
  const { t, locale } = useDash();
  const words = t.partner.profit;
  const percent = new Intl.NumberFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en', { style: 'percent' });
  const parts: readonly Part[] = [
    { name: t.partner.left, minor: row.leftMinor, tone: 'bg-primary' },
    { name: t.partner.cost, minor: row.netMinor, tone: 'bg-ink/25' },
    { name: words.platform, minor: row.commissionMinor, tone: 'bg-gold' },
  ];
  return (
    <li className="py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="font-medium">
          <bdi>{row.label}</bdi>{' '}
          <span className="text-sm font-normal text-muted">
            {words.trips.replace('{count}', String(row.trips)).replace('{guests}', String(row.guests))}
          </span>
        </p>
        <p className={`text-lg font-semibold tabular-nums ${row.leftMinor < 0 ? 'text-danger' : ''}`}>
          <bdi dir="ltr">{formatUsd(row.leftMinor)}</bdi>{' '}
          {row.soldMinor > 0 && (
            <span className="text-sm font-normal text-muted">{percent.format(row.leftMinor / row.soldMinor)}</span>
          )}
        </p>
      </div>
      <SplitBar parts={parts} share={most > 0 ? row.soldMinor / most : 0} />
      <dl className="mt-2 flex flex-wrap gap-x-5 text-sm text-muted">
        {parts.map(({ name, minor, tone }) => (
          <div key={name} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-sm ${tone}`} />
            <dt>{name}</dt>
            <dd className="tabular-nums">
              <bdi dir="ltr">{formatUsd(minor)}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

/** Where the month's money came from and who kept it: by tour, by level, or by where the customer came from. */
export function ProfitSection({ trips }: { trips: readonly AccountTrip[] }) {
  const { t, locale } = useDash();
  const [by, setBy] = useState<Grouping>('tour');
  const words = t.partner.profit;
  const rows = profitBy(trips, by, { locale, noLevel: words.noLevel, sources: t.calendar.sources });
  if (rows.length === 0) return null;
  const most = Math.max(...rows.map(({ soldMinor }) => soldMinor));
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-semibold">{words.title}</h2>
      <Chips
        label={words.title}
        value={by}
        onChange={setBy}
        options={GROUPINGS.map((value) => ({ value, label: words.by[value] }))}
      />
      <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-surface px-5">
        {rows.map((row) => (
          <Row key={row.key} row={row} most={most} />
        ))}
      </ul>
    </section>
  );
}
