'use client';

import { useState, type FormEvent } from 'react';
import type { BookingCopy } from '@/lib/booking/copy';
import { formatUsd } from '@/lib/booking/dates';
import { pricePerPerson } from '@/lib/booking/party-price';
import type { PriceList } from '@/lib/booking/price-list';
import { nameOf } from '@/lib/booking/words';
import { measure } from '@/lib/measure';
import { newLeadCode, sendLead, wholeNumber } from '@/lib/lead';

export interface BookingBoxCopy {
  readonly date: string;
  readonly people: string;
  readonly send: string;
  readonly hello: string;
  readonly noNumber: string;
}

export interface Estimate {
  readonly prices: PriceList;
  readonly locale: string;
  readonly words: Pick<BookingCopy, 'from' | 'priceAll' | 'levelAsk' | 'levelLater' | 'priceNoteAsk'>;
}

interface BookingBoxProps {
  readonly copy: BookingBoxCopy;
  readonly subject: string;
  readonly kind: 'tour' | 'package';
  readonly section: string;
  /** Digits only. Empty until a number is configured. */
  readonly whatsappNumber: string;
  readonly reference: string;
  /** The tour's price list, when it has one: the form then says what the party would pay. */
  readonly estimate?: Estimate;
}

const FIELD = 'mt-1 w-full rounded-md border border-line bg-paper px-3 py-2.5';

interface Choice {
  readonly people: number;
  /** The level's id, or empty while the visitor has not chosen. */
  readonly level: string;
}

/** What the party would pay, in words, or nothing without a price list or past the size it covers. */
const totalOf = (estimate: Estimate | undefined, { people, level }: Choice): string | null => {
  if (!estimate || people < 1 || people > estimate.prices.maxPartySize) return null;
  const { prices, words } = estimate;
  const levels = prices.levels ?? [];
  const chosen = levels.find(({ id }) => id === level);
  const each = pricePerPerson(prices, people, chosen);
  if (each === null) return null;
  const total = words.priceAll.replace('{price}', formatUsd(each * people));
  return levels.length > 0 && !chosen ? `${words.from} ${total}` : total;
};

/** The level and the total as lines of the message, so the team answers about the same price the visitor saw. */
const priceLines = (estimate: Estimate | undefined, choice: Choice): string[] => {
  const chosen = estimate?.prices.levels?.find(({ id }) => id === choice.level);
  const level = estimate && chosen ? `${estimate.words.levelAsk}: ${nameOf(chosen, estimate.locale)}` : '';
  return [level, totalOf(estimate, choice) ?? ''];
};

function LevelChoice({
  estimate,
  value,
  onChange,
}: {
  estimate: Estimate;
  value: string;
  onChange: (id: string) => void;
}) {
  const { prices, words, locale } = estimate;
  if (!prices.levels?.length) return null;
  return (
    <label className="block text-sm font-medium">
      {words.levelAsk}
      <select value={value} onChange={(event) => onChange(event.target.value)} className={FIELD}>
        <option value="">{words.levelLater}</option>
        {prices.levels.map((level) => (
          <option key={level.id} value={level.id}>
            {nameOf(level, locale)}
          </option>
        ))}
      </select>
    </label>
  );
}

/**
 * Date, group size and level, sent as the visitor's first WhatsApp message. A client component because it reads the
 * form. With a price list it says what the party would pay as they choose; the total is confirmed in the chat.
 */
export function BookingBox({ copy, subject, kind, section, whatsappNumber, reference, estimate }: BookingBoxProps) {
  const [blocked, setBlocked] = useState(false);
  const [people, setPeople] = useState('2');
  const [level, setLevel] = useState('');
  const choice = { people: Number(people), level };
  const total = totalOf(estimate, choice);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!whatsappNumber) return setBlocked(true);
    const date = String(new FormData(event.currentTarget).get('date') ?? '');
    const code = newLeadCode();
    const lines = [
      `${copy.hello} ${subject}`,
      date ? `${copy.date}: ${date}` : '',
      `${copy.people}: ${people}`,
      ...priceLines(estimate, choice),
      `Ref: ${reference} ${code}`,
    ];
    const adults = wholeNumber(people) ?? 1;
    sendLead({ code, kind, section, subject, pageRef: reference, adults, ...(date ? { date } : {}) });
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
        <input
          type="number"
          name="people"
          min={1}
          max={50}
          value={people}
          onChange={(event) => setPeople(event.target.value)}
          inputMode="numeric"
          className={FIELD}
        />
      </label>
      {estimate && <LevelChoice estimate={estimate} value={level} onChange={setLevel} />}
      {estimate && (
        <p aria-live="polite" className={total ? 'text-lg font-semibold' : 'sr-only'}>
          {total}
        </p>
      )}
      <button type="submit" className="w-full rounded-full bg-whatsapp px-5 py-3 font-medium text-paper">
        {copy.send}
      </button>
      {total && estimate && <p className="text-sm text-muted">{estimate.words.priceNoteAsk}</p>}
      {blocked && (
        <p role="alert" className="text-sm text-muted">
          {copy.noNumber}
        </p>
      )}
    </form>
  );
}
