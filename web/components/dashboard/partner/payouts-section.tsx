'use client';

import { Ban, Plus } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { cairoToday, formatUsd } from '@/lib/booking/dates';
import type { MonthAccount, Payout } from '@/lib/dashboard/partner/types';
import { formatDay } from '../calendar/dates';
import { useDash } from '../providers';
import { Button, cn } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Field, Input } from '../ui/field';
import { IconButton } from '../ui/icon-button';
import { Badge } from '../ui/misc';
import { usePartnerChange } from './use-partner';

function PayoutRow({ payout, onVoid }: { payout: Payout; onVoid: () => void }) {
  const { t, locale } = useDash();
  const voided = Boolean(payout.voidedAt);
  return (
    <li className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
      <div className="min-w-0 flex-1">
        <p className={cn('font-semibold tabular-nums', voided && 'text-muted line-through')}>
          <bdi dir="ltr">{formatUsd(payout.amountMinor)}</bdi>
        </p>
        <p className="text-sm text-muted">
          {formatDay(payout.paidOn, locale)}
          {payout.note && <span className="block">{payout.note}</span>}
        </p>
      </div>
      {voided ? (
        <Badge tone="muted">{t.partner.voided}</Badge>
      ) : (
        <IconButton icon={Ban} label={`${t.partner.void}: ${formatUsd(payout.amountMinor)}`} onClick={onVoid} />
      )}
    </li>
  );
}

/** What was handed to the partner for the month. The form opens on what is still owed. */
export function PayoutsSection({ account }: { account: MonthAccount }) {
  const { t } = useDash();
  const [open, setOpen] = useState(false);
  const change = usePartnerChange(() => setOpen(false));
  const { month, payouts, totals } = account;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      forMonth: month,
      paidOn: String(form.get('paidOn')),
      amountMinor: Math.round(Number(form.get('dollars')) * 100),
      note: String(form.get('note') ?? ''),
    };
    change.mutate({ what: 'payout', body });
  };
  return (
    <section className="mt-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">{t.partner.payouts}</h2>
        <Button variant="outline" onClick={() => setOpen(true)}>
          <Plus size={16} aria-hidden="true" />
          {t.partner.addPayout}
        </Button>
      </div>
      {payouts.length === 0 && <p className="text-sm text-muted">{t.partner.noPayouts}</p>}
      <ul
        hidden={payouts.length === 0}
        className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
      >
        {payouts.map((payout) => (
          <PayoutRow
            key={payout.id}
            payout={payout}
            onVoid={() => window.confirm(t.partner.voidAsk) && change.mutate({ what: 'void', id: payout.id })}
          />
        ))}
      </ul>
      <Dialog open={open} onClose={() => setOpen(false)} title={t.partner.addPayout}>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label={t.partner.amount}>
              <Input
                name="dollars"
                type="number"
                dir="ltr"
                inputMode="decimal"
                required
                min={0.01}
                step="0.01"
                defaultValue={totals.dueMinor > 0 ? totals.dueMinor / 100 : ''}
              />
            </Field>
            <Field label={t.partner.paidOn}>
              <Input name="paidOn" type="date" required defaultValue={cairoToday()} />
            </Field>
          </div>
          <Field label={t.partner.payoutNote} hint={t.partner.payoutNoteHint}>
            <Input name="note" maxLength={200} />
          </Field>
          <Button type="submit" className="w-full" disabled={change.isPending}>
            {t.common.save}
          </Button>
        </form>
      </Dialog>
    </section>
  );
}
