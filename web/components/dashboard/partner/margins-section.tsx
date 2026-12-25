'use client';

import { useQuery } from '@tanstack/react-query';
import { cairoToday, formatUsd } from '@/lib/booking/dates';
import { nameOf } from '@/lib/booking/words';
import { api } from '@/lib/dashboard/api';
import { marginFor, ratesToday, type Margin } from '@/lib/dashboard/partner/profit';
import type { PartnerRate } from '@/lib/dashboard/partner/types';
import type { TourSchedule } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { useRates } from './use-partner';

type Schedule = TourSchedule & { readonly tourRef: string };
const SIZES = [1, 2, 3, 4, 5, 6];

function Cell({ margin }: { margin: Margin | null }) {
  const { t, locale } = useDash();
  const percent = new Intl.NumberFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en', { style: 'percent' });
  if (!margin) return <td className="px-3 py-3 text-muted">–</td>;
  if (margin.netMinor === null) return <td className="px-3 py-3 text-sm text-danger">{t.partner.missing}</td>;
  const left = margin.soldMinor - margin.netMinor;
  return (
    <td className={`px-3 py-3 tabular-nums ${left <= 0 ? 'text-danger' : ''}`}>
      <span className="block font-semibold">
        <bdi>{formatUsd(left)}</bdi>
      </span>
      <span className="text-xs text-muted">
        {margin.soldMinor > 0 && percent.format(left / margin.soldMinor)}{' '}
        {t.partner.margins.of.replace('{price}', formatUsd(margin.soldMinor))}
      </span>
    </td>
  );
}

function TourMargins({ schedule, rate }: { schedule: Schedule; rate: PartnerRate }) {
  const { t, locale } = useDash();
  const levels = schedule.levels ?? [];
  const rows =
    levels.length > 0
      ? levels.map((level) => ({ id: level.id, name: nameOf(level, locale) }))
      : [{ id: null, name: t.partner.margins.oneWay }];
  const sizes = SIZES.filter((size) => size <= schedule.maxPartySize);
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <h3 className="px-5 pt-4 font-semibold">{rate.itemTitle}</h3>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={rate.itemTitle}>
        <table className="w-full min-w-[40rem] text-sm">
          <thead className="border-b border-line text-muted">
            <tr>
              <th scope="col" className="px-5 py-3 text-start font-medium">
                {t.partner.margins.level}
              </th>
              {sizes.map((size) => (
                <th key={size} scope="col" className="px-3 py-3 text-start font-medium">
                  {t.partner.people.replace('{count}', String(size))}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map(({ id, name }) => (
              <tr key={id ?? 'only'}>
                <th scope="row" className="px-5 py-3 text-start font-medium">
                  {name}
                </th>
                {sizes.map((size) => (
                  <Cell key={size} margin={marginFor({ schedule, rate, level: id }, size)} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** What each price leaves before anyone books it, for every size of party and every level. A loss is seen in red. */
export function MarginsSection() {
  const { t } = useDash();
  const rates = useRates();
  const schedules = useQuery({
    queryKey: ['availability', 'all'],
    queryFn: () => api<{ items: Schedule[] }>('/availability'),
  });
  const known = ratesToday(rates.data?.items ?? [], cairoToday());
  const pairs = (schedules.data?.items ?? []).flatMap((schedule) => {
    const rate = known.find(({ itemRef }) => itemRef === schedule.tourRef);
    return rate && schedule.priceTiers.length > 0 ? [{ schedule, rate }] : [];
  });
  if (pairs.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">{t.partner.margins.title}</h2>
      <p className="mb-4 mt-1 max-w-prose text-sm text-muted">{t.partner.margins.hint}</p>
      <div className="space-y-4">
        {pairs.map(({ schedule, rate }) => (
          <TourMargins key={schedule.tourRef} schedule={schedule} rate={rate} />
        ))}
      </div>
    </section>
  );
}
