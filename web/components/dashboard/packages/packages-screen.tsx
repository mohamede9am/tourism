'use client';

import type { SectionCode } from '@siyaha/seo-core';
import { useQuery } from '@tanstack/react-query';
import { BedDouble, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { api } from '@/lib/dashboard/api';
import type { EditorOptions, SavedPackage } from '@/lib/dashboard/content/types';
import type { Page } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { IconButton } from '../ui/icon-button';
import { Badge, Chips, EmptyState, PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { useResourceMutations } from '../use-resource';
import { PackageForm } from './package-form';

const LANGUAGES: readonly SectionCode[] = ['ar', 'en'];
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/** The lowest price among the levels that have one, or a word when none does. */
function LowestPrice({ item }: { item: SavedPackage }) {
  const { t } = useDash();
  const prices = item.tiers.flatMap((tier) => tier.fromPriceMinor ?? []);
  if (prices.length === 0) return <>{t.packages.noPrice}</>;
  return (
    <>
      {t.packages.from} <bdi dir="ltr">{dollars.format(Math.min(...prices) / 100)}</bdi>
    </>
  );
}

interface PackagesScreenProps {
  readonly options: EditorOptions;
  /** Packages the site ships with. They come back if deleted, so they are sent back to draft instead. */
  readonly shipped: readonly string[];
}

export function PackagesScreen({ options, shipped }: PackagesScreenProps) {
  const { t, locale } = useDash();
  const [editing, setEditing] = useState<SavedPackage | 'new' | null>(null);
  const [section, setSection] = useState<SectionCode>(locale);
  const list = useQuery({ queryKey: ['packages'], queryFn: () => api<Page<SavedPackage>>('/packages?limit=100') });
  const { save, remove } = useResourceMutations<object>('/packages', 'packages', {
    ref_taken: t.content.refTaken,
    slug_taken: t.content.slugTaken,
    invalid_input: t.content.invalid,
  });
  const items = list.data?.items ?? [];
  const item = editing === 'new' ? null : editing;
  const close = () => setEditing(null);
  const add = (
    <Button onClick={() => setEditing('new')}>
      <Plus size={18} aria-hidden="true" />
      {t.packages.new}
    </Button>
  );
  return (
    <>
      <PageHeader title={t.packages.title} action={add} />
      <QueryState
        query={list}
        isEmpty={items.length === 0}
        loading={<Skeleton className="h-40" />}
        empty={<EmptyState icon={BedDouble} title={t.packages.empty} hint={t.packages.emptyHint} action={add} />}
      />
      {items.length > 0 && (
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
          {items.map((entry) => (
            <li key={entry.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5">
              <div className="min-w-0 flex-1 basis-56">
                <p className="truncate font-medium">
                  {entry.texts[locale]?.title ?? Object.values(entry.texts)[0]?.title ?? entry.ref}
                </p>
                <p className="text-xs text-muted">
                  <bdi>{entry.days}</bdi> {t.packages.days} · <bdi>{entry.nights}</bdi> {t.packages.nights} ·{' '}
                  <LowestPrice item={entry} />
                </p>
              </div>
              <Badge tone={entry.status === 'published' ? 'primary' : 'muted'}>{t.tours.statuses[entry.status]}</Badge>
              <div className="flex">
                <IconButton icon={Pencil} label={t.common.edit} onClick={() => setEditing(entry)} />
                {!shipped.includes(entry.ref) && (
                  <IconButton icon={Trash2} label={t.common.delete} danger onClick={() => remove.mutate(entry.id)} />
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      <Dialog open={editing !== null} onClose={close} title={item ? t.packages.edit : t.packages.new} variant="sheet">
        <div className="mb-5">
          <Chips
            label={t.content.language}
            value={section}
            onChange={setSection}
            options={LANGUAGES.map((value) => ({ value, label: t.content.sections[value] }))}
          />
        </div>
        <PackageForm
          key={`${item?.id ?? 'new'}-${section}`}
          item={item}
          section={section}
          tours={options.tours}
          busy={save.isPending}
          onSubmit={(body) => save.mutate({ id: item?.id, body }, { onSuccess: close })}
          onCancel={close}
        />
      </Dialog>
    </>
  );
}
