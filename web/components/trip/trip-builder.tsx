'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { clearTheWay } from '@/components/motion/clear-the-way';
import type { TripData } from '@/lib/trip-data';
import { planTrip, type Pace } from '@/lib/trip';
import { daysText, type TripCopy } from '@/lib/trip-copy';
import { TripPlaces } from './trip-places';
import { TripPlan } from './trip-plan';
import { PaceChoice, Stay, When } from './trip-stay';
import './trip.css';

/** It opens with a few places chosen, so the plan and the map show what they do before the first touch. */
const FIRST = ['giza-pyramids', 'sphinx', 'gem', 'citadel', 'khan-el-khalili'];

/**
 * The visitor's own trip: any length, any places, any order. Every choice is weighed here in the browser from what
 * the server sent, and what comes out is a request, never a fixed programme.
 */
export function TripBuilder({ data, copy }: { data: TripData; copy: TripCopy }) {
  const [stay, setStay] = useState<number | null>(null);
  const [month, setMonth] = useState<number | null>(null);
  const [pace, setPace] = useState<Pace>('balanced');
  const [chosen, setChosen] = useState<ReadonlySet<string>>(() => new Set(FIRST));
  const self = useRef<HTMLDivElement>(null);
  useEffect(() => (self.current ? clearTheWay(self.current, 'data-in-trip') : undefined), []);
  const days = useMemo(
    () =>
      planTrip(
        data.places.filter((place) => chosen.has(place.id)),
        pace,
      ),
    [data.places, chosen, pace],
  );
  const set = (ids: readonly string[], on: boolean): void =>
    setChosen((now) => new Set(on ? [...now, ...ids] : [...now].filter((id) => !ids.includes(id))));

  return (
    <div ref={self} className="trip">
      <div className="trip-choices">
        <Stay copy={copy} stay={stay} setStay={setStay} />
        <section>
          <h3 className="mb-3 text-lg font-semibold">{copy.places}</h3>
          <TripPlaces copy={copy} places={data.places} chosen={chosen} set={set} />
        </section>
        <div className="grid gap-8 sm:grid-cols-2">
          <PaceChoice copy={copy} pace={pace} setPace={setPace} />
          <When copy={copy} months={data.months} month={month} sourceUrl={data.climateUrl} setMonth={setMonth} />
        </div>
      </div>
      <TripPlan
        copy={copy}
        places={data.places}
        days={days}
        stay={stay}
        askPath={data.askPath}
        monthName={month === null ? '' : (data.months[month]?.name ?? '')}
        stretch={setStay}
      />
      {/* On a phone the plan is below the pictures, so what it comes to follows the thumb. */}
      <Link href="#trip-plan" className="trip-bar">
        <span>{copy.plan}</span>
        <b>{days.length === 0 ? '0' : daysText(copy, days.length)}</b>
      </Link>
    </div>
  );
}
