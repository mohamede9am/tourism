'use client';

import { ChevronLeft, ChevronRight, FileSpreadsheet } from 'lucide-react';
import { useState } from 'react';
import { addMonths, cairoToday, formatMonth, formatUsd, monthOf } from '@/lib/booking/dates';
import { downloadCsv } from '@/lib/dashboard/csv';
import { statementCsv } from '@/lib/dashboard/partner/statement';
import type { MonthAccount } from '@/lib/dashboard/partner/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { IconButton } from '../ui/icon-button';
import { LoadError, PageHeader, Skeleton } from '../ui/misc';
import { MarginsSection } from './margins-section';
import { PayoutsSection } from './payouts-section';
import { ProfitSection } from './profit-section';
import { RatesSection } from './rates-section';
import { TripsSection } from './trips-section';
import { useMonth } from './use-partner';

/** The four figures of the month. What is still to pay leads, since it is what the owner came to see. */
function Totals({ totals }: { totals: MonthAccount['totals'] }) {
  const { t } = useDash();
  const over = totals.dueMinor < 0;
  const facts = [
    [over ? t.partner.over : t.partner.due, Math.abs(totals.dueMinor), ''],
    [t.partner.net, totals.netMinor, ''],
    [t.partner.paid, totals.paidMinor, ''],
    [t.partner.left, totals.leftMinor, t.partner.leftHint],
  ] as const;
  return (
    <>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {facts.map(([name, minor, hint]) => (
          <div key={name} className="bg-surface p-4 sm:p-5">
            <dt className="text-sm text-muted">{name}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums">
              <bdi dir="ltr">{formatUsd(minor)}</bdi>
            </dd>
            {hint && <dd className="mt-0.5 text-xs text-muted">{hint}</dd>}
          </div>
        ))}
      </dl>
      {totals.incomplete > 0 && (
        <p role="status" className="mt-3 rounded-xl bg-gold/15 px-4 py-3 text-sm">
          {t.partner.incomplete.replace('{count}', String(totals.incomplete))}
        </p>
      )}
    </>
  );
}

function MonthPicker({ month, onChange }: { month: string; onChange: (month: string) => void }) {
  const { t, locale, dir } = useDash();
  const [Back, Forward] = dir === 'rtl' ? [ChevronRight, ChevronLeft] : [ChevronLeft, ChevronRight];
  return (
    <div className="flex items-center gap-1">
      <IconButton icon={Back} label={t.partner.previous} onClick={() => onChange(addMonths(month, -1))} />
      <p aria-live="polite" className="min-w-36 text-center font-semibold">
        {formatMonth(month, locale)}
      </p>
      <IconButton icon={Forward} label={t.partner.next} onClick={() => onChange(addMonths(month, 1))} />
    </div>
  );
}

/** What each month owes the partner, trip by trip, and what was paid. Below it, the prices it is worked out from. */
export function PartnerScreen() {
  const { t } = useDash();
  const [month, setMonth] = useState(() => monthOf(cairoToday()));
  const name = month.slice(0, 7);
  const account = useMonth(name);
  const words = { columns: t.partner.columns, total: t.partner.net, paid: t.partner.paid, due: t.partner.due };
  const { data } = account;
  return (
    <>
      <PageHeader title={t.partner.title} />
      <p className="-mt-3 mb-5 max-w-prose text-sm text-muted">{t.partner.intro}</p>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <MonthPicker month={month} onChange={setMonth} />
        <Button
          variant="outline"
          title={t.partner.statementHint}
          disabled={!data?.trips.length}
          onClick={() => data && downloadCsv(`partner-${name}.csv`, statementCsv(data, words))}
        >
          <FileSpreadsheet size={16} aria-hidden="true" />
          {t.partner.statement}
        </Button>
      </div>
      {account.isPending && <Skeleton className="h-64" />}
      {account.isError && <LoadError onRetry={() => void account.refetch()} />}
      {data && (
        <>
          <Totals totals={data.totals} />
          <ProfitSection trips={data.trips} />
          <TripsSection trips={data.trips} />
          <PayoutsSection account={data} />
        </>
      )}
      <RatesSection />
      <MarginsSection />
    </>
  );
}
