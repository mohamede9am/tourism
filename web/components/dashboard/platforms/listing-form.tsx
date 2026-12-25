'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { CHANNELS, LISTING_STATUSES, type Listing } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { useSellable } from '../use-sellable';
import { Button } from '../ui/button';
import { Checkbox, Field, Input, Select, Textarea } from '../ui/field';

const schema = z.object({
  channel: z.enum(CHANNELS),
  itemRef: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(200),
  status: z.enum(LISTING_STATUSES),
  url: z.union([z.literal(''), z.string().url().max(500)]),
  commission: z.union([z.literal(''), z.coerce.number().min(0).max(60)]),
  connected: z.boolean(),
  notes: z.string().max(2000),
});
type FormValues = z.infer<typeof schema>;

export interface ListingBody {
  readonly channel: FormValues['channel'];
  readonly itemRef: string;
  readonly title: string;
  readonly status: FormValues['status'];
  readonly connected: boolean;
  readonly notes: string;
  readonly url?: string;
  readonly commissionPercent?: number;
  readonly lastCheckedAt: string;
}

const toBody = (values: FormValues): ListingBody => ({
  channel: values.channel,
  itemRef: values.itemRef,
  title: values.title,
  status: values.status,
  connected: values.connected,
  notes: values.notes,
  lastCheckedAt: new Date().toISOString(),
  ...(values.url ? { url: values.url } : {}),
  ...(values.commission === '' ? {} : { commissionPercent: values.commission }),
});

const BLANK: FormValues = {
  channel: 'viator',
  itemRef: '',
  title: '',
  status: 'draft',
  url: '',
  commission: '',
  connected: false,
  notes: '',
};
const fromListing = (listing: Listing): FormValues => ({
  channel: listing.channel,
  itemRef: listing.itemRef,
  title: listing.title,
  status: listing.status,
  url: listing.url ?? '',
  commission: listing.commissionPercent ?? '',
  connected: listing.connected,
  notes: listing.notes,
});

interface ListingFormProps {
  readonly listing: Listing | null;
  readonly busy: boolean;
  readonly onSubmit: (body: ListingBody) => void;
  readonly onCancel: () => void;
}

export function ListingForm({ listing, busy, onSubmit, onCancel }: ListingFormProps) {
  const { t } = useDash();
  const items = useSellable();
  const { register, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: listing ? fromListing(listing) : BLANK,
  });
  const invalid = (name: keyof FormValues) => Boolean(formState.errors[name]);
  const error = (name: keyof FormValues, label: string) => (invalid(name) ? label : undefined);

  return (
    <form onSubmit={handleSubmit((values) => onSubmit(toBody(values)))} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.platforms.channel}>
          <Select {...register('channel')}>
            {CHANNELS.map((channel) => (
              <option key={channel} value={channel}>
                {t.platforms.channels[channel]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.platforms.status}>
          <Select {...register('status')}>
            {LISTING_STATUSES.map((status) => (
              <option key={status} value={status}>
                {t.platforms.statuses[status]}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label={t.platforms.listingTitle} error={error('title', t.platforms.listingTitle)}>
        <Input aria-invalid={invalid('title')} {...register('title')} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.platforms.item} error={error('itemRef', t.platforms.item)}>
          <Input list="listed" dir="ltr" aria-invalid={invalid('itemRef')} {...register('itemRef')} />
          <datalist id="listed">
            {items.map(({ ref, title }) => (
              <option key={ref} value={ref}>
                {title}
              </option>
            ))}
          </datalist>
        </Field>
        <Field label={t.platforms.commission} error={error('commission', '0 – 60')}>
          <Input dir="ltr" inputMode="decimal" aria-invalid={invalid('commission')} {...register('commission')} />
        </Field>
      </div>
      <Field label={t.platforms.url} error={invalid('url') ? 'https://…' : undefined}>
        <Input dir="ltr" type="url" aria-invalid={invalid('url')} {...register('url')} />
      </Field>
      <div>
        <Checkbox label={t.channelsLink.connected} {...register('connected')} />
        <p className="text-xs text-muted">{t.channelsLink.connectedHint}</p>
      </div>
      <Field label={t.platforms.notes}>
        <Textarea rows={3} className="min-h-20" {...register('notes')} />
      </Field>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="quiet" onClick={onCancel}>
          {t.common.cancel}
        </Button>
        <Button type="submit" disabled={busy}>
          {busy ? t.common.saving : t.common.save}
        </Button>
      </div>
    </form>
  );
}
