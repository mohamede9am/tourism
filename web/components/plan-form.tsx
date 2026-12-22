'use client';

import { useState, type FormEvent } from 'react';

export interface PlanFormCopy {
  readonly arrival: string;
  readonly days: string;
  readonly adults: string;
  readonly children: string;
  readonly interests: string;
  readonly language: string;
  readonly notes: string;
  readonly send: string;
  readonly noNumber: string;
  readonly hello: string;
}

interface PlanFormProps {
  readonly copy: PlanFormCopy;
  readonly interests: readonly string[];
  readonly languages: readonly string[];
  /** Digits only. Empty until a number is configured. */
  readonly whatsappNumber: string;
  readonly reference: string;
}

const FIELD = 'mt-1 w-full rounded-md border border-line bg-paper px-3 py-2.5';

/** Turns the form into the text of a WhatsApp message. Labels come from the page, so the message is in its language. */
const compose = (form: FormData, copy: PlanFormCopy, reference: string): string => {
  const line = (label: string, value: string) => (value ? `${label}: ${value}` : '');
  const text = (name: string) => String(form.get(name) ?? '').trim();
  return [
    copy.hello,
    line(copy.arrival, text('arrival')),
    line(copy.days, text('days')),
    line(copy.adults, text('adults')),
    line(copy.children, text('children')),
    line(copy.interests, form.getAll('interest').join(', ')),
    line(copy.language, text('language')),
    line(copy.notes, text('notes')),
    `Ref: ${reference}`,
  ]
    .filter(Boolean)
    .join('\n');
};

/**
 * A client component because it reads the form and opens WhatsApp with the answers. Nothing is sent to our servers
 * here; when Hena is connected the same answers go through its API instead.
 */
export function PlanForm({ copy, interests, languages, whatsappNumber, reference }: PlanFormProps) {
  const [blocked, setBlocked] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!whatsappNumber) return setBlocked(true);
    const text = compose(new FormData(event.currentTarget), copy, reference);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          {copy.arrival}
          <input type="date" name="arrival" className={FIELD} />
        </label>
        <label className="block text-sm font-medium">
          {copy.days}
          <input type="number" name="days" min={1} max={30} defaultValue={3} inputMode="numeric" className={FIELD} />
        </label>
        <label className="block text-sm font-medium">
          {copy.adults}
          <input type="number" name="adults" min={1} max={50} defaultValue={2} inputMode="numeric" className={FIELD} />
        </label>
        <label className="block text-sm font-medium">
          {copy.children}
          <input
            type="number"
            name="children"
            min={0}
            max={20}
            defaultValue={0}
            inputMode="numeric"
            className={FIELD}
          />
        </label>
      </div>
      <fieldset>
        <legend className="text-sm font-medium">{copy.interests}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {interests.map((interest) => (
            <label key={interest} className="flex items-center gap-2.5 rounded-md border border-line px-3 py-2.5">
              <input type="checkbox" name="interest" value={interest} className="h-4 w-4" />
              {interest}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm font-medium">
        {copy.language}
        <select name="language" className={FIELD}>
          {languages.map((language) => (
            <option key={language}>{language}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        {copy.notes}
        <textarea name="notes" rows={4} maxLength={1000} className={FIELD} />
      </label>
      <button type="submit" className="rounded-md bg-whatsapp px-5 py-3 font-medium text-paper">
        {copy.send}
      </button>
      {blocked && (
        <p role="alert" className="text-sm text-muted">
          {copy.noNumber}
        </p>
      )}
    </form>
  );
}
