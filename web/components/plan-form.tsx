'use client';

import { useState, type FormEvent } from 'react';
import { newLeadCode, sendLead, wholeNumber, type LeadPayload } from '@/lib/lead';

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
  readonly section: string;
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

/** The same answers as a record for the team, alongside the WhatsApp message. */
const toLead = (form: FormData, base: Pick<LeadPayload, 'code' | 'section' | 'pageRef'>): LeadPayload => {
  const text = (name: string) => String(form.get(name) ?? '').trim();
  const days = wholeNumber(form.get('days'));
  const children = wholeNumber(form.get('children'));
  return {
    ...base,
    kind: 'plan',
    adults: wholeNumber(form.get('adults')) ?? 1,
    interests: form.getAll('interest').map(String),
    notes: text('notes'),
    guideLanguage: text('language'),
    ...(text('arrival') ? { date: text('arrival') } : {}),
    ...(days === undefined ? {} : { days }),
    ...(children === undefined ? {} : { children }),
  };
};

/**
 * A client component because it reads the form and opens WhatsApp with the answers. The answers are also
 * recorded as a request for the team, with no name or phone number; Hena's API takes this over when it is connected.
 */
export function PlanForm({ copy, interests, languages, whatsappNumber, reference, section }: PlanFormProps) {
  const [blocked, setBlocked] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!whatsappNumber) return setBlocked(true);
    const form = new FormData(event.currentTarget);
    const code = newLeadCode();
    const text = compose(form, copy, `${reference} ${code}`);
    sendLead(toLead(form, { code, section, pageRef: reference }));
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
