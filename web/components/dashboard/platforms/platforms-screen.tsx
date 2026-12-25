'use client';

import { useQuery } from '@tanstack/react-query';
import { ExternalLink, Pencil, Plus, Share2, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { api, query } from '@/lib/dashboard/api';
import {
  CHANNELS,
  type Channel,
  type ChannelSummary,
  type Listing,
  type ListingStatus,
  type Page,
} from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Badge, Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { useResourceMutations } from '../use-resource';
import { Connections, HandTasks } from './connections';
import { ListingForm, type ListingBody } from './listing-form';

const STATUS_TONE: Readonly<Record<ListingStatus, 'primary' | 'gold' | 'muted' | 'danger' | 'neutral'>> = {
  live: 'primary',
  submitted: 'gold',
  draft: 'muted',
  paused: 'neutral',
  rejected: 'danger',
};

/** One tile per platform: how many of our tours are live there, and how many are still on the way. */
function SummaryTiles({ summary }: { summary: ChannelSummary | undefined }) {
  const { t } = useDash();
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {CHANNELS.map((channel) => {
        const counts = summary?.[channel];
        const waiting = counts ? counts.draft + counts.submitted : 0;
        return (
          <div key={channel} className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-sm font-medium">{t.platforms.channels[channel]}</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-primary">{counts?.live ?? '–'}</p>
            <p className="text-xs text-muted">{t.platforms.statuses.live}</p>
            {waiting > 0 && (
              <p className="mt-2 text-xs text-gold">
                {waiting} {t.platforms.statuses.submitted}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ListingRow({ listing, onEdit, onDelete }: { listing: Listing; onEdit: () => void; onDelete: () => void }) {
  const { t } = useDash();
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5"
    >
      <div className="min-w-0 flex-1 basis-56">
        <p className="truncate font-medium">{listing.title}</p>
        <p className="text-xs text-muted">
          <bdi>{t.platforms.channels[listing.channel]}</bdi>
          {listing.commissionPercent !== undefined && <bdi className="ms-2">{listing.commissionPercent}%</bdi>}
        </p>
      </div>
      {listing.connected && <Badge tone="gold">{t.channelsLink.connected}</Badge>}
      <Badge tone={STATUS_TONE[listing.status]}>{t.platforms.statuses[listing.status]}</Badge>
      <div className="flex">
        {listing.url && (
          <a
            href={listing.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.platforms.open}
            className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-ink/5 hover:text-ink"
          >
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
        <Button variant="quiet" size="sm" className="w-9 px-0" onClick={onEdit} aria-label={t.common.edit}>
          <Pencil size={16} aria-hidden="true" />
        </Button>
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

type Filter = Channel | 'all';
type Editing = { readonly listing: Listing | null } | null;

interface ListingListProps {
  readonly items: readonly Listing[];
  readonly onEdit: (listing: Listing) => void;
  readonly onDelete: (id: string) => void;
}

function ListingList({ items, onEdit, onDelete }: ListingListProps) {
  if (items.length === 0) return null;
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      <AnimatePresence initial={false}>
        {items.map((listing) => (
          <ListingRow
            key={listing.id}
            listing={listing}
            onEdit={() => onEdit(listing)}
            onDelete={() => onDelete(listing.id)}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}

interface ListingEditorProps {
  readonly editing: Editing;
  readonly busy: boolean;
  readonly onSubmit: (id: string | undefined, body: ListingBody) => void;
  readonly onClose: () => void;
}

function ListingEditor({ editing, busy, onSubmit, onClose }: ListingEditorProps) {
  const { t } = useDash();
  const listing = editing?.listing ?? null;
  return (
    <Dialog open={editing !== null} onClose={onClose} title={listing ? t.platforms.edit : t.platforms.new}>
      <ListingForm
        key={listing?.id ?? 'new'}
        listing={listing}
        busy={busy}
        onSubmit={(body) => onSubmit(listing?.id, body)}
        onCancel={onClose}
      />
    </Dialog>
  );
}

export function PlatformsScreen() {
  const { t } = useDash();
  const [channel, setChannel] = useState<Filter>('all');
  const [editing, setEditing] = useState<Editing>(null);

  const summary = useQuery({
    queryKey: ['listings', 'summary'],
    queryFn: () => api<{ summary: ChannelSummary }>('/integrations/summary'),
  });
  const listings = useQuery({
    queryKey: ['listings', channel],
    queryFn: () =>
      api<Page<Listing>>(
        `/integrations/listings${query({ channel: channel === 'all' ? undefined : channel, limit: 100 })}`,
      ),
  });
  const { save, remove } = useResourceMutations<ListingBody>('/integrations/listings', 'listings');

  const newButton = (
    <Button onClick={() => setEditing({ listing: null })}>
      <Plus size={18} aria-hidden="true" />
      {t.platforms.new}
    </Button>
  );
  const options = [
    { value: 'all' as const, label: t.common.all },
    ...CHANNELS.map((value) => ({ value, label: t.platforms.channels[value] })),
  ];
  const items = listings.data?.items ?? [];

  return (
    <>
      <PageHeader title={t.platforms.title} action={newButton} />
      <SummaryTiles summary={summary.data?.summary} />
      <HandTasks />
      <div className="my-5">
        <Chips options={options} value={channel} onChange={setChannel} label={t.platforms.channel} />
      </div>

      <QueryState
        query={listings}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={Share2} title={t.platforms.empty} hint={t.platforms.emptyHint} action={newButton} />}
      />
      <ListingList items={items} onEdit={(listing) => setEditing({ listing })} onDelete={(id) => remove.mutate(id)} />
      <Connections />
      <ListingEditor
        editing={editing}
        busy={save.isPending}
        onSubmit={(id, body) => save.mutate({ id, body }, { onSuccess: () => setEditing(null) })}
        onClose={() => setEditing(null)}
      />
    </>
  );
}
