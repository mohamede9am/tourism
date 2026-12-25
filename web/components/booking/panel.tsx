'use client';

import { useEffect, useRef, useState } from 'react';
import type { DayView, ExtraOffer, Party } from '@/lib/booking/api';
import { bookingCopy, errorText, localeOf, type BookingCopy } from '@/lib/booking/copy';
import { formatUsd } from '@/lib/booking/dates';
import { nameOf } from '@/lib/booking/words';
import { CodeField, ExtrasPicker } from './add-ons';
import { DateStep } from './date-step';
import { LevelStep } from './level-step';
import {
  DetailsForm,
  EMPTY_DETAILS,
  PRIMARY,
  Progress,
  ProviderPicker,
  QUIET,
  detailErrors,
  type Details,
} from './steps';
import { Summary } from './summary';
import { useAvailability } from './use-availability';
import { useCheckout } from './use-checkout';
import { useQuote, type QuoteState } from './use-quote';

export interface BookingPanelProps {
  readonly section: string;
  readonly tourRef: string;
  readonly title: string;
  /** The guide languages of the tour, with their names in the page's language. */
  readonly languages: readonly { code: string; name: string }[];
  /** Where a group too large for online booking is sent: the planner, with the tour already named in its query. */
  readonly groupHref: string;
  readonly onClose: () => void;
}

type Step = 'date' | 'level' | 'details' | 'payment';

/** The steps of this tour, in order. One sold a single way has no level to choose. */
const stepsFor = (hasLevels: boolean): readonly Step[] =>
  hasLevels ? ['date', 'level', 'details', 'payment'] : ['date', 'details', 'payment'];

interface LaterStepsProps {
  readonly copy: BookingCopy;
  readonly paying: boolean;
  readonly locale: string;
  readonly party: Party;
  readonly offers: readonly ExtraOffer[];
  readonly price: QuoteState;
  readonly details: Details;
  readonly checked: boolean;
  readonly languages: BookingPanelProps['languages'];
  readonly checkout: ReturnType<typeof useCheckout>;
  readonly onDetails: (details: Details) => void;
  readonly onBack: () => void;
  readonly onNext: () => void;
}

/** The details form, then the choice of how to pay. The same two buttons sit under both. */
function LaterSteps(props: LaterStepsProps) {
  const { copy, paying, price, checkout } = props;
  const total = formatUsd(price.quote.totalMinor);
  const words = checkout.paying ? copy.opening : copy.pay.replace('{total}', total);
  return (
    <div>
      {!paying ? (
        <>
          <ExtrasPicker
            copy={copy}
            locale={props.locale}
            offers={props.offers}
            party={props.party}
            chosen={price.extras}
            onToggle={price.toggleExtra}
          />
          <DetailsForm
            copy={copy}
            details={props.details}
            errors={props.checked ? detailErrors(props.details, copy) : {}}
            languages={props.languages}
            whatsapp={checkout.whatsapp}
            onChange={props.onDetails}
          />
        </>
      ) : (
        <div className="space-y-4">
          <ProviderPicker
            copy={copy}
            providers={checkout.providers}
            chosen={checkout.provider}
            onChoose={checkout.setProvider}
          />
          <p className="text-sm text-muted">{copy.secure}</p>
          <p className="text-sm text-muted">{copy.questions}</p>
        </div>
      )}
      <div className="mt-6 flex gap-3">
        <button type="button" className={QUIET} onClick={props.onBack} disabled={checkout.paying}>
          {copy.back}
        </button>
        <button
          type="button"
          className={PRIMARY}
          onClick={props.onNext}
          disabled={!price.ready || (paying && (checkout.paying || !checkout.provider))}
        >
          {paying ? words : copy.continue}
        </button>
      </div>
    </div>
  );
}

/** The chosen day, when it is still one that can be booked for this party. */
const openDay = (days: ReadonlyMap<string, DayView>, date: string | null): DayView | null => {
  const day = date ? days.get(date) : undefined;
  return day && day.totalMinor !== undefined ? day : null;
};

/** The traveller's details as the API takes them: trimmed, the phone as digits, empty optional fields left out. */
const travellerOf = (details: Details) => ({
  name: details.name.trim(),
  email: details.email.trim(),
  phone: details.phone.replace(/[\s-]/g, ''),
  whatsapp: details.whatsapp,
  ...(details.guideLanguage ? { guideLanguage: details.guideLanguage } : {}),
  ...(details.pickup.trim() ? { pickup: details.pickup.trim() } : {}),
  notes: details.notes.trim(),
});

/** The step to show: the calendar again when the day is gone, the levels again when the one chosen was removed. */
const reachable = (step: Step, { hasDay, needsLevel }: { hasDay: boolean; needsLevel: boolean }): Step => {
  if (!hasDay) return 'date';
  return needsLevel && step !== 'date' ? 'level' : step;
};

/** What was chosen so far, and the calls that follow from it. */
const useBooking = ({ section, tourRef, languages }: Pick<BookingPanelProps, 'section' | 'tourRef' | 'languages'>) => {
  const copy = bookingCopy(section);
  const [party, setParty] = useState<Party>({ adults: 2, children: 0 });
  const [date, setDate] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | undefined>();
  const [step, setStep] = useState<Step>('date');
  const [details, setDetails] = useState<Details>({ ...EMPTY_DETAILS, guideLanguage: languages[0]?.code ?? '' });
  const [checked, setChecked] = useState(false);
  const calendar = useAvailability(tourRef, party);
  // A day that went or a price that moved: back to the calendar, which is asked again for the same party.
  const checkout = useCheckout(() => {
    setStep('date');
    setDate(null);
    setParty((current) => ({ ...current }));
  });
  const levels = calendar.data?.levels ?? [];
  const level = levels.find(({ id }) => id === picked);
  const day = openDay(calendar.days, date);
  const price = useQuote({ tourRef, party, day, level: level?.id });
  const steps = stepsFor(levels.length > 0);
  const shown = reachable(step, { hasDay: day !== null, needsLevel: levels.length > 0 && !level });
  const move = (by: 1 | -1) => setStep(steps[steps.indexOf(shown) + by] ?? shown);

  const next = () => {
    if (!day) return;
    setChecked(true);
    if (Object.keys(detailErrors(details, copy)).length > 0) return;
    if (shown === 'details') return move(1);
    void checkout.pay({
      tourRef,
      section,
      date: day.date,
      ...party,
      ...travellerOf(details),
      extras: price.extras,
      ...(level ? { level: level.id } : {}),
      ...(price.quote.code ? { code: price.quote.code } : {}),
      expectedTotalMinor: price.quote.totalMinor,
    });
  };
  const pickLevel = (id: string) => {
    setPicked(id);
    move(1);
  };
  const state = { party, day, level, levels, details, checked, calendar, checkout, price, steps, shown };
  return { ...state, setParty, setDate, setDetails, pickLevel, move, next };
};

type BookingState = ReturnType<typeof useBooking>;

/** The details and the payment, with what is being booked kept in view beside them. */
function LastSteps(props: Pick<BookingPanelProps, 'title' | 'languages' | 'section'> & { booking: BookingState }) {
  const { booking, title, languages } = props;
  const { party, day, level, calendar, price } = booking;
  const copy = bookingCopy(props.section);
  const locale = localeOf(props.section);
  if (!day) return null;
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_18rem]">
      <LaterSteps
        copy={copy}
        locale={locale}
        paying={booking.shown === 'payment'}
        party={party}
        offers={calendar.data?.extras ?? []}
        price={price}
        details={booking.details}
        checked={booking.checked}
        languages={languages}
        checkout={booking.checkout}
        onDetails={booking.setDetails}
        onBack={() => booking.move(-1)}
        onNext={booking.next}
      />
      <Summary
        copy={copy}
        locale={locale}
        title={title}
        day={day}
        party={party}
        quote={price.quote}
        startTime={calendar.data?.startTime}
        level={level && nameOf(level, locale)}
      >
        <CodeField copy={copy} state={price} />
      </Summary>
    </div>
  );
}

function CurrentStep(props: BookingPanelProps & { booking: BookingState }) {
  const { booking, section, title, languages, groupHref } = props;
  const { party, day, shown, calendar, checkout } = booking;
  const copy = bookingCopy(section);
  const locale = localeOf(section);
  if (shown === 'date' || !day) {
    return (
      <DateStep
        copy={copy}
        locale={locale}
        party={party}
        calendar={calendar}
        selected={day}
        groupHref={groupHref}
        onParty={(changed) => {
          booking.setParty(changed);
          checkout.clearProblem();
        }}
        onSelect={booking.setDate}
        onContinue={() => booking.move(1)}
      />
    );
  }
  if (shown !== 'level') {
    return <LastSteps booking={booking} section={section} title={title} languages={languages} />;
  }
  return (
    <LevelStep
      copy={copy}
      locale={locale}
      day={day}
      levels={booking.levels}
      people={party.adults + party.children}
      onPick={booking.pickLevel}
      onBack={() => booking.move(-1)}
    />
  );
}

/**
 * Booking inside a dialog, a step at a time: the day and the party, the level when the tour has any, the traveller's
 * details, the payment. The price shown is the one the server worked out for that day and party; paying sends it back,
 * and a price that changed in between is refused there instead of being charged.
 */
export function BookingPanel(props: BookingPanelProps) {
  const copy = bookingCopy(props.section);
  const dialog = useRef<HTMLDialogElement>(null);
  const booking = useBooking(props);
  const { shown, steps } = booking;
  const problem = booking.checkout.problem ?? booking.price.problem;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  // A new step starts at its top.
  useEffect(() => {
    dialog.current?.scrollTo({ top: 0 });
  }, [shown]);

  return (
    <dialog
      ref={dialog}
      onClose={props.onClose}
      aria-labelledby="booking-title"
      className="m-0 h-full max-h-none w-full max-w-none bg-canvas p-0 text-ink backdrop:bg-ink/60 sm:m-auto sm:h-auto sm:max-h-[92vh] sm:max-w-3xl sm:rounded-2xl"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="booking-title" className="text-2xl font-semibold">
              {copy.title}
            </h2>
            <p className="mt-1 text-muted">{props.title}</p>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} className={QUIET} aria-label={copy.close}>
            ✕
          </button>
        </div>
        <div className="mt-5">
          <Progress steps={steps.map((name) => copy.steps[name])} current={steps.indexOf(shown)} />
        </div>
        {problem && (
          <p role="alert" className="mt-4 rounded-lg border border-gold bg-paper p-4">
            {errorText(copy, problem)}
          </p>
        )}
        <div key={shown} className="booking-step mt-6">
          <CurrentStep {...props} booking={booking} />
        </div>
      </div>
    </dialog>
  );
}
