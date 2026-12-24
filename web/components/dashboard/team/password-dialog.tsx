'use client';

import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Field, Input } from '../ui/field';
import { NewPassword, text } from './entry-card';

/** A person changes their own password. The current one is asked for, so an open screen is not enough. */
export function PasswordDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useDash();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const words: Readonly<Record<string, string>> = t.login.errors;
  const close = () => {
    setError(null);
    onClose();
  };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    const response = await fetch('/dashboard/api/session/password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current: text(form, 'current'), next: text(form, 'password') }),
    }).catch(() => null);
    setBusy(false);
    if (response?.ok) {
      toast.success(t.account.changed);
      return close();
    }
    const answer = (await response?.json().catch(() => null)) as { error?: { code?: string } } | null;
    setError(words[answer?.error?.code ?? ''] ?? t.common.failed);
  };
  return (
    <Dialog open={open} onClose={close} title={t.account.change}>
      <form onSubmit={(event) => void submit(event)} className="space-y-4">
        <Field label={t.account.current} error={error ?? undefined}>
          <Input name="current" type="password" dir="ltr" required autoComplete="current-password" />
        </Field>
        <NewPassword label={t.account.next} />
        <Button type="submit" className="w-full" disabled={busy}>
          {t.common.save}
        </Button>
      </form>
    </Dialog>
  );
}
