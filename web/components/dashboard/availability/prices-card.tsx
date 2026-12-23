'use client';

import { Plus, Trash2 } from 'lucide-react';
import type { PriceTier, TourSchedule } from '@/lib/dashboard/types';
import { formatUsd } from '@/lib/booking/dates';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input } from '../ui/field';
import { Card, whole, type CardProps } from './rules-card';

/** What a party of this many adults pays in all: the first step that covers it, or the last for a larger party. */
export const totalForAdults = (schedule: TourSchedule, adults: number): number | null => {
  const tier = schedule.priceTiers.find((item) => adults <= item.upTo) ?? schedule.priceTiers.at(-1);
  return tier ? tier.perPersonMinor * adults : null;
};

const EXAMPLES = [1, 2, 4, 6];

/** The price list in US dollars: a larger party pays less per person. Typed in dollars, kept in cents. */
export function PricesCard({ schedule, onChange }: CardProps) {
  const { t } = useDash();
  const tiers = schedule.priceTiers;
  const setTier = (index: number, change: Partial<PriceTier>) =>
    onChange({ priceTiers: tiers.map((tier, at) => (at === index ? { ...tier, ...change } : tier)) });
  const add = () => {
    const last = tiers.at(-1);
    onChange({
      priceTiers: [...tiers, { upTo: (last?.upTo ?? 0) + 2, perPersonMinor: last?.perPersonMinor ?? 10000 }],
    });
  };
  const examples = EXAMPLES.filter((adults) => adults <= schedule.maxPartySize);

  return (
    <Card title={t.availability.prices} hint={t.availability.pricesHint}>
      <ul className="space-y-3">
        {tiers.map((tier, index) => (
          <li key={index} className="flex flex-wrap items-end gap-3">
            <Field label={t.availability.upTo}>
              <Input
                type="number"
                min={1}
                max={50}
                className="w-28"
                value={tier.upTo}
                onChange={(event) => setTier(index, { upTo: whole(event.target.value, 1, 50) })}
              />
            </Field>
            <Field label={t.availability.perAdult}>
              <Input
                type="number"
                min={1}
                step="1"
                dir="ltr"
                className="w-36"
                value={tier.perPersonMinor / 100}
                onChange={(event) => setTier(index, { perPersonMinor: whole(event.target.value, 1, 100000) * 100 })}
              />
            </Field>
            <Button
              variant="quiet"
              size="icon"
              className="hover:text-danger"
              onClick={() => onChange({ priceTiers: tiers.filter((_, at) => at !== index) })}
              aria-label={t.common.delete}
            >
              <Trash2 size={16} aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
      {tiers.length === 0 && <p className="text-sm text-gold">{t.availability.noPrice}</p>}
      <div className="mt-4 flex flex-wrap items-end gap-4">
        <Button variant="outline" onClick={add} disabled={tiers.length >= 8}>
          <Plus size={16} aria-hidden="true" />
          {t.availability.addStep}
        </Button>
        <Field label={t.availability.childPercent}>
          <Input
            type="number"
            min={0}
            max={100}
            className="w-28"
            value={schedule.childPercent}
            onChange={(event) => onChange({ childPercent: whole(event.target.value, 0, 100) })}
          />
        </Field>
      </div>
      {tiers.length > 0 && (
        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4 sm:grid-cols-4">
          {examples.map((adults) => (
            <div key={adults}>
              <dt className="text-sm text-muted">{t.availability.example.replace('{count}', String(adults))}</dt>
              <dd className="text-lg font-semibold" dir="ltr">
                {formatUsd(totalForAdults(schedule, adults) ?? 0)}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </Card>
  );
}
