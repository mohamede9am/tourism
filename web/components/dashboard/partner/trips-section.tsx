'use client';

import { Pencil, Route } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { formatUsd } from '@/lib/booking/dates';
import { nameOf } from '@/lib/booking/words';
import type { AccountTrip } from '@/lib/dashboard/partner/types';
import { formatDay } from '../calendar/dates';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Field, Input } from '../ui/field';
import { IconButton } from '../ui/icon-button';
import { Badge, EmptyState } from '../ui/misc';
import { usePartnerChange } from './use-partner';

function Amount({ name, minor }: { name: string; minor: number | null }) {
  const { t } = useDash();
  return (
    <div className="min-w-24">
      <dt className="text-xs text-muted">{name}</dt>
      <dd className={minor === null ? 'text-sm text-danger' : 'font-semibold tabular-nums'}>
        {minor === null ? t.partner.missing : <bdi dir="ltr">{formatUsd(minor)}</bdi>}
      </dd>
    </div>
  );
}

function TripRow({ trip, onEdit }: { trip: AccountTrip; onEdit: () => void }) {
  const { t, locale } = useDash();
  return (
    <li className="flex flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4 sm:px-5">
      <div className="min-w-0 flex-1 basis-60">
        <p className="flex flex-wrap items-center gap-2 font-medium">
          {trip.itemTitle}
          {trip.level && <Badge tone="primary">{nameOf(trip.level, locale)}</Badge>}
          {trip.status === 'cancelled' && <Badge tone="muted">{t.partner.cancelled}</Badge>}
          {trip.byHand && <Badge tone="gold">{t.partner.byHand}</Badge>}
        </p>
        <p className="mt-0.5 text-sm text-muted">
          {formatDay(trip.date, locale)}، {t.partner.people.replace('{count}', String(trip.partySize))}{' '}
          <bdi className="font-mono">{trip.reference}</bdi>
        </p>
        {trip.note && <p className="mt-1 text-sm">{trip.note}</p>}
      </div>
      <dl className="flex flex-wrap gap-5">
        <Amount name={t.partner.sold} minor={trip.soldMinor} />
        <Amount name={t.partner.cost} minor={trip.netMinor} />
        {trip.commissionMinor !== 0 && <Amount name={t.partner.profit.platform} minor={trip.commissionMinor} />}
      </dl>
      <IconButton icon={Pencil} label={`${t.partner.setCost}: ${trip.reference}`} onClick={onEdit} />
    </li>
  );
}

interface CostFormProps {
  readonly trip: AccountTrip;
  readonly busy: boolean;
  readonly onSave: (body: { netMinor: number; note: string }) => void;
  readonly onBackToList: () => void;
}

function CostForm({ trip, busy, onSave, onBackToList }: CostFormProps) {
  const { t } = useDash();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSave({ netMinor: Math.round(Number(form.get('dollars')) * 100), note: String(form.get('note') ?? '') });
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label={t.partner.amount} hint={t.partner.costHint}>
        <Input
          name="dollars"
          type="number"
          dir="ltr"
          inputMode="decimal"
          required
          min={0}
          step="0.01"
          defaultValue={trip.netMinor === null ? '' : trip.netMinor / 100}
        />
      </Field>
      <Field label={t.partner.note}>
        <Input name="note" maxLength={300} defaultValue={trip.note} />
      </Field>
      <Button type="submit" className="w-full" disabled={busy}>
        {t.common.save}
      </Button>
      {trip.byHand && (
        <Button variant="outline" className="w-full" disabled={busy} onClick={onBackToList}>
          {t.partner.backToList}
        </Button>
      )}
    </form>
  );
}

/** Every trip of the month with what it sold for and what the partner charges for it. */
export function TripsSection({ trips }: { trips: readonly AccountTrip[] }) {
  const { t } = useDash();
  const [open, setOpen] = useState<AccountTrip | null>(null);
  const change = usePartnerChange(() => setOpen(null));
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-semibold">{t.partner.trips}</h2>
      {trips.length === 0 ? (
        <EmptyState icon={Route} title={t.partner.noTrips} hint={t.partner.noTripsHint} />
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
          {trips.map((trip) => (
            <TripRow key={trip.bookingId} trip={trip} onEdit={() => setOpen(trip)} />
          ))}
        </ul>
      )}
      <Dialog open={open !== null} onClose={() => setOpen(null)} title={t.partner.setCost}>
        {open && (
          <CostForm
            trip={open}
            busy={change.isPending}
            onSave={(body) => change.mutate({ what: 'cost', bookingId: open.bookingId, body })}
            onBackToList={() => change.mutate({ what: 'removeCost', bookingId: open.bookingId })}
          />
        )}
      </Dialog>
    </section>
  );
}
