'use client';

import { HandCoins, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { formatUsd } from '@/lib/booking/dates';
import type { PartnerRate } from '@/lib/dashboard/partner/types';
import { formatDay } from '../calendar/dates';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { IconButton } from '../ui/icon-button';
import { EmptyState, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { RateForm } from './rate-form';
import { usePartnerChange, useRates } from './use-partner';

function RateCard({ rate, onEdit, onRemove }: { rate: PartnerRate; onEdit: () => void; onRemove: () => void }) {
  const { t, locale } = useDash();
  return (
    <li className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{rate.itemTitle}</p>
          <p className="mt-0.5 text-sm text-muted">
            {t.partner.from.replace('{date}', formatDay(rate.startsOn, locale))}
          </p>
        </div>
        <IconButton icon={Pencil} label={`${t.common.edit}: ${rate.itemTitle}`} onClick={onEdit} />
        <IconButton icon={Trash2} label={`${t.common.delete}: ${rate.itemTitle}`} onClick={onRemove} />
      </div>
      <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-3">
        {rate.tiers.map(({ upTo, perPersonMinor }) => (
          <div key={upTo}>
            <dt className="text-xs text-muted">{t.partner.tier.replace('{count}', String(upTo))}</dt>
            <dd className="font-semibold tabular-nums">
              <bdi dir="ltr">{formatUsd(perPersonMinor)}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

/** The partner's price list: what each trip costs us by party size, and from which day. */
export function RatesSection() {
  const { t } = useDash();
  const [open, setOpen] = useState<PartnerRate | 'new' | null>(null);
  const rates = useRates();
  const change = usePartnerChange(() => setOpen(null));
  const items = rates.data?.items ?? [];
  const remove = (id: string) => {
    if (window.confirm(t.partner.removeRate)) change.mutate({ what: 'removeRate', id });
  };
  return (
    <section className="mt-10">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">{t.partner.rates}</h2>
        <Button onClick={() => setOpen('new')}>
          <Plus size={18} aria-hidden="true" />
          {t.partner.addRate}
        </Button>
      </div>
      <p className="mb-4 max-w-prose text-sm text-muted">{t.partner.ratesHint}</p>
      <QueryState
        query={rates}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-32" />}
        empty={<EmptyState icon={HandCoins} title={t.partner.noRates} hint={t.partner.noRatesHint} />}
      />
      <ul className="grid gap-4 xl:grid-cols-2">
        {items.map((rate) => (
          <RateCard key={rate.id} rate={rate} onEdit={() => setOpen(rate)} onRemove={() => remove(rate.id)} />
        ))}
      </ul>
      <Dialog
        open={open !== null}
        onClose={() => setOpen(null)}
        title={open && open !== 'new' ? open.itemTitle : t.partner.addRate}
      >
        {open && (
          <RateForm
            rate={open === 'new' ? null : open}
            busy={change.isPending}
            onSave={(body) => change.mutate({ what: 'rate', body })}
          />
        )}
      </Dialog>
    </section>
  );
}
