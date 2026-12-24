'use client';

import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent, type ReactNode } from 'react';
import { useDash } from '../providers';
import { Brand } from '../sidebar';
import { Button } from '../ui/button';
import { Field, Input } from '../ui/field';

type Way = 'login' | 'setup' | 'join';

/** Sends a way in to the web server, then opens the dashboard or says why not. */
export const useEntry = (way: Way) => {
  const { t } = useDash();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const words: Readonly<Record<string, string>> = t.login.errors;
  const enter = async (details: Readonly<Record<string, string>>): Promise<void> => {
    setBusy(true);
    setError(null);
    const response = await fetch('/dashboard/api/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ way, ...details }),
    }).catch(() => null);
    if (response?.ok) return router.replace('/dashboard');
    const answer = (await response?.json().catch(() => null)) as { error?: { code?: string } } | null;
    setError(words[answer?.error?.code ?? ''] ?? t.login.errors.unreachable);
    setBusy(false);
  };
  return { enter, error, busy, setError };
};

interface EntryCardProps {
  readonly title: string;
  readonly hint?: string;
  readonly error: string | null;
  readonly submit: string;
  readonly busy: boolean;
  readonly onSubmit: (form: FormData) => void;
  readonly children: ReactNode;
  readonly footer?: ReactNode;
}

/** The one card every way in is drawn on. */
export function EntryCard({ title, hint, error, submit, busy, onSubmit, children, footer }: EntryCardProps) {
  const { t } = useDash();
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(new FormData(event.currentTarget));
  };
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-4 py-8">
      <motion.div
        className="w-full max-w-sm rounded-2xl border border-line bg-surface p-6 shadow-xl shadow-ink/5 sm:p-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="-mx-5 -mt-3">
          <Brand collapsed={false} />
        </div>
        <h1 className="mt-4 text-2xl font-semibold">{title}</h1>
        {hint && <p className="mt-1.5 text-sm leading-relaxed text-muted">{hint}</p>}
        <form onSubmit={send} className="mt-6 space-y-4">
          {children}
          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? t.common.loading : submit}
          </Button>
        </form>
        {footer}
      </motion.div>
    </main>
  );
}

/** A new password and its rule. Browsers offer to make and keep one for a field marked this way. */
export function NewPassword({ label }: { label: string }) {
  const { t } = useDash();
  return (
    <div>
      <Field label={label}>
        <Input
          name="password"
          type="password"
          dir="ltr"
          required
          minLength={12}
          maxLength={128}
          autoComplete="new-password"
        />
      </Field>
      <p className="mt-1.5 text-xs text-muted">{t.login.rule}</p>
    </div>
  );
}

export const text = (form: FormData, name: string): string => String(form.get(name) ?? '');
