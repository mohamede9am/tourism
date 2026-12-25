'use client';

import { useQuery } from '@tanstack/react-query';
import { nameOf } from '@/lib/booking/words';
import { api } from '@/lib/dashboard/api';
import type { AddOn } from '@/lib/dashboard/partner/types';
import type { TourSchedule } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Field, Input } from '../ui/field';

export interface AddOnName extends Pick<AddOn, 'kind' | 'id' | 'per'> {
  readonly name: string;
}

/** The levels and extras of a tour, as its prices list them. A package has none. */
export const useAddOnNames = (itemRef: string): readonly AddOnName[] => {
  const { locale } = useDash();
  const schedule = useQuery({
    queryKey: ['availability', itemRef],
    queryFn: () => api<TourSchedule>(`/availability/${itemRef}`),
    enabled: itemRef !== '',
  });
  const { levels = [], extras = [] } = schedule.data ?? {};
  return [
    ...levels.map((level): AddOnName => ({ kind: 'level', id: level.id, per: 'person', name: nameOf(level, locale) })),
    ...extras.map((item): AddOnName => ({ kind: 'extra', id: item.id, per: item.per, name: nameOf(item, locale) })),
  ];
};

const same = (one: Pick<AddOn, 'kind' | 'id'>, other: Pick<AddOn, 'kind' | 'id'>): boolean =>
  one.kind === other.kind && one.id === other.id;

/** The boxes as they were filled. A price for something no longer listed stays: old bookings were sold with it. */
export const readAddOns = (form: FormData, names: readonly AddOnName[], saved: readonly AddOn[]): readonly AddOn[] => [
  ...saved.filter((item) => !names.some((name) => same(item, name))),
  ...names.flatMap(({ kind, id, per }): AddOn[] => {
    const dollars = String(form.get(`${kind}:${id}`) ?? '');
    return dollars === '' ? [] : [{ kind, id, per, netMinor: Math.round(Number(dollars) * 100) }];
  }),
];

interface AddOnFieldsProps {
  readonly names: readonly AddOnName[];
  readonly saved: readonly AddOn[];
}

/** What the partner charges for each level and extra. The form reads the boxes by their names when it is sent. */
export function AddOnFields({ names, saved }: AddOnFieldsProps) {
  const { t } = useDash();
  if (names.length === 0) return null;
  const known = (name: AddOnName) => saved.find((item) => same(item, name))?.netMinor;
  return (
    <fieldset className="rounded-xl border border-line p-4">
      <legend className="px-1 text-sm font-medium">{t.partner.addOns}</legend>
      <p className="mb-3 text-xs text-muted">{t.partner.addOnsHint}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {names.map((item) => {
          const minor = known(item);
          return (
            <Field key={`${item.kind}:${item.id}`} label={item.name} hint={t.extras.pers[item.per]}>
              <Input
                name={`${item.kind}:${item.id}`}
                type="number"
                dir="ltr"
                inputMode="decimal"
                min={0}
                step="0.01"
                defaultValue={minor === undefined ? '' : minor / 100}
              />
            </Field>
          );
        })}
      </div>
    </fieldset>
  );
}
