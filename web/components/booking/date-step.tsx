'use client';

import type { Availability, DayView, Party } from '@/lib/booking/api';
import { errorText, type BookingCopy } from '@/lib/booking/copy';
import { formatDay, formatUsd } from '@/lib/booking/dates';
import { Calendar } from './calendar';
import { PRIMARY, Stepper } from './steps';
import type { useAvailability } from './use-availability';

type CalendarState = ReturnType<typeof useAvailability>;

interface DateStepProps {
  readonly copy: BookingCopy;
  readonly locale: string;
  readonly party: Party;
  readonly calendar: CalendarState;
  readonly selected: DayView | null;
  readonly groupHref: string;
  readonly onParty: (party: Party) => void;
  readonly onSelect: (date: string | null) => void;
  readonly onContinue: () => void;
}

const CHIP = 'rounded-full border border-line bg-paper px-3 py-1.5 text-sm hover:border-accent';

type PartyPickerProps = Pick<DateStepProps, 'copy' | 'party' | 'groupHref' | 'onParty'> & { data: Availability | null };

/** Adults and children, and what to do when the group is larger than online booking takes. */
function PartyPicker({ copy, party, groupHref, onParty, data }: PartyPickerProps) {
  const max = data?.maxPartySize ?? 12;
  const showChildNote = data?.childPercent !== undefined && party.children > 0;
  return (
    <div className="space-y-4">
      <Stepper
        label={copy.adults}
        value={party.adults}
        min={1}
        max={Math.max(max - party.children, 1)}
        copy={copy}
        onChange={(adults) => onParty({ ...party, adults })}
      />
      <Stepper
        label={copy.children}
        value={party.children}
        min={0}
        max={Math.max(max - party.adults, 0)}
        copy={copy}
        onChange={(children) => onParty({ ...party, children })}
      />
      {showChildNote && (
        <p className="text-sm text-muted">{copy.childNote.replace('{percent}', String(data.childPercent))}</p>
      )}
      {data?.fits === false && (
        <div className="rounded-2xl border border-line bg-paper p-4 text-sm">
          <p>{copy.tooLarge.replace('{max}', String(max))}</p>
          <a
            href={`${groupHref}&adults=${party.adults}`}
            className="mt-2 inline-block font-medium text-accent underline underline-offset-4"
          >
            {copy.askGroup}
          </a>
        </div>
      )}
    </div>
  );
}

interface ChipsProps {
  readonly copy: BookingCopy;
  readonly locale: string;
  readonly suggestions: NonNullable<Availability['suggestions']>;
  readonly onJump: (date: string) => void;
}

/** The days worth a look, so nobody has to hunt through the months: the first open one, and the cheapest. */
function SuggestionChips({ copy, locale, suggestions, onJump }: ChipsProps) {
  const items = [
    { label: copy.earliest, date: suggestions.earliest },
    { label: copy.cheapest, date: suggestions.cheapest },
  ].flatMap((item) => (item.date ? [{ label: item.label, date: item.date }] : []));
  return (
    <div className="mb-3 flex min-h-9 flex-wrap gap-2">
      {items.map((item) => (
        <button key={item.label} type="button" className={CHIP} onClick={() => onJump(item.date)}>
          {item.label}: {formatDay(item.date, locale, 'short')}
        </button>
      ))}
    </div>
  );
}

/** The line under the calendar: a problem, a wait, or that the month has nothing open. */
const statusLine = (calendar: CalendarState, copy: BookingCopy): string => {
  if (calendar.error) return errorText(copy, calendar.error);
  if (calendar.loading) return copy.loading;
  const anyOpen = [...calendar.days.values()].some((day) => day.totalMinor !== undefined);
  return anyOpen || calendar.data?.fits === false ? '' : copy.noDays;
};

const tagText = (day: DayView, locale: string): string => {
  if (!day.tag) return '';
  return locale.startsWith('ar') && day.tag.ar ? day.tag.ar : day.tag.en;
};

interface ChosenDayProps {
  readonly copy: BookingCopy;
  readonly locale: string;
  readonly day: DayView;
  readonly startTime: string | undefined;
  /** The tour is sold at levels, so this is the price of the first and the choice comes next. */
  readonly from: boolean;
}

function ChosenDay({ copy, locale, day, startTime, from }: ChosenDayProps) {
  const tag = tagText(day, locale);
  const start = startTime ? ` · ${copy.startsAt.replace('{time}', startTime)}` : '';
  return (
    <>
      <p className="flex items-baseline justify-between gap-4">
        <span className="font-medium">{formatDay(day.date, locale)}</span>
        <span className="whitespace-nowrap">
          {from && <span className="text-sm text-muted">{copy.from} </span>}
          <bdi className="text-2xl font-semibold">{formatUsd(day.totalMinor ?? 0)}</bdi>
        </span>
      </p>
      <p className="text-sm text-muted">
        {copy.states[day.state]}
        {start}
      </p>
      {tag && <p className="mt-2 text-sm text-gold">{tag}</p>}
    </>
  );
}

/** The party, then the days it can go, with the days worth a look pointed out above the calendar. */
export function DateStep(props: DateStepProps) {
  const { copy, locale, calendar, selected } = props;
  const jump = (date: string) => {
    calendar.goTo(date);
    props.onSelect(date);
  };

  return (
    <div className="grid gap-6 md:grid-cols-[16rem_1fr]">
      <PartyPicker
        copy={copy}
        party={props.party}
        groupHref={props.groupHref}
        onParty={props.onParty}
        data={calendar.data}
      />
      <div>
        <SuggestionChips copy={copy} locale={locale} suggestions={calendar.data?.suggestions ?? {}} onJump={jump} />
        <div className={`transition-opacity ${calendar.loading ? 'opacity-60' : ''}`} aria-busy={calendar.loading}>
          <Calendar
            month={calendar.month}
            days={calendar.days}
            selected={selected?.date ?? null}
            locale={locale}
            copy={copy}
            canGoBack={calendar.canGoBack}
            canGoOn={calendar.canGoOn}
            onSelect={props.onSelect}
            onMonth={calendar.step}
          />
        </div>
        <p className="mt-3 min-h-6 text-sm text-muted" role="status">
          {statusLine(calendar, copy)}
        </p>
        <div className="mt-2 rounded-2xl border border-line bg-paper p-4">
          {selected ? (
            <ChosenDay
              copy={copy}
              locale={locale}
              day={selected}
              startTime={calendar.data?.startTime}
              from={Boolean(calendar.data?.levels?.length)}
            />
          ) : (
            <p className="text-muted">{copy.pickDay}</p>
          )}
          <button type="button" className={`${PRIMARY} mt-4`} disabled={!selected} onClick={props.onContinue}>
            {copy.continue}
          </button>
        </div>
      </div>
    </div>
  );
}
