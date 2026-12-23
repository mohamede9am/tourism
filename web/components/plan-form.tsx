'use client';

import { useEffect, useState, type FormEvent } from 'react';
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
  /** The label of what the request is about, when it was opened from a tour. */
  readonly about: string;
  readonly aboutRemove: string;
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
const compose = (form: FormData, copy: PlanFormCopy, tail: { about: string; reference: string }): string => {
  const line = (label: string, value: string) => (value ? `${label}: ${value}` : '');
  const text = (name: string) => String(form.get(name) ?? '').trim();
  return [
    copy.hello,
    line(copy.about, tail.about),
    line(copy.arrival, text('arrival')),
    line(copy.days, text('days')),
    line(copy.adults, text('adults')),
    line(copy.children, text('children')),
    line(copy.interests, form.getAll('interest').join(', ')),
    line(copy.language, text('language')),
    line(copy.notes, text('notes')),
    `Ref: ${tail.reference}`,
  ]
    .filter(Boolean)
    .join('\n');
};

/** The same answers as a record for the team, alongside the WhatsApp message. */
type LeadBase = Pick<LeadPayload, 'code' | 'section' | 'pageRef'> & { subject?: string };

const toLead = (form: FormData, base: LeadBase): LeadPayload => {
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

/** What a link from a tour page carries: the tour's name and, from the booking calendar, the size of the group. */
const readLink = (search: string): { about: string; adults: string } => {
  const params = new URLSearchParams(search);
  const adults = Number(params.get('adults'));
  return {
    about: (params.get('about') ?? '').trim().slice(0, 120),
    adults: Number.isInteger(adults) && adults >= 1 && adults <= 50 ? String(adults) : '',
  };
};

/**
 * A client component because it reads the form and opens WhatsApp with the answers. The answers are also
 * recorded as a request for the team, with no name or phone number; Hena's API takes this over when it is connected.
 */
export function PlanForm({ copy, interests, languages, whatsappNumber, reference, section }: PlanFormProps) {
  const [blocked, setBlocked] = useState(false);
  const [about, setAbout] = useState('');
  const [adults, setAdults] = useState('2');
  useEffect(() => {
    const link = readLink(window.location.search);
    setAbout(link.about);
    if (link.adults) setAdults(link.adults);
  }, []);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!whatsappNumber) return setBlocked(true);
    const form = new FormData(event.currentTarget);
    const code = newLeadCode();
    const text = compose(form, copy, { about, reference: `${reference} ${code}` });
    sendLead(toLead(form, { code, section, pageRef: reference, ...(about ? { subject: about } : {}) }));
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      {about && (
        <p className="flex flex-wrap items-center gap-3 rounded-md border border-line bg-paper px-3 py-2.5 text-sm">
          <span className="text-muted">{copy.about}</span>
          <span className="font-medium">{about}</span>
          <button type="button" onClick={() => setAbout('')} className="ms-auto underline underline-offset-4">
            {copy.aboutRemove}
          </button>
        </p>
      )}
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
          <input
            type="number"
            name="adults"
            min={1}
            max={50}
            value={adults}
            onChange={(event) => setAdults(event.target.value)}
            inputMode="numeric"
            className={FIELD}
          />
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
