import type { SectionCode } from '@siyaha/seo-core';
import type { CSSProperties } from 'react';
import type { ItineraryStop } from '@/lib/content/types';
import { dayPlan, hoursAndMinutes } from '@/lib/day-plan';
import { dictionary } from '@/lib/i18n';

type Kind = NonNullable<ItineraryStop['kind']>;

const FILL: Readonly<Record<Kind, string>> = {
  visit: 'bg-accent',
  meal: 'bg-gold',
  pickup: 'bg-ink/40',
  dropoff: 'bg-ink/40',
};

/**
 * The day as one bar, drawn to scale: each stop as long as the time spent there, and the road between stops as the
 * gaps. It answers the question a programme list does not: how much of the day is at the places, and how much is
 * getting to them. Every number is the programme's own.
 */
export function DayStrip({ section, stops }: { section: SectionCode; stops: readonly ItineraryStop[] }) {
  const plan = dayPlan(stops);
  if (!plan) return null;
  const t = dictionary(section);
  const words = { hour: t.hourShort, minute: t.minuteShort };
  const all: readonly { kind: Kind | 'road'; label: string; minutes: number }[] = [
    { kind: 'visit', label: t.dayAtPlaces, minutes: plan.visitMinutes },
    { kind: 'meal', label: t.dayMeal, minutes: plan.mealMinutes },
    { kind: 'road', label: t.dayOnRoad, minutes: plan.roadMinutes },
  ];
  const legend = all.filter((item) => item.minutes > 0);
  return (
    <figure data-figure className="mb-6 border-b border-line pb-6">
      <figcaption className="font-semibold">{t.dayStripTitle}</figcaption>
      <div className="mt-3 flex justify-between text-sm tabular-nums text-muted">
        <span dir="ltr">{plan.startTime}</span>
        <span dir="ltr">{plan.endTime}</span>
      </div>
      <div className="relative mt-1 h-7 overflow-hidden rounded-md bg-line/60" aria-hidden="true">
        {plan.parts.map((part, index) => (
          <span
            key={`${part.time}${part.name}`}
            title={`${part.time} ${part.name}`}
            className={`anim-grow absolute inset-y-0 min-w-0.5 ${FILL[part.kind]}`}
            style={{ insetInlineStart: `${part.start}%`, width: `${part.width}%`, '--i': index } as CSSProperties}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        {legend.map((item) => (
          <li key={item.kind} className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-sm ${item.kind === 'road' ? 'bg-line' : FILL[item.kind]}`}
              aria-hidden="true"
            />
            <span className="text-muted">{item.label}</span>
            <span className="font-medium tabular-nums">{hoursAndMinutes(item.minutes, words)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
