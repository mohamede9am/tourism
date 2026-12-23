'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import type { PlannerData, PlannerDay, PlannerMonth } from '@/lib/home-data';

export interface PlannerCopy {
  readonly days: string;
  readonly month: string;
  readonly anyMonth: string;
  readonly day: string;
  readonly add: string;
  readonly open: string;
  readonly ask: string;
  readonly about: string;
  readonly aboutMonth: string;
  readonly weather: string;
  readonly cool: string;
  readonly warm: string;
  readonly hot: string;
  readonly source: string;
}

const fill = (template: string, values: Readonly<Record<string, string | number>>): string =>
  template.replace(/\{(\w+)\}/g, (_match, key: string) => String(values[key] ?? ''));

/** The top of the scale the month's range is drawn on, in °C: above the hottest average high of the year. */
const SCALE_MAX = 40;
const adviceOf = (month: PlannerMonth, copy: PlannerCopy): string =>
  month.high >= 32 ? copy.hot : month.high >= 26 ? copy.warm : copy.cool;

const CHIP = 'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors';
const chip = (on: boolean): string =>
  `${CHIP} ${on ? 'border-accent bg-accent text-paper' : 'border-line bg-paper hover:border-ink/40'}`;

interface DayCardProps {
  readonly day: PlannerDay;
  readonly label: string;
  readonly add: string;
  /** Part of the chosen plan. A day that is not is shown as an offer to add it. */
  readonly on: boolean;
  /** The visitor has already chosen something, so a day that joins the plan may move into place. */
  readonly fresh: boolean;
  pick(): void;
}

function DayCard({ day, label, add, on, fresh, pick }: DayCardProps) {
  if (!on) {
    return (
      <li className="min-w-[13rem] flex-1 snap-start">
        <button
          type="button"
          onClick={pick}
          className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-dashed border-ink/25 text-start text-muted transition-colors hover:border-accent hover:text-ink"
        >
          {day.photo && (
            <img
              src={day.photo.src}
              srcSet={day.photo.srcSet}
              sizes="(min-width: 1024px) 220px, 60vw"
              width={day.photo.width}
              height={day.photo.height}
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full bg-line object-cover opacity-40 grayscale transition duration-300 group-hover:opacity-90 group-hover:grayscale-0"
            />
          )}
          <span className="mt-auto px-4 pt-3 text-sm font-medium text-accent">+ {add}</span>
          <span className="mt-1 line-clamp-2 px-4 pb-4 text-sm">{day.stops.join(' · ') || day.title}</span>
        </button>
      </li>
    );
  }
  return (
    <li className={`min-w-[13rem] flex-1 snap-start ${fresh ? 'planner-day' : ''}`}>
      <Link
        href={day.path}
        className="lift flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper"
      >
        {day.photo && (
          <img
            src={day.photo.src}
            srcSet={day.photo.srcSet}
            sizes="(min-width: 1024px) 220px, 60vw"
            width={day.photo.width}
            height={day.photo.height}
            alt={day.photo.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full bg-line object-cover"
          />
        )}
        <span className="flex flex-1 flex-col p-4">
          <span className="text-sm font-semibold text-accent">{label}</span>
          <span className="mt-1 line-clamp-2 font-semibold leading-snug">{day.stops.join(' · ') || day.title}</span>
          <span className="mt-auto pt-2 text-sm text-muted">{day.durationText}</span>
        </span>
      </Link>
    </li>
  );
}

function Weather({
  month,
  copy,
  source,
}: {
  month: PlannerMonth;
  copy: PlannerCopy;
  source: PlannerData['climateSource'];
}) {
  const start = (month.low / SCALE_MAX) * 100;
  const width = ((month.high - month.low) / SCALE_MAX) * 100;
  return (
    <div className="mt-5 rounded-xl bg-canvas p-4">
      <p className="font-medium">
        {fill(copy.weather, { month: month.name, low: Math.round(month.low), high: Math.round(month.high) })}{' '}
        <span className="font-normal text-muted">{adviceOf(month, copy)}</span>
      </p>
      <div className="relative mt-3 h-2 rounded-full bg-line" aria-hidden="true">
        <span
          className="absolute inset-y-0 rounded-full bg-accent transition-all duration-300"
          style={{ insetInlineStart: `${start}%`, width: `${width}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">
        <a href={source.url} rel="noopener nofollow" className="underline underline-offset-2">
          {copy.source}
        </a>
      </p>
    </div>
  );
}

/**
 * The home page's planner: the visitor says how many days they have and, if they know it, the month; the days,
 * the weather and the two buttons follow. Everything it shows was built on the server from the site's own plans.
 */
export function TripPlanner({ data, copy }: { data: PlannerData; copy: PlannerCopy }) {
  const [count, setCount] = useState(Math.min(2, data.days.length));
  const [monthIndex, setMonthIndex] = useState<number | null>(null);
  // Days animate in only after the visitor has chosen something: nothing moves by itself when the page loads.
  const [touched, setTouched] = useState(false);
  const choose = (days: number): void => {
    setTouched(true);
    setCount(days);
  };
  const group = useId();
  const plan = data.plans.find((item) => item.days === count);
  const month = monthIndex === null ? undefined : data.months[monthIndex];
  const about = plan ? fill(month ? copy.aboutMonth : copy.about, { plan: plan.name, month: month?.name ?? '' }) : '';

  return (
    <div className="rounded-2xl border border-line bg-paper p-5 sm:p-7">
      <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-10">
        <fieldset className="min-w-0">
          <legend className="text-sm font-semibold">{copy.days}</legend>
          <div className="mt-2 flex rounded-full border border-line bg-canvas p-1 lg:inline-flex">
            {data.plans.map((item) => (
              <label key={item.days} className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name={group}
                  value={item.days}
                  checked={item.days === count}
                  onChange={() => choose(item.days)}
                  className="peer sr-only"
                />
                <span className="block whitespace-nowrap rounded-full px-2 py-2 text-center text-sm font-medium transition-colors sm:px-4 peer-checked:bg-accent peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                  {item.name}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="min-w-0">
          <p className="text-sm font-semibold" id={`${group}-month`}>
            {copy.month}
          </p>
          <div
            role="group"
            aria-labelledby={`${group}-month`}
            className="-mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible"
          >
            <button
              type="button"
              aria-pressed={monthIndex === null}
              onClick={() => setMonthIndex(null)}
              className={`${chip(monthIndex === null)} shrink-0`}
            >
              {copy.anyMonth}
            </button>
            {data.months.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={monthIndex === index}
                onClick={() => setMonthIndex(index)}
                className={`${chip(monthIndex === index)} shrink-0`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div aria-live="polite">{month && <Weather month={month} copy={copy} source={data.climateSource} />}</div>

      <ol className="-mx-1 mt-6 flex snap-x gap-3 overflow-x-auto px-1 pb-2 lg:overflow-visible">
        {data.days.map((day, index) => (
          <DayCard
            key={day.id}
            day={day}
            label={fill(copy.day, { n: index + 1 })}
            add={fill(copy.add, { n: index + 1 })}
            on={index < count}
            fresh={touched}
            pick={() => choose(index + 1)}
          />
        ))}
      </ol>

      {plan && (
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={plan.path} className="inline-flex rounded-md bg-accent px-5 py-3 font-medium text-paper">
            {copy.open}
          </Link>
          <Link
            href={`${data.askPath}?about=${encodeURIComponent(about)}`}
            className="inline-flex rounded-md border border-ink/25 bg-paper px-5 py-3 font-medium hover:border-ink"
          >
            {copy.ask}
          </Link>
        </div>
      )}
    </div>
  );
}
