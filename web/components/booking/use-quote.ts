'use client';

import { useEffect, useState } from 'react';
import { ShopError, getQuote, type DayView, type Party, type Quote } from '@/lib/booking/api';
import { savedCode } from '@/lib/booking/code';

interface Answer {
  readonly key: string;
  readonly quote: Quote | null;
  readonly error: string | null;
}

/** The day's own price at the level chosen, with nothing added and nothing off. */
const plainQuote = (day: DayView | null, level: string | undefined): Quote => {
  const total = (level ? day?.byLevel?.[level] : undefined) ?? day?.totalMinor ?? 0;
  return { tourMinor: total, extras: [], discountMinor: 0, totalMinor: total };
};

interface Asked {
  readonly tourRef: string;
  readonly party: Party;
  readonly day: DayView | null;
  readonly level: string | undefined;
}

/**
 * The price of the chosen day with what the visitor adds to it. With nothing added it is the day's own price; an
 * extra or a code asks the server, which is the only place that works a price out.
 */
export function useQuote({ tourRef, party, day, level }: Asked) {
  const [extras, setExtras] = useState<readonly string[]>([]);
  // A code from a partner's link is tried by itself; if it does not fit this booking it is dropped without a word.
  const [code, setCode] = useState(() => ({ text: savedCode(), typed: false }));
  const [refused, setRefused] = useState(false);
  const [answer, setAnswer] = useState<Answer>({ key: '', quote: null, error: null });
  const plain = extras.length === 0 && !code.text;
  const key = [tourRef, day?.date, party.adults, party.children, extras.join(), code.text, level].join('|');

  useEffect(() => {
    if (!day || plain) return undefined;
    let current = true;
    const optional = { ...(code.text ? { code: code.text } : {}), ...(level ? { level } : {}) };
    getQuote({ tourRef, date: day.date, ...party, extras, ...optional })
      .then((quote) => current && setAnswer({ key, quote, error: null }))
      .catch((failure: unknown) => {
        if (!current) return;
        const error = failure instanceof ShopError ? failure.code : 'failed';
        if (error !== 'code_refused') return setAnswer({ key, quote: null, error });
        // The price is asked for again without the code; only a code the visitor typed gets an answer.
        setRefused(code.typed);
        setCode({ text: '', typed: false });
      });
    return () => {
      current = false;
    };
    // `key` carries every input.
  }, [key]);

  const base = plainQuote(day, level);
  const waiting = !plain && answer.key !== key;
  return {
    problem: answer.error,
    codeRefused: refused,
    quote: plain ? base : (answer.quote ?? base),
    ready: plain || (!waiting && answer.quote !== null),
    extras,
    toggleExtra: (id: string) =>
      setExtras((before) => (before.includes(id) ? before.filter((item) => item !== id) : [...before, id])),
    code: code.text,
    useCode: (text: string) => {
      setRefused(false);
      setCode({ text, typed: text !== '' });
    },
  };
}

export type QuoteState = ReturnType<typeof useQuote>;
