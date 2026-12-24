'use client';

import { useState } from 'react';
import type { ExtraOffer, Party } from '@/lib/booking/api';
import { cleanCode } from '@/lib/booking/code';
import { errorText, type BookingCopy } from '@/lib/booking/copy';
import { formatUsd } from '@/lib/booking/dates';
import type { QuoteState } from './use-quote';

interface ExtrasProps {
  readonly copy: BookingCopy;
  readonly locale: string;
  readonly offers: readonly ExtraOffer[];
  readonly party: Party;
  readonly chosen: readonly string[];
  readonly onToggle: (id: string) => void;
}

/** What can be added to the day. Nothing is ticked beforehand: a visitor pays only for what they chose. */
export function ExtrasPicker({ copy, locale, offers, party, chosen, onToggle }: ExtrasProps) {
  if (offers.length === 0) return null;
  const people = party.adults + party.children;
  return (
    <fieldset className="mb-6">
      <legend className="font-medium">{copy.extras}</legend>
      <div className="mt-2 space-y-2">
        {offers.map(({ id, en, ar, priceMinor, per }) => (
          <label
            key={id}
            className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 ${chosen.includes(id) ? 'border-accent bg-accent/5' : 'border-line bg-paper'}`}
          >
            <input
              type="checkbox"
              checked={chosen.includes(id)}
              onChange={() => onToggle(id)}
              className="h-5 w-5 shrink-0 accent-[rgb(var(--accent))]"
            />
            <span className="flex-1">{locale.startsWith('ar') && ar ? ar : en}</span>
            <span className="text-end text-sm">
              <bdi className="block font-medium">{formatUsd(per === 'person' ? priceMinor * people : priceMinor)}</bdi>
              <span className="text-muted">
                {per === 'person' ? copy.perPerson.replace('{price}', formatUsd(priceMinor)) : copy.perParty}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** The discount code, folded away: an open empty box sends people off to look for a code they do not have. */
export function CodeField({ copy, state }: { copy: BookingCopy; state: QuoteState }) {
  const [text, setText] = useState('');
  if (state.quote.code) {
    return (
      <p className="mt-3 flex items-center justify-between gap-3 text-sm">
        <bdi className="font-medium">{state.quote.code}</bdi>
        <button type="button" className="underline underline-offset-4" onClick={() => state.useCode('')}>
          {copy.codeRemove}
        </button>
      </p>
    );
  }
  return (
    <details className="mt-3 text-sm">
      <summary className="cursor-pointer py-1 underline underline-offset-4">{copy.codeAsk}</summary>
      <form
        className="mt-2 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          state.useCode(cleanCode(text));
        }}
      >
        <input
          dir="ltr"
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label={copy.code}
          autoComplete="off"
          autoCapitalize="characters"
          maxLength={24}
          className="min-w-0 flex-1 rounded-md border border-line bg-paper px-3 py-2 uppercase"
        />
        <button type="submit" className="rounded-md border border-line px-3 py-2 font-medium" disabled={!text.trim()}>
          {copy.codeUse}
        </button>
      </form>
      {state.codeRefused && (
        <p role="alert" className="mt-2 text-danger">
          {errorText(copy, 'code_refused')}
        </p>
      )}
    </details>
  );
}
