'use client';

import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { useDash } from './providers';
import { Brand } from './sidebar';
import { Button } from './ui/button';
import { Field, Input } from './ui/field';

export function LoginForm() {
  const { t } = useDash();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const token = String(new FormData(event.currentTarget).get('token') ?? '');
    const response = await fetch('/dashboard/api/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    }).catch(() => null);
    if (response?.ok) {
      router.replace('/dashboard');
      return;
    }
    setError(response?.status === 401 ? t.login.wrong : t.login.unreachable);
    setBusy(false);
  };

  return (
    <main className="grid min-h-dvh place-items-center px-4">
      <motion.div
        className="w-full max-w-sm rounded-2xl border border-line bg-surface p-6 shadow-xl shadow-ink/5 sm:p-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="-mx-5 -mt-3">
          <Brand collapsed={false} />
        </div>
        <h1 className="mt-4 text-2xl font-semibold">{t.login.title}</h1>
        <p className="mt-1 text-sm text-muted">{t.login.hint}</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <Field label={t.login.token} error={error ?? undefined}>
            <Input
              name="token"
              type="password"
              required
              autoComplete="current-password"
              aria-invalid={error !== null}
              dir="ltr"
            />
          </Field>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? t.common.loading : t.login.submit}
          </Button>
        </form>
      </motion.div>
    </main>
  );
}
