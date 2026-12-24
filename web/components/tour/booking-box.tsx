'use client';

import { useState, type FormEvent } from 'react';
import { measure } from '@/lib/measure';
import { newLeadCode, sendLead, wholeNumber } from '@/lib/lead';

export interface BookingBoxCopy {
  readonly date: string;
  readonly people: string;
  readonly send: string;
  readonly hello: string;
  readonly noNumber: string;
}

interface BookingBoxProps {
  readonly copy: BookingBoxCopy;
  readonly subject: string;
  readonly kind: 'tour' | 'package';
  readonly section: string;
  /** Digits only. Empty until a number is configured. */
  readonly whatsappNumber: string;
  readonly reference: string;
}

const FIELD = 'mt-1 w-full rounded-md border border-line bg-paper px-3 py-2.5';

/**
 * Date and group size, sent as the visitor's first WhatsApp message. A client component because it reads the form.
 * It quotes no price: the price is confirmed in the chat until real prices are loaded.
 */
export function BookingBox({ copy, subject, kind, section, whatsappNumber, reference }: BookingBoxProps) {
  const [blocked, setBlocked] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!whatsappNumber) return setBlocked(true);
    const form = new FormData(event.currentTarget);
    const date = String(form.get('date') ?? '');
    const code = newLeadCode();
    const lines = [
      `${copy.hello} ${subject}`,
      date ? `${copy.date}: ${date}` : '',
      `${copy.people}: ${String(form.get('people') ?? '')}`,
      `Ref: ${reference} ${code}`,
    ];
    sendLead({
      code,
      kind,
      section,
      subject,
      pageRef: reference,
      adults: wholeNumber(form.get('people')) ?? 1,
      ...(date ? { date } : {}),
    });
    const text = encodeURIComponent(lines.filter(Boolean).join('\n'));
    measure('request_sent');
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener');
  };

  return (
    <form onSubmit={submit} className="mt-4 space-y-4">
      <label className="block text-sm font-medium">
        {copy.date}
        <input type="date" name="date" className={FIELD} />
      </label>
      <label className="block text-sm font-medium">
        {copy.people}
        <input type="number" name="people" min={1} max={50} defaultValue={2} inputMode="numeric" className={FIELD} />
      </label>
      <button type="submit" className="w-full rounded-full bg-whatsapp px-5 py-3 font-medium text-paper">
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
