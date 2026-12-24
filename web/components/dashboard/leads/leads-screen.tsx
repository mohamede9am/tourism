'use client';

import { useQuery } from '@tanstack/react-query';
import { Inbox, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { api, query } from '@/lib/dashboard/api';
import { LEAD_STATUSES, type Lead, type LeadStatus, type Page } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Select } from '../ui/field';
import { Badge, Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { useResourceMutations } from '../use-resource';
import { Unfinished } from './unfinished';

type Filter = LeadStatus | 'all';
type LeadPage = Page<Lead> & { readonly counts: Readonly<Record<LeadStatus, number>> };

/** The facts of a request as short phrases, leaving out whatever the visitor did not fill in. */
function useFacts(lead: Lead): string[] {
  const { t } = useDash();
  return [
    lead.date ?? '',
    lead.days === undefined ? '' : `${lead.days} ${t.leads.days}`,
    `${lead.adults} ${t.leads.adults}`,
    lead.children > 0 ? `${lead.children} ${t.leads.children}` : '',
    lead.guideLanguage ?? '',
    ...lead.interests,
  ].filter(Boolean);
}

interface LeadCardProps {
  readonly lead: Lead;
  readonly onStatus: (status: LeadStatus) => void;
  readonly onDelete: () => void;
}

function LeadCard({ lead, onStatus, onDelete }: LeadCardProps) {
  const { t, locale } = useDash();
  const facts = useFacts(lead);
  const when = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(
    new Date(lead.createdAt),
  );
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="rounded-2xl border border-line bg-surface p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold">{lead.subject ?? t.leads.kinds[lead.kind]}</p>
          <p className="mt-1 text-xs text-muted">
            <Badge tone="muted">{t.leads.kinds[lead.kind]}</Badge> <bdi>{when}</bdi>
          </p>
        </div>
        <bdi dir="ltr" className="rounded-lg bg-ink/5 px-2.5 py-1 font-mono text-sm" title={t.leads.code}>
          {lead.code}
        </bdi>
      </div>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {facts.map((fact) => (
          <li key={fact}>
            <Badge tone="neutral">
              <bdi>{fact}</bdi>
            </Badge>
          </li>
        ))}
      </ul>
      {lead.notes && <p className="mt-3 whitespace-pre-line text-sm text-muted">{lead.notes}</p>}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
        <Select
          aria-label={t.leads.status}
          value={lead.status}
          onChange={(event) => onStatus(event.target.value as LeadStatus)}
          className="h-9 w-auto min-w-36 py-0"
        >
          {LEAD_STATUSES.map((status) => (
            <option key={status} value={status}>
              {t.leads.statuses[status]}
            </option>
          ))}
        </Select>
        <Button
          variant="quiet"
          size="sm"
          className="w-9 px-0 hover:text-danger"
          onClick={onDelete}
          aria-label={t.common.delete}
        >
          <Trash2 size={16} aria-hidden="true" />
        </Button>
      </div>
    </motion.li>
  );
}

export function LeadsScreen() {
  const { t } = useDash();
  const [status, setStatus] = useState<Filter>('all');
  const leads = useQuery({
    queryKey: ['leads', status],
    queryFn: () => api<LeadPage>(`/leads${query({ status: status === 'all' ? undefined : status, limit: 100 })}`),
  });
  const { save, remove } = useResourceMutations<{ status: LeadStatus }>('/leads', 'leads');
  const items = leads.data?.items ?? [];
  const counts = leads.data?.counts;
  const options = [
    { value: 'all' as const, label: t.common.all },
    ...LEAD_STATUSES.map((value) => ({
      value,
      label: counts ? `${t.leads.statuses[value]} (${counts[value]})` : t.leads.statuses[value],
    })),
  ];

  return (
    <>
      <PageHeader title={t.leads.title} />
      <p className="-mt-3 mb-5 max-w-2xl text-sm text-muted">{t.leads.hint}</p>
      <Unfinished />
      <div className="mb-5">
        <Chips options={options} value={status} onChange={setStatus} label={t.leads.status} />
      </div>
      <QueryState
        query={leads}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={Inbox} title={t.leads.empty} hint={t.leads.emptyHint} />}
      />
      <ul className="grid gap-4 lg:grid-cols-2">
        <AnimatePresence initial={false}>
          {items.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              onStatus={(next) => save.mutate({ id: lead.id, body: { status: next } })}
              onDelete={() => remove.mutate(lead.id)}
            />
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
