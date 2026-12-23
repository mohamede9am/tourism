import type { MonthNormal } from '@/lib/trip-data';
import { MAX_DAYS, type Pace } from '@/lib/trip';
import { daysText, fillIn, type TripCopy } from '@/lib/trip-copy';

interface StayProps {
  readonly copy: TripCopy;
  readonly stay: number | null;
  setStay(days: number | null): void;
}

/** Any number of days, or none: the visitor is never asked to fit a ready-made length. */
export function Stay({ copy, stay, setStay }: StayProps) {
  const step = (by: number): void => setStay(Math.min(MAX_DAYS, Math.max(1, (stay ?? (by > 0 ? 0 : 2)) + by)));
  return (
    <section>
      <h3 className="text-lg font-semibold">{copy.stay}</h3>
      <div className="mt-3 flex items-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={stay === 1}
          aria-label={copy.less}
          className="trip-step"
        >
          −
        </button>
        <output className="trip-count" aria-live="polite">
          {stay === null ? copy.open : daysText(copy, stay)}
        </output>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={stay === MAX_DAYS}
          aria-label={copy.more}
          className="trip-step"
        >
          +
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {copy.quick.map(([days, label]) => (
          <button
            key={days}
            type="button"
            aria-pressed={stay === days}
            onClick={() => setStay(days)}
            className="trip-pill"
          >
            {label}
          </button>
        ))}
        <button type="button" aria-pressed={stay === null} onClick={() => setStay(null)} className="trip-pill">
          {copy.open}
        </button>
      </div>
    </section>
  );
}

export function PaceChoice({ copy, pace, setPace }: { copy: TripCopy; pace: Pace; setPace(pace: Pace): void }) {
  return (
    <section>
      <h3 className="text-lg font-semibold">{copy.pace}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {(Object.keys(copy.paces) as Pace[]).map((id) => (
          <button key={id} type="button" aria-pressed={pace === id} onClick={() => setPace(id)} className="trip-pill">
            {copy.paces[id][0]}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">{copy.paces[pace][1]}</p>
    </section>
  );
}

const adviceOf = ({ high }: MonthNormal, copy: TripCopy): string => {
  if (high >= 32) return copy.hot;
  return high >= 26 ? copy.warm : copy.cool;
};

interface WhenProps {
  readonly copy: TripCopy;
  readonly months: readonly MonthNormal[];
  readonly month: number | null;
  readonly sourceUrl: string;
  setMonth(month: number | null): void;
}

export function When({ copy, months, month, sourceUrl, setMonth }: WhenProps) {
  const normal = month === null ? undefined : months[month];
  return (
    <section>
      <h3 className="text-lg font-semibold">
        <label htmlFor="trip-month">{copy.month}</label>
      </h3>
      <select
        id="trip-month"
        value={month ?? ''}
        onChange={({ target }) => setMonth(target.value === '' ? null : Number(target.value))}
        className="mt-3 w-full rounded-2xl border border-line bg-paper px-3 py-3 sm:max-w-xs"
      >
        <option value="">{copy.anyMonth}</option>
        {months.map((item, index) => (
          <option key={item.name} value={index}>
            {item.name}
          </option>
        ))}
      </select>
      <p className="mt-2 text-sm text-muted" aria-live="polite">
        {normal && (
          <>
            {fillIn(copy.weather, { low: Math.round(normal.low), high: Math.round(normal.high) })}{' '}
            {adviceOf(normal, copy)}{' '}
            <a href={sourceUrl} rel="noopener nofollow" className="underline underline-offset-2">
              {copy.source}
            </a>
          </>
        )}
      </p>
    </section>
  );
}
