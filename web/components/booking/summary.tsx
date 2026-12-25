'use client';

import type { ReactNode } from 'react';
import type { DayView, Party, Quote } from '@/lib/booking/api';
import type { BookingCopy } from '@/lib/booking/copy';
import { formatDay, formatUsd } from '@/lib/booking/dates';

interface PriceLinesProps {
  readonly copy: BookingCopy;
  readonly locale: string;
  readonly quote: Pick<Quote, 'extras' | 'discountMinor'> & { readonly tourMinor?: number };
}

/** The parts of a price, shown only when there is more than one. */
export function PriceLines({ copy, locale, quote }: PriceLinesProps) {
  if (quote.extras.length === 0 && quote.discountMinor === 0) return null;
  const name = (item: { en: string; ar: string }) => (locale.startsWith('ar') && item.ar ? item.ar : item.en);
  const lines = [
    ...(quote.tourMinor === undefined ? [] : [{ key: 'tour', label: copy.tourPrice, minor: quote.tourMinor }]),
    ...quote.extras.map((item) => ({ key: item.id, label: name(item), minor: item.totalMinor })),
    ...(quote.discountMinor > 0 ? [{ key: 'discount', label: copy.discount, minor: -quote.discountMinor }] : []),
  ];
  return (
    <ul className="mt-3 space-y-1 border-t border-line pt-3 text-sm">
      {lines.map(({ key, label, minor }) => (
        <li key={key} className="flex justify-between gap-4">
          <span>{label}</span>
          <bdi dir="ltr">{formatUsd(minor)}</bdi>
        </li>
      ))}
    </ul>
  );
}

const partyWords = (copy: BookingCopy, count: number): string => {
  if (count === 1) return copy.forOne;
  return count === 2 ? copy.forTwo : copy.forParty.replace('{count}', String(count));
};

interface SummaryProps {
  readonly copy: BookingCopy;
  readonly locale: string;
  readonly title: string;
  readonly day: DayView;
  readonly party: Party;
  readonly quote: Quote;
  readonly startTime: string | undefined;
  readonly level?: string | undefined;
  readonly children?: ReactNode;
}

/** What is being booked, kept in view through the last two steps. */
export function Summary({ copy, locale, title, day, party, quote, startTime, level, children }: SummaryProps) {
  const count = party.adults + party.children;
  return (
    <div className="self-start rounded-2xl border border-line bg-paper p-4">
      <p className="text-sm text-muted">{copy.summary}</p>
      <p className="mt-1 font-semibold">{title}</p>
      {level && <p className="text-sm">{level}</p>}
      <p className="mt-1">{formatDay(day.date, locale)}</p>
      {startTime && <p className="text-sm text-muted">{copy.startsAt.replace('{time}', startTime)}</p>}
      <PriceLines copy={copy} locale={locale} quote={quote} />
      <p className="mt-3 flex items-baseline justify-between gap-4 border-t border-line pt-3">
        <span>
          {copy.total} <span className="text-sm text-muted">{partyWords(copy, count)}</span>
        </span>
        <span className="text-2xl font-semibold" dir="ltr">
          {formatUsd(quote.totalMinor)}
        </span>
      </p>
      {children}
    </div>
  );
}
