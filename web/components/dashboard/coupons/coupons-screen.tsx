'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link2, Pencil, Plus, TicketPercent } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { cairoToday, formatUsd } from '@/lib/booking/dates';
import { api } from '@/lib/dashboard/api';
import type { Coupon, CouponBody } from '@/lib/dashboard/selling/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { toastError } from '../ui/error-toast';
import { IconButton } from '../ui/icon-button';
import { Badge, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { CouponForm } from './coupon-form';

/** Whether a code works today, and until when. */
function State({ coupon }: { coupon: Coupon }) {
  const { t, locale } = useDash();
  if (!coupon.active) return <Badge tone="muted">{t.coupons.off}</Badge>;
  if (!coupon.endsOn) return <Badge tone="primary">{t.coupons.active}</Badge>;
  if (coupon.endsOn < cairoToday()) return <Badge tone="muted">{t.coupons.ended}</Badge>;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(
    new Date(`${coupon.endsOn}T00:00:00Z`),
  );
  return <Badge tone="primary">{t.coupons.until.replace('{date}', date)}</Badge>;
}

function CouponCard({ coupon, onEdit }: { coupon: Coupon; onEdit: () => void }) {
  const { t } = useDash();
  const { results } = coupon;
  const used = coupon.maxUses ? `${results.bookings} / ${coupon.maxUses}` : String(results.bookings);
  const facts = [
    [t.coupons.bookings, used],
    [t.coupons.guests, String(results.guests)],
    [t.coupons.sales, formatUsd(results.totalMinor)],
    [t.coupons.given, formatUsd(results.discountMinor)],
  ] as const;
  const copy = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/?code=${coupon.code}`).catch(() => undefined);
    toast.success(t.coupons.copied);
  };
  return (
    <li className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2">
            <bdi className="font-mono text-lg font-semibold">{coupon.code}</bdi>
            <Badge tone="gold">{coupon.kind === 'percent' ? `${coupon.value}%` : formatUsd(coupon.value)}</Badge>
            <State coupon={coupon} />
          </p>
          <p className="mt-1 text-sm text-muted">{coupon.source}</p>
        </div>
        <IconButton icon={Link2} label={`${t.coupons.copyLink}: ${coupon.code}`} onClick={() => void copy()} />
        <IconButton icon={Pencil} label={`${t.common.edit}: ${coupon.code}`} onClick={onEdit} />
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 sm:grid-cols-4">
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt className="text-xs text-muted">{name}</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">
              <bdi dir="ltr">{value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

const useCoupons = (onSaved: () => void) => {
  const { t } = useDash();
  const client = useQueryClient();
  const list = useQuery({ queryKey: ['coupons'], queryFn: () => api<{ items: Coupon[] }>('/coupons') });
  const save = useMutation({
    mutationFn: ({ body, isNew }: { body: CouponBody; isNew: boolean }) => {
      const { code, ...change } = body;
      return isNew
        ? api('/coupons', { method: 'POST', body })
        : api(`/coupons/${code}`, { method: 'PUT', body: change });
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['coupons'] });
      toast.success(t.common.saved);
      onSaved();
    },
    onError: (error) => toastError(error, t.coupons.errors, t.common.failed),
  });
  return { list, save };
};

export function CouponsScreen() {
  const { t } = useDash();
  const [open, setOpen] = useState<Coupon | 'new' | null>(null);
  const { list, save } = useCoupons(() => setOpen(null));
  const items = list.data?.items ?? [];
  const editing = open === 'new' ? null : open;
  return (
    <>
      <PageHeader
        title={t.coupons.title}
        action={
          <Button onClick={() => setOpen('new')}>
            <Plus size={18} aria-hidden="true" />
            {t.coupons.add}
          </Button>
        }
      />
      <p className="mb-5 max-w-prose text-sm text-muted">{t.coupons.intro}</p>
      <QueryState
        query={list}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={TicketPercent} title={t.coupons.empty} hint={t.coupons.emptyHint} />}
      />
      <ul className="grid gap-4 xl:grid-cols-2">
        {items.map((coupon) => (
          <CouponCard key={coupon.code} coupon={coupon} onEdit={() => setOpen(coupon)} />
        ))}
      </ul>
      <Dialog
        open={open !== null}
        onClose={() => setOpen(null)}
        title={editing ? `${t.coupons.edit} ${editing.code}` : t.coupons.add}
      >
        {open && (
          <CouponForm
            coupon={editing}
            busy={save.isPending}
            onSave={(body) => save.mutate({ body, isNew: open === 'new' })}
          />
        )}
      </Dialog>
    </>
  );
}
