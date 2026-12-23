'use client';

import { useQuery } from '@tanstack/react-query';
import { CreditCard } from 'lucide-react';
import { api } from '@/lib/dashboard/api';
import type { Page, Payment, PaymentStatus, ProviderStatus } from '@/lib/dashboard/types';
import { formatUsd } from '@/lib/booking/dates';
import { useDash } from '../providers';
import { Badge, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';

const STATUS_TONE: Record<PaymentStatus, 'primary' | 'gold' | 'danger' | 'muted'> = {
  created: 'gold',
  paid: 'primary',
  expired: 'muted',
  failed: 'danger',
  refunded: 'muted',
  mismatch: 'danger',
};

const NAMES = { stripe: 'Stripe', kashier: 'Kashier' } as const;

/** Whether a provider is ready, in which mode, and the names of the settings it still needs. Never a key. */
function ProviderCard({ status }: { status: ProviderStatus }) {
  const { t } = useDash();
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-lg font-semibold">{NAMES[status.provider]}</h2>
        <Badge tone={status.usable ? 'primary' : 'muted'}>
          {status.usable ? t.payments.ready : t.payments.notReady}
        </Badge>
        {status.mode && (
          <Badge tone={status.mode === 'live' ? 'danger' : 'gold'}>{t.payments.modes[status.mode]}</Badge>
        )}
        <Badge>
          <bdi dir="ltr">{status.chargeCurrency}</bdi>
        </Badge>
      </div>
      {status.missing.length > 0 && (
        <div className="mt-3 text-sm">
          <p className="text-muted">{t.payments.missing}</p>
          <ul className="mt-1 space-y-1" dir="ltr">
            {status.missing.map((name) => (
              <li key={name}>
                <code className="rounded bg-ink/5 px-1.5 py-0.5">{name}</code>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-3 text-sm text-muted">
        {t.payments.webhook}{' '}
        <code className="rounded bg-ink/5 px-1.5 py-0.5" dir="ltr">
          /api/webhooks/{status.provider}
        </code>
      </p>
    </section>
  );
}

function PaymentRow({ payment }: { payment: Payment }) {
  const { t, locale } = useDash();
  const when = new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3.5 sm:px-5">
      <div className="min-w-0 flex-1 basis-56">
        <p className="font-medium" dir="ltr">
          {payment.bookingReference} · {formatUsd(payment.amountMinor)}
        </p>
        <p className="text-xs text-muted">
          {NAMES[payment.provider]} · {when.format(new Date(payment.createdAt))}
        </p>
        {payment.note && <p className="mt-1 text-sm text-danger">{payment.note}</p>}
      </div>
      <Badge tone={STATUS_TONE[payment.status]}>{t.payments.statuses[payment.status]}</Badge>
    </li>
  );
}

/** How the site gets paid: whether each provider is set up, and every payment with where it stands. */
export function PaymentsScreen() {
  const { t } = useDash();
  const providers = useQuery({
    queryKey: ['payment-providers'],
    queryFn: () => api<{ providers: ProviderStatus[] }>('/payments/providers'),
  });
  const payments = useQuery({ queryKey: ['payments'], queryFn: () => api<Page<Payment>>('/payments?limit=50') });
  const items = payments.data?.items ?? [];

  return (
    <>
      <PageHeader title={t.payments.title} />
      <p className="mb-5 max-w-prose text-sm text-muted">{t.payments.intro}</p>
      <div className="grid gap-5 lg:grid-cols-2">
        {providers.isPending && <Skeleton className="h-32" />}
        {providers.data?.providers.map((status) => (
          <ProviderCard key={status.provider} status={status} />
        ))}
      </div>
      <h2 className="mb-3 mt-8 text-xl font-semibold">{t.payments.list}</h2>
      <QueryState
        query={payments}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-32" />}
        empty={<EmptyState icon={CreditCard} title={t.payments.empty} hint={t.payments.emptyHint} />}
      />
      <ul
        hidden={items.length === 0}
        className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
      >
        {items.map((payment) => (
          <PaymentRow key={payment.id} payment={payment} />
        ))}
      </ul>
    </>
  );
}
