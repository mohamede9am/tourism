'use client';

import { useEffect, useState } from 'react';
import { useDash } from '../providers';
import { Field, Input } from '../ui/field';
import { EntryCard, NewPassword, text, useEntry } from './entry-card';

export function JoinForm() {
  const { t } = useDash();
  const { enter, error, busy, setError } = useEntry('join');
  const [secret, setSecret] = useState<string | null>(null);
  useEffect(() => {
    const found = window.location.hash.slice(1);
    setSecret((before) => found || (before ?? ''));
    // Out of the address bar and the history at once, so it is not left on a shared screen.
    window.history.replaceState(null, '', window.location.pathname);
  }, []);
  const send = (form: FormData) => {
    const password = text(form, 'password');
    if (!secret) return setError(t.login.noLink);
    if (password !== text(form, 'repeat')) return setError(t.login.errors.mismatch);
    void enter({ secret, password });
  };
  return (
    <EntryCard
      title={t.login.joinTitle}
      hint={secret === '' ? t.login.noLink : t.login.joinHint}
      submit={t.login.joinSubmit}
      error={error}
      busy={busy}
      onSubmit={send}
    >
      <NewPassword label={t.login.password} />
      <Field label={t.login.repeat}>
        <Input name="repeat" type="password" dir="ltr" required autoComplete="new-password" />
      </Field>
    </EntryCard>
  );
}
