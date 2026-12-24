'use client';

import { useEffect, useRef, useState } from 'react';
import type { DayView, ExtraOffer, Party } from '@/lib/booking/api';
import { bookingCopy, errorText, localeOf, type BookingCopy } from '@/lib/booking/copy';
import { formatUsd } from '@/lib/booking/dates';
import { CodeField, ExtrasPicker } from './add-ons';
import { DateStep } from './date-step';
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

type Step = 0 | 1 | 2;

interface LaterStepsProps {
  readonly copy: BookingCopy;
  readonly step: 1 | 2;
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
  const { copy, step, price, checkout } = props;
  const total = formatUsd(price.quote.totalMinor);
  const words = checkout.paying ? copy.opening : copy.pay.replace('{total}', total);
  return (
    <div>
      {step === 1 ? (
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
          disabled={!price.ready || (step === 2 && (checkout.paying || !checkout.provider))}
        >
          {step === 1 ? copy.continue : words}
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

/**
 * Booking in three steps inside a dialog: the day and the party, the traveller's details, the payment. The price
 * shown is the one the server worked out for that day and party; paying sends it back, and a price that changed in
 * between is refused there instead of being charged.
 */
export function BookingPanel({ section, tourRef, title, languages, groupHref, onClose }: BookingPanelProps) {
  const copy = bookingCopy(section);
  const locale = localeOf(section);
  const dialog = useRef<HTMLDialogElement>(null);
  const [party, setParty] = useState<Party>({ adults: 2, children: 0 });
  const [date, setDate] = useState<string | null>(null);
  const [step, setStep] = useState<Step>(0);
  const [details, setDetails] = useState<Details>({ ...EMPTY_DETAILS, guideLanguage: languages[0]?.code ?? '' });
  const [checked, setChecked] = useState(false);
  const calendar = useAvailability(tourRef, party);
  // A day that went or a price that moved: back to the calendar, which is asked again for the same party.
  const checkout = useCheckout(() => {
    setStep(0);
    setDate(null);
    setParty((current) => ({ ...current }));
  });
  const day = openDay(calendar.days, date);
  const price = useQuote(tourRef, party, day);
  const problem = checkout.problem ?? price.problem;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const next = () => {
    if (!day) return;
    setChecked(true);
    if (Object.keys(detailErrors(details, copy)).length > 0) return;
    if (step === 1) return setStep(2);
    void checkout.pay({
      tourRef,
      section,
      date: day.date,
      ...party,
      ...travellerOf(details),
      extras: price.extras,
      ...(price.quote.code ? { code: price.quote.code } : {}),
      expectedTotalMinor: price.quote.totalMinor,
    });
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="booking-title"
      className="m-0 h-full max-h-none w-full max-w-none bg-canvas p-0 text-ink backdrop:bg-ink/60 sm:m-auto sm:h-auto sm:max-h-[92vh] sm:max-w-3xl sm:rounded-2xl"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="booking-title" className="text-2xl font-semibold">
              {copy.title}
            </h2>
            <p className="mt-1 text-muted">{title}</p>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} className={QUIET} aria-label={copy.close}>
            ✕
          </button>
        </div>
        <div className="mt-5">
          <Progress steps={copy.steps} current={step} />
        </div>
        {problem && (
          <p role="alert" className="mt-4 rounded-lg border border-gold bg-paper p-4">
            {errorText(copy, problem)}
          </p>
        )}
        <div className="mt-6">
          {step === 0 || !day ? (
            <DateStep
              copy={copy}
              locale={locale}
              party={party}
              calendar={calendar}
              selected={day}
              groupHref={groupHref}
              onParty={(changed) => {
                setParty(changed);
                checkout.clearProblem();
              }}
              onSelect={setDate}
              onContinue={() => setStep(1)}
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-[1fr_18rem]">
              <LaterSteps
                copy={copy}
                locale={locale}
                step={step}
                party={party}
                offers={calendar.data?.extras ?? []}
                price={price}
                details={details}
                checked={checked}
                languages={languages}
                checkout={checkout}
                onDetails={setDetails}
                onBack={() => setStep((step - 1) as Step)}
                onNext={next}
              />
              <Summary
                copy={copy}
                locale={locale}
                title={title}
                day={day}
                party={party}
                quote={price.quote}
                startTime={calendar.data?.startTime}
              >
                <CodeField copy={copy} state={price} />
              </Summary>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
