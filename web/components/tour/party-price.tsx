'use client';

import { useState } from 'react';
import type { BookableTour } from '@/lib/booking/bookable';
import type { BookingCopy } from '@/lib/booking/copy';
import { formatUsd } from '@/lib/booking/dates';
import { includesOf, levelUnder, pricePerPerson } from '@/lib/booking/party-price';
import { nameOf } from '@/lib/booking/words';

type Words = Pick<
  BookingCopy,
  | 'priceTitle'
  | 'priceHint'
  | 'priceEach'
  | 'priceAll'
  | 'priceChild'
  | 'priceNote'
  | 'people'
  | 'levelsTitle'
  | 'levelHint'
  | 'levelPlus'
>;

interface PartyPriceProps {
  readonly tour: BookableTour;
  readonly words: Words;
  readonly locale: string;
}

const PERSON = 'M12 12.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm-7 11c0-5 3-8.5 7-8.5s7 3.5 7 8.5Z';

/** The party as people: tap the third one and the party is three. A range input says the same to a keyboard. */
function PartyRow({ count, max, onChange }: { count: number; max: number; onChange: (count: number) => void }) {
  return (
    <div aria-hidden="true" className="flex gap-0.5">
      {Array.from({ length: max }, (_, at) => (
        <button key={at} type="button" tabIndex={-1} onClick={() => onChange(at + 1)} className="min-w-0 flex-1 py-1">
          <svg
            viewBox="0 0 24 24"
            className={`party-person mx-auto h-auto w-full max-w-9 ${at < count ? 'is-in' : ''}`}
          >
            <path d={PERSON} />
          </svg>
        </button>
      ))}
    </div>
  );
}

/** One person's price at every size of party, as bars, with the chosen size marked. */
function PriceBars({ tour, count, max }: { tour: BookableTour; count: number; max: number }) {
  const prices = Array.from({ length: max }, (_, at) => pricePerPerson(tour, at + 1) ?? 0);
  const top = Math.max(...prices);
  return (
    <div aria-hidden="true" className="mt-9 flex h-28 items-end gap-1.5" dir="ltr">
      {prices.map((price, at) => (
        <span
          key={at}
          className={`party-bar relative flex-1 rounded-t-md ${at + 1 === count ? 'is-in' : ''}`}
          style={{ height: `${Math.round((price / top) * 100)}%` }}
        >
          {at + 1 === count && (
            <b className="absolute -top-7 left-1/2 -translate-x-1/2 text-base tabular-nums">{formatUsd(price)}</b>
          )}
        </span>
      ))}
    </div>
  );
}

function LevelPrices({ tour, words, locale, count }: PartyPriceProps & { count: number }) {
  const levels = tour.levels ?? [];
  return (
    <>
      <h3 className="mt-8 text-xl font-semibold">{words.levelsTitle}</h3>
      <p className="mt-1 max-w-prose text-muted">{words.levelHint}</p>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {levels.map((level) => {
          const under = levelUnder(levels, level.id);
          return (
            <li
              key={level.id}
              className={`rounded-2xl border p-4 ${level.suggested ? 'order-first border-accent bg-accent/5 md:order-none' : 'border-line'}`}
            >
              <p className="text-lg font-semibold">{nameOf(level, locale)}</p>
              <p className="mt-1">
                <bdi className="text-2xl font-semibold">{formatUsd(pricePerPerson(tour, count, level) ?? 0)}</bdi>{' '}
                <span className="text-sm text-muted">{words.priceEach}</span>
              </p>
              {under && <p className="mt-3 text-sm">{words.levelPlus.replace('{name}', nameOf(under, locale))}</p>}
              <ul className="mt-2 space-y-1.5 text-sm">
                {includesOf(level, locale).map((line) => (
                  <li key={line} className="flex gap-2">
                    <span aria-hidden="true" className="text-accent">
                      ✓
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/**
 * What the tour costs by how many are going, drawn: the price list as something to touch. Every figure is the team's
 * own price list; a tour that is not sold online has none and does not show this. A client component because the size
 * of the party is state.
 */
export function PartyPrice(props: PartyPriceProps) {
  const { tour, words } = props;
  const [count, setCount] = useState(2);
  const max = Math.min(tour.maxPartySize, 12);
  const each = pricePerPerson(tour, count) ?? 0;
  const single = (tour.levels ?? []).length === 0;
  return (
    <section className="mt-10 rounded-2xl border border-line bg-paper p-5 sm:p-7">
      <h2 className="text-2xl font-semibold">{words.priceTitle}</h2>
      <p className="mt-2 max-w-prose text-muted">{words.priceHint}</p>
      <div className="mt-5 grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <PartyRow count={count} max={max} onChange={setCount} />
          <label className="mt-3 block text-sm font-medium">
            {words.people}: <output className="tabular-nums">{count}</output>
            <input
              type="range"
              min={1}
              max={max}
              value={count}
              onChange={(event) => setCount(Number(event.target.value))}
              className="mt-2 block h-8 w-full accent-[rgb(var(--accent))]"
            />
          </label>
        </div>
        <div>
          {single && (
            <p aria-live="polite">
              <bdi className="text-4xl font-semibold tabular-nums">{formatUsd(each)}</bdi>{' '}
              <span className="text-muted">{words.priceEach}</span>
              <span className="mt-1 block text-sm text-muted">
                {words.priceAll.replace('{price}', formatUsd(each * count))}
              </span>
            </p>
          )}
          <PriceBars tour={tour} count={count} max={max} />
        </div>
      </div>
      {!single && <LevelPrices {...props} count={count} />}
      <p className="mt-5 text-sm text-muted">
        {tour.childPercent !== undefined &&
          tour.childPercent < 100 &&
          `${words.priceChild.replace('{percent}', String(tour.childPercent))} `}
        {words.priceNote}
      </p>
    </section>
  );
}
