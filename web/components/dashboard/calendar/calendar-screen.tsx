'use client';

import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { api, query } from '@/lib/dashboard/api';
import { BOOKING_SOURCES, SOURCE_DOT, type Booking, type BookingStatus, type CalendarDay } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button, cn } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Badge, LoadError, PageHeader } from '../ui/misc';
import { useResourceMutations } from '../use-resource';
import { BookingForm } from './booking-form';
import { formatDay, formatMonth, monthGrid, monthStart, shiftMonth, today } from './dates';
import { MonthGrid } from './month-grid';

const STATUS_TONE: Readonly<Record<BookingStatus, 'primary' | 'gold' | 'muted' | 'danger'>> = {
  confirmed: 'primary',
  pending: 'gold',
  completed: 'muted',
  cancelled: 'danger',
};

function BookingRow({ booking }: { booking: Booking }) {
  const { t } = useDash();
  return (
    <li className={cn('py-3.5', booking.status === 'cancelled' && 'opacity-55')}>
      <div className="flex items-start justify-between gap-3">
        <p className="font-medium">{booking.itemTitle}</p>
        <Badge tone={STATUS_TONE[booking.status]}>{t.calendar.statuses[booking.status]}</Badge>
      </div>
      <p className="mt-1 text-sm text-muted">
        {booking.customerName} · {booking.partySize} {t.calendar.guests}
      </p>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className={cn('h-2 w-2 rounded-full', SOURCE_DOT[booking.source])} aria-hidden="true" />
          {t.calendar.sources[booking.source]}
        </span>
        <span dir="ltr" className="tabular-nums">
          {booking.reference}
        </span>
        {booking.pickup && <span>{booking.pickup}</span>}
      </p>
    </li>
  );
}

function Legend() {
  const { t } = useDash();
  return (
    <ul aria-label={t.calendar.legend} className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
      {BOOKING_SOURCES.map((source) => (
        <li key={source} className="inline-flex items-center gap-1.5">
          <span className={cn('h-2 w-2 rounded-full', SOURCE_DOT[source])} aria-hidden="true" />
          {t.calendar.sources[source]}
        </li>
      ))}
    </ul>
  );
}

interface DayPanelProps {
  readonly day: string | null;
  readonly bookings: readonly Booking[];
  readonly onClose: () => void;
  readonly onAdd: () => void;
}

/** Everyone booked on one day: a side panel on a wide screen, a bottom sheet on a phone. */
function DayPanel({ day, bookings, onClose, onAdd }: DayPanelProps) {
  const { t, locale } = useDash();
  return (
    <Dialog open={day !== null} onClose={onClose} title={day ? formatDay(day, locale) : ''} variant="sheet">
      {bookings.length > 0 ? (
        <ul className="-mt-2 divide-y divide-line">
          {bookings.map((booking) => (
            <BookingRow key={booking.id} booking={booking} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">{t.calendar.noBookings}</p>
      )}
      <Button variant="outline" className="mt-5 w-full" onClick={onAdd}>
        <Plus size={18} aria-hidden="true" />
        {t.calendar.new}
      </Button>
    </Dialog>
  );
}

/** Left and right swap in Arabic: "next" points left and the month slides the other way. */
const useDirection = () => {
  const { dir } = useDash();
  const rtl = dir === 'rtl';
  return { sign: rtl ? -1 : 1, Previous: rtl ? ChevronRight : ChevronLeft, Next: rtl ? ChevronLeft : ChevronRight };
};

export function CalendarScreen() {
  const { t, locale } = useDash();
  const { sign, Previous, Next } = useDirection();
  const [month, setMonth] = useState(() => monthStart(today()));
  const [direction, setDirection] = useState(1);
  const [selected, setSelected] = useState<string | null>(null);
  const [creating, setCreating] = useState<string | null>(null);

  const grid = monthGrid(month, locale);
  const range = { from: grid.at(0) ?? month, to: grid.at(-1) ?? month };
  const calendar = useQuery({
    queryKey: ['bookings', 'calendar', range.from, range.to],
    queryFn: () => api<{ days: CalendarDay[] }>(`/bookings/calendar${query(range)}`),
  });
  const days = useMemo(() => new Map((calendar.data?.days ?? []).map((day) => [day.date, day])), [calendar.data]);
  const { save } = useResourceMutations<Record<string, unknown>>('/bookings', 'bookings');

  const move = (by: number) => {
    setDirection(by);
    setMonth((current) => (by === 0 ? monthStart(today()) : shiftMonth(current, by)));
  };
  const slide = direction * sign * 24;
  const bookingsOn = days.get(selected ?? '')?.bookings ?? [];

  return (
    <>
      <PageHeader
        title={t.calendar.title}
        action={
          <Button onClick={() => setCreating(today())}>
            <Plus size={18} aria-hidden="true" />
            {t.calendar.new}
          </Button>
        }
      />
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold" aria-live="polite">
          {formatMonth(month, locale)}
        </h2>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" onClick={() => move(0)}>
            {t.calendar.today}
          </Button>
          <Button variant="quiet" size="icon" onClick={() => move(-1)} aria-label={t.calendar.prev}>
            <Previous size={18} aria-hidden="true" />
          </Button>
          <Button variant="quiet" size="icon" onClick={() => move(1)} aria-label={t.calendar.next}>
            <Next size={18} aria-hidden="true" />
          </Button>
        </div>
      </div>

      {calendar.isError && <LoadError onRetry={() => void calendar.refetch()} />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={month}
          initial={{ opacity: 0, x: slide }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -slide }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
        >
          <MonthGrid month={month} days={days} onSelect={setSelected} />
        </motion.div>
      </AnimatePresence>
      <Legend />

      <DayPanel
        day={selected}
        bookings={bookingsOn}
        onClose={() => setSelected(null)}
        onAdd={() => {
          setCreating(selected);
          setSelected(null);
        }}
      />

      <Dialog open={creating !== null} onClose={() => setCreating(null)} title={t.calendar.new}>
        <BookingForm
          key={creating ?? 'none'}
          date={creating ?? today()}
          busy={save.isPending}
          onSubmit={(body) => save.mutate({ body }, { onSuccess: () => setCreating(null) })}
          onCancel={() => setCreating(null)}
        />
      </Dialog>
    </>
  );
}
