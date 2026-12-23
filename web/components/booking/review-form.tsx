'use client';

import { useState, type FormEvent } from 'react';
import { ShopError, sendReview } from '@/lib/booking/api';
import type { BookingCopy } from '@/lib/booking/copy';

interface ReviewFormProps {
  readonly copy: BookingCopy;
  readonly reference: string;
  /** The secret half of the traveller's link: it is what proves the review comes from this booking. */
  readonly token: string;
}

const FIELD = 'mt-1 w-full rounded-md border border-line bg-paper px-3 py-2.5';
const MIN_WORDS = 10;

/** Shown on a traveller's own booking page once the day has passed. One booking sends one review. */
export function ReviewForm({ copy, reference, token }: ReviewFormProps) {
  const r = copy.review;
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (rating === 0) return setMessage(r.pick);
    if (text.trim().length < MIN_WORDS) return setMessage(r.short);
    setBusy(true);
    try {
      await sendReview({ reference, token, rating, text: text.trim(), ...(name.trim() ? { name: name.trim() } : {}) });
      setDone(true);
      setMessage(r.thanks);
    } catch (error) {
      const code = error instanceof ShopError ? error.code : 'failed';
      setDone(code === 'already_reviewed');
      setMessage(
        code === 'already_reviewed'
          ? r.already_reviewed
          : code === 'not_reviewable'
            ? r.not_reviewable
            : copy.errors.failed,
      );
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <p className="mt-6 rounded-2xl border border-line bg-paper p-6" role="status">
        {message}
      </p>
    );
  }
  return (
    <form
      onSubmit={(event) => void submit(event)}
      className="mt-6 rounded-2xl border border-line bg-paper p-6 print:hidden sm:p-8"
    >
      <h2 className="text-xl font-semibold">{r.title}</h2>
      <p className="mt-1 text-muted">{r.intro}</p>
      <fieldset className="mt-5">
        <legend className="text-sm font-medium">{r.rating}</legend>
        <div className="mt-2 flex gap-1" dir="ltr">
          {[1, 2, 3, 4, 5].map((value) => (
            <label key={value} className="cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={value}
                checked={rating === value}
                onChange={() => setRating(value)}
                className="peer sr-only"
              />
              <span className="sr-only">{r.stars.replace('{count}', String(value))}</span>
              <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className={`h-10 w-10 rounded peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-accent ${value <= rating ? 'text-gold' : 'text-line'}`}
              >
                <path
                  d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"
                  fill="currentColor"
                />
              </svg>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-5 block text-sm font-medium">
        {r.text}
        <textarea
          className={FIELD}
          rows={5}
          maxLength={2000}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <span className="mt-1 block font-normal text-muted">{r.textHint}</span>
      </label>
      <label className="mt-5 block text-sm font-medium">
        {r.name}
        <input className={FIELD} maxLength={60} value={name} onChange={(event) => setName(event.target.value)} />
        <span className="mt-1 block font-normal text-muted">{r.nameHint}</span>
      </label>
      {message && (
        <p role="alert" className="mt-4 text-sm text-danger">
          {message}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="mt-5 rounded-full bg-accent px-5 py-3 font-medium text-paper disabled:opacity-50"
      >
        {busy ? r.sending : r.send}
      </button>
    </form>
  );
}
