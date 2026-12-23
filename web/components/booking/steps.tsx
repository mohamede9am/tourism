'use client';

import type { ReactNode } from 'react';
import type { DayView, Party, ProviderId, ProviderOption } from '@/lib/booking/api';
import type { BookingCopy } from '@/lib/booking/copy';
import { formatDay, formatUsd } from '@/lib/booking/dates';

const FIELD = 'mt-1 w-full rounded-md border border-line bg-paper px-3 py-2.5';
export const PRIMARY = 'w-full rounded-full bg-accent px-5 py-3 font-medium text-paper disabled:opacity-50';
export const QUIET = 'rounded-full border border-line bg-paper px-5 py-3 font-medium';

interface StepperProps {
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly copy: BookingCopy;
  readonly onChange: (value: number) => void;
}

/** A count with a button on each side: easier on a phone than typing a number. */
export function Stepper({ label, value, min, max, copy, onChange }: StepperProps) {
  const button =
    'grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-lg disabled:opacity-40';
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="font-medium">{label}</span>
      <span className="flex items-center gap-3">
        <button
          type="button"
          className={button}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          aria-label={`${label}: ${copy.fewer}`}
        >
          −
        </button>
        <output className="w-6 text-center tabular-nums" aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          className={button}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          aria-label={`${label}: ${copy.more}`}
        >
          +
        </button>
      </span>
    </div>
  );
}

/** Where the visitor is in the three steps. The current one is announced, not only coloured. */
export function Progress({ steps, current }: { steps: readonly string[]; current: number }) {
  return (
    <ol className="flex gap-2 text-sm">
      {steps.map((name, index) => (
        <li
          key={name}
          aria-current={index === current ? 'step' : undefined}
          className={`flex-1 border-t-4 pt-2 ${index <= current ? 'border-accent font-medium' : 'border-line text-muted'}`}
        >
          <span className="tabular-nums">{index + 1}.</span> {name}
        </li>
      ))}
    </ol>
  );
}

interface SummaryProps {
  readonly copy: BookingCopy;
  readonly locale: string;
  readonly title: string;
  readonly day: DayView;
  readonly party: Party;
  readonly startTime: string | undefined;
}

/** What is being booked, kept in view through the last two steps. */
export function Summary({ copy, locale, title, day, party, startTime }: SummaryProps) {
  const count = party.adults + party.children;
  return (
    <div className="rounded-2xl border border-line bg-paper p-4">
      <p className="text-sm text-muted">{copy.summary}</p>
      <p className="mt-1 font-semibold">{title}</p>
      <p className="mt-1">{formatDay(day.date, locale)}</p>
      {startTime && <p className="text-sm text-muted">{copy.startsAt.replace('{time}', startTime)}</p>}
      <p className="mt-3 flex items-baseline justify-between gap-4 border-t border-line pt-3">
        <span>
          {copy.total}{' '}
          <span className="text-sm text-muted">
            {count === 1 ? copy.forOne : copy.forParty.replace('{count}', String(count))}
          </span>
        </span>
        <span className="text-2xl font-semibold" dir="ltr">
          {formatUsd(day.totalMinor ?? 0)}
        </span>
      </p>
    </div>
  );
}

export interface Details {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly guideLanguage: string;
  readonly pickup: string;
  readonly notes: string;
}

export const EMPTY_DETAILS: Details = { name: '', email: '', phone: '', guideLanguage: '', pickup: '', notes: '' };

/** What is wrong with the details, field by field. Empty when they can be sent. */
export const detailErrors = (details: Details, copy: BookingCopy): Partial<Record<keyof Details, string>> => ({
  ...(details.name.trim().length < 2 ? { name: copy.required } : {}),
  ...(/^\S+@\S+\.\S+$/.test(details.email.trim()) ? {} : { email: copy.badEmail }),
  ...(/^\+?[1-9]\d{6,14}$/.test(details.phone.replace(/[\s-]/g, '')) ? {} : { phone: copy.badPhone }),
});

interface DetailsFormProps {
  readonly copy: BookingCopy;
  readonly details: Details;
  readonly errors: Partial<Record<keyof Details, string>>;
  readonly languages: readonly { code: string; name: string }[];
  readonly onChange: (details: Details) => void;
}

function Labelled({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string | undefined;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      {children}
      {hint && !error && <span className="mt-1 block font-normal text-muted">{hint}</span>}
      {error && (
        <span role="alert" className="mt-1 block font-normal text-danger">
          {error}
        </span>
      )}
    </label>
  );
}

export function DetailsForm({ copy, details, errors, languages, onChange }: DetailsFormProps) {
  const set = (key: keyof Details) => (event: { target: { value: string } }) =>
    onChange({ ...details, [key]: event.target.value });
  return (
    <div className="space-y-4">
      <Labelled label={copy.name} error={errors.name}>
        <input className={FIELD} value={details.name} onChange={set('name')} autoComplete="name" required />
      </Labelled>
      <Labelled label={copy.email} error={errors.email} hint={copy.emailHint}>
        <input
          className={FIELD}
          type="email"
          dir="ltr"
          value={details.email}
          onChange={set('email')}
          autoComplete="email"
          required
        />
      </Labelled>
      <Labelled label={copy.phone} error={errors.phone} hint={copy.phoneHint}>
        <input
          className={FIELD}
          type="tel"
          dir="ltr"
          value={details.phone}
          onChange={set('phone')}
          autoComplete="tel"
          required
        />
      </Labelled>
      {languages.length > 1 && (
        <Labelled label={copy.guideLanguage}>
          <select className={FIELD} value={details.guideLanguage} onChange={set('guideLanguage')}>
            {languages.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name}
              </option>
            ))}
          </select>
        </Labelled>
      )}
      <Labelled label={copy.pickup}>
        <input className={FIELD} value={details.pickup} onChange={set('pickup')} maxLength={300} />
      </Labelled>
      <Labelled label={copy.notes}>
        <textarea className={FIELD} rows={3} value={details.notes} onChange={set('notes')} maxLength={1000} />
      </Labelled>
    </div>
  );
}

interface ProviderPickerProps {
  readonly copy: BookingCopy;
  readonly providers: readonly ProviderOption[];
  readonly chosen: ProviderId | null;
  readonly onChoose: (id: ProviderId) => void;
}

/** The ways of paying that are set up. Each says where the card is typed, which is never on this site. */
export function ProviderPicker({ copy, providers, chosen, onChoose }: ProviderPickerProps) {
  if (providers.length === 0) return <p className="rounded-2xl border border-line bg-paper p-4">{copy.noProviders}</p>;
  return (
    <fieldset>
      <legend className="font-medium">{copy.payWith}</legend>
      <div className="mt-2 space-y-2">
        {providers.map((provider) => (
          <label
            key={provider.id}
            className={`flex cursor-pointer gap-3 rounded-lg border p-4 ${chosen === provider.id ? 'border-accent bg-accent/5' : 'border-line bg-paper'}`}
          >
            <input
              type="radio"
              name="provider"
              className="mt-1 accent-[rgb(var(--accent))]"
              checked={chosen === provider.id}
              onChange={() => onChoose(provider.id)}
            />
            <span>
              <span className="block font-medium">{copy[provider.id]}</span>
              <span className="block text-sm text-muted">{copy[`${provider.id}Note`]}</span>
              {provider.chargeCurrency === 'EGP' && <span className="mt-1 block text-sm">{copy.kashierPounds}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
