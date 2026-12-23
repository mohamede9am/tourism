'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { AssistantReply } from '@/lib/assistant/compose';
import { assistantCopy } from '@/lib/assistant/copy';

interface Message {
  readonly role: 'user' | 'assistant';
  readonly text: string;
  readonly quotes?: AssistantReply['quotes'];
  readonly links?: AssistantReply['links'];
}

export interface AssistantPanelProps {
  readonly section: string;
  /** Digits only; empty when no number is set. */
  readonly whatsappNumber: string;
  readonly onClose: () => void;
}

const ask = async (payload: Record<string, unknown>): Promise<AssistantReply | string> => {
  const response = await fetch('/api/assistant', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch(() => null);
  if (!response) return 'failed';
  if (response.status === 429) return 'busy';
  return response.ok ? ((await response.json()) as AssistantReply) : 'failed';
};

function Bubble({ message, readMore, name }: { message: Message; readMore: string; name: string }) {
  const mine = message.role === 'user';
  return (
    <li className={mine ? 'ms-10' : 'me-6'}>
      <p className="sr-only">{name}</p>
      <div
        className={`rounded-2xl px-4 py-3 leading-relaxed ${mine ? 'bg-accent text-paper' : 'border border-line bg-paper'}`}
        dir="auto"
      >
        {message.text}
        {message.quotes?.map((quote) => (
          <a key={`${quote.path}${quote.heading}`} href={quote.path} className="mt-3 block border-s-2 border-gold ps-3">
            {quote.title && <span className="block text-xs text-muted">{quote.title}</span>}
            <span className="block font-medium">{quote.heading}</span>
            <span className="mt-1 block text-sm">{quote.text}</span>
          </a>
        ))}
      </div>
      {message.links && message.links.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-2" aria-label={readMore}>
          {message.links.map((link) => (
            <li key={link.path}>
              <a
                href={link.path}
                className="inline-block rounded-full border border-line bg-paper px-3 py-1.5 text-sm hover:border-accent"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** The chat itself: questions, answers with the pages they rest on, and a way to reach a person. */
export function AssistantPanel({ section, whatsappNumber, onClose }: AssistantPanelProps) {
  const copy = assistantCopy(section);
  const [messages, setMessages] = useState<readonly Message[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLLIElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // Braces on purpose: an effect must return nothing, and newer browsers return a promise from scrollIntoView.
  useEffect(() => {
    input.current?.focus();
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' });
  }, [messages, busy]);

  const send = async (question: string) => {
    const asked = question.trim();
    if (asked.length < 2 || busy) return;
    const history = messages.slice(-6).map(({ role, text }) => ({ role, text }));
    setMessages([...messages, { role: 'user', text: asked }]);
    setDraft('');
    setBusy(true);
    const reply = await ask({ section, question: asked, history, path: window.location.pathname });
    const answer: Message =
      typeof reply === 'string'
        ? { role: 'assistant', text: reply === 'busy' ? copy.busy : copy.failed }
        : { role: 'assistant', text: reply.answer, quotes: reply.quotes, links: reply.links };
    setMessages((current) => [...current, answer]);
    setBusy(false);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    void send(draft);
  };
  const lastQuestion = [...messages].reverse().find((message) => message.role === 'user')?.text ?? '';
  const whatsapp = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`${copy.whatsappHello} ${lastQuestion}`.trim())}`;

  return (
    <section
      aria-label={copy.title}
      className="panel-in fixed inset-x-0 bottom-0 z-[1050] flex max-h-[85vh] flex-col rounded-t-2xl border border-line bg-canvas shadow-2xl sm:inset-x-auto sm:bottom-6 sm:end-6 sm:w-[24rem] sm:rounded-2xl"
    >
      <header className="flex items-start justify-between gap-3 border-b border-line p-4">
        <div>
          <h2 className="font-semibold">{copy.title}</h2>
          <p className="mt-0.5 text-xs text-muted">{copy.note}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.close}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-paper"
        >
          ✕
        </button>
      </header>

      <ul className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
        {messages.length === 0 &&
          copy.suggestions.map((suggestion) => (
            <li key={suggestion}>
              <button
                type="button"
                onClick={() => void send(suggestion)}
                className="w-full rounded-2xl border border-line bg-paper px-4 py-2.5 text-start text-sm hover:border-accent"
              >
                {suggestion}
              </button>
            </li>
          ))}
        {messages.map((message, index) => (
          <Bubble
            key={index}
            message={message}
            readMore={copy.readMore}
            name={message.role === 'user' ? copy.you : copy.assistant}
          />
        ))}
        {busy && <li className="text-sm text-muted">{copy.thinking}</li>}
        <li ref={end} aria-hidden="true" />
      </ul>

      <div className="border-t border-line p-3">
        {whatsappNumber && messages.length > 0 && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener nofollow"
            className="mb-2 block text-center text-sm font-medium text-whatsapp underline underline-offset-4"
          >
            {copy.whatsapp}
          </a>
        )}
        <form onSubmit={submit} className="flex gap-2">
          <input
            ref={input}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={400}
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
            className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2.5"
          />
          <button
            type="submit"
            disabled={busy || draft.trim().length < 2}
            className="rounded-full bg-accent px-5 py-2.5 font-medium text-paper disabled:opacity-50"
          >
            {copy.send}
          </button>
        </form>
      </div>
    </section>
  );
}
