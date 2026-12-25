'use client';

import type { DayView, LevelOffer } from '@/lib/booking/api';
import type { BookingCopy } from '@/lib/booking/copy';
import { formatUsd } from '@/lib/booking/dates';
import { includesOf, levelUnder } from '@/lib/booking/party-price';
import { nameOf } from '@/lib/booking/words';
import { QUIET } from './steps';

interface LevelStepProps {
  readonly copy: BookingCopy;
  readonly locale: string;
  readonly day: DayView;
  readonly levels: readonly LevelOffer[];
  readonly people: number;
  readonly onPick: (id: string) => void;
  readonly onBack: () => void;
}

/**
 * The levels side by side, each with its total for this party on this day. None is chosen beforehand: one tap picks a
 * level and goes on, and nobody pays for more than they pointed at. On a phone the suggested one is at the top.
 */
export function LevelStep({ copy, locale, day, levels, people, onPick, onBack }: LevelStepProps) {
  return (
    <div>
      <h3 className="text-xl font-semibold">{copy.levelTitle}</h3>
      <p className="mt-1 max-w-prose text-muted">{copy.levelHint}</p>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {levels.map((level) => {
          const total = day.byLevel?.[level.id] ?? day.totalMinor ?? 0;
          const under = levelUnder(levels, level.id);
          const name = nameOf(level, locale);
          return (
            <li
              key={level.id}
              className={`flex flex-col rounded-2xl border bg-paper p-4 ${level.suggested ? 'order-first border-accent md:order-none md:-mt-2 md:mb-2' : 'border-line'}`}
            >
              <p className="text-lg font-semibold">{name}</p>
              <p className="mt-1 text-2xl font-semibold">
                <bdi>{formatUsd(total)}</bdi>
              </p>
              {people > 1 && (
                <p className="text-sm text-muted">
                  {copy.perPerson.replace('{price}', formatUsd(Math.round(total / people)))}
                </p>
              )}
              {under && <p className="mt-3 text-sm">{copy.levelPlus.replace('{name}', nameOf(under, locale))}</p>}
              <ul className="mt-2 flex-1 space-y-1.5 text-sm">
                {includesOf(level, locale).map((line) => (
                  <li key={line} className="flex gap-2">
                    <span aria-hidden="true" className="text-accent">
                      ✓
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onPick(level.id)}
                className={`mt-4 w-full rounded-full px-4 py-2.5 font-medium ${level.suggested ? 'bg-accent text-paper' : 'border border-line'}`}
              >
                {copy.levelPick.replace('{name}', name)}
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" className={`${QUIET} mt-6`} onClick={onBack}>
        {copy.back}
      </button>
    </div>
  );
}
