'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { BOOKING_SOURCES, BOOKING_STATUSES } from '@/lib/dashboard/types';
import { refOf, type Sellable } from '@/lib/dashboard/sellable';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Checkbox, Field, Input, Select, Textarea } from '../ui/field';
import { useSellable } from '../use-sellable';

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const schema = z
  .object({
    customerName: z.string().trim().min(1).max(120),
    customerPhone: z.union([
      z.literal(''),
      z
        .string()
        .trim()
        .regex(/^\+?[1-9]\d{6,14}$/),
    ]),
    whatsapp: z.boolean(),
    itemKind: z.enum(['tour', 'package']),
    itemTitle: z.string().trim().min(1).max(200),
    date: day,
    endDate: z.union([z.literal(''), day]),
    partySize: z.coerce.number().int().min(1).max(50),
    source: z.enum(BOOKING_SOURCES),
    status: z.enum(BOOKING_STATUSES),
    totalDollars: z.union([z.literal(''), z.coerce.number().min(0).max(1_000_000)]),
    pickup: z.string().max(300),
    notes: z.string().max(2000),
  })
  .refine((value) => !value.endDate || value.endDate >= value.date, { path: ['endDate'], message: 'endDate' });
type FormValues = z.infer<typeof schema>;

/** Form values turned into what the API takes: empty fields left out, dollars turned into cents. */
const toBody = (values: FormValues, items: readonly Sellable[]): Record<string, unknown> => ({
  customerName: values.customerName,
  itemKind: values.itemKind,
  itemRef: refOf(items, values.itemKind, values.itemTitle),
  itemTitle: values.itemTitle,
  date: values.date,
  partySize: values.partySize,
  source: values.source,
  status: values.status,
  notes: values.notes,
  ...(values.customerPhone ? { customerPhone: values.customerPhone, whatsapp: values.whatsapp } : {}),
  ...(values.endDate ? { endDate: values.endDate } : {}),
  ...(values.totalDollars === '' ? {} : { totalMinor: Math.round(values.totalDollars * 100) }),
  ...(values.pickup ? { pickup: values.pickup } : {}),
});

interface BookingFormProps {
  readonly date: string;
  readonly busy: boolean;
  readonly onSubmit: (body: Record<string, unknown>) => void;
  readonly onCancel: () => void;
}

export function BookingForm({ date, busy, onSubmit, onCancel }: BookingFormProps) {
  const { t } = useDash();
  const items = useSellable();
  const { register, handleSubmit, formState, watch } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      customerName: '',
      customerPhone: '',
      whatsapp: false,
      itemKind: 'tour',
      itemTitle: '',
      date,
      endDate: '',
      partySize: 2,
      source: 'whatsapp',
      status: 'pending',
      totalDollars: '',
      pickup: '',
      notes: '',
    },
  });
  const bad = (name: keyof FormValues) => Boolean(formState.errors[name]);
  const error = (name: keyof FormValues, label: string) => (bad(name) ? label : undefined);

  const offered = items.filter(({ kind }) => kind === watch('itemKind'));

  return (
    <form onSubmit={handleSubmit((values) => onSubmit(toBody(values, items)))} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.calendar.customer} error={error('customerName', t.calendar.customer)}>
          <Input autoFocus aria-invalid={bad('customerName')} {...register('customerName')} />
        </Field>
        <Field label={t.calendar.phone} error={error('customerPhone', '+9665…')}>
          <Input dir="ltr" inputMode="tel" aria-invalid={bad('customerPhone')} {...register('customerPhone')} />
        </Field>
      </div>
      <Checkbox label={t.calendar.whatsapp} {...register('whatsapp')} />
      <div className="grid gap-4 sm:grid-cols-[8rem_1fr]">
        <Field label={t.calendar.kind}>
          <Select {...register('itemKind')}>
            <option value="tour">{t.calendar.tour}</option>
            <option value="package">{t.calendar.package}</option>
          </Select>
        </Field>
        <Field label={t.calendar.itemTitle} error={error('itemTitle', t.calendar.itemTitle)}>
          <Input list="sellable" autoComplete="off" aria-invalid={bad('itemTitle')} {...register('itemTitle')} />
          <datalist id="sellable">
            {offered.map(({ ref, title }) => (
              <option key={ref} value={title} />
            ))}
          </datalist>
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field label={t.calendar.date} error={error('date', t.calendar.date)}>
          <Input type="date" aria-invalid={bad('date')} {...register('date')} />
        </Field>
        <Field label={t.calendar.endDate} error={error('endDate', t.calendar.endDate)}>
          <Input type="date" aria-invalid={bad('endDate')} {...register('endDate')} />
        </Field>
        <Field label={t.calendar.party} error={error('partySize', '1 – 50')}>
          <Input dir="ltr" inputMode="numeric" aria-invalid={bad('partySize')} {...register('partySize')} />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field label={t.calendar.source}>
          <Select {...register('source')}>
            {BOOKING_SOURCES.map((source) => (
              <option key={source} value={source}>
                {t.calendar.sources[source]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.calendar.status}>
          <Select {...register('status')}>
            {BOOKING_STATUSES.map((status) => (
              <option key={status} value={status}>
                {t.calendar.statuses[status]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.calendar.total} error={error('totalDollars', '0+')}>
          <Input dir="ltr" inputMode="decimal" aria-invalid={bad('totalDollars')} {...register('totalDollars')} />
        </Field>
      </div>
      <Field label={t.calendar.pickup}>
        <Input {...register('pickup')} />
      </Field>
      <Field label={t.calendar.notes}>
        <Textarea rows={2} className="min-h-16" {...register('notes')} />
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
