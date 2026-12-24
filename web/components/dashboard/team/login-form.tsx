'use client';

import { useState } from 'react';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input } from '../ui/field';
import { EntryCard, NewPassword, text, useEntry } from './entry-card';

function Email() {
  const { t } = useDash();
  return (
    <Field label={t.login.email}>
      <Input name="email" type="email" dir="ltr" required autoComplete="username" />
    </Field>
  );
}

function SignIn({ onSetup }: { onSetup: () => void }) {
  const { t } = useDash();
  const { enter, error, busy } = useEntry('login');
  return (
    <EntryCard
      title={t.login.title}
      submit={t.login.submit}
      error={error}
      busy={busy}
      onSubmit={(form) => void enter({ email: text(form, 'email'), password: text(form, 'password') })}
      footer={
        <Button variant="quiet" size="sm" className="mt-4 w-full" onClick={onSetup}>
          {t.login.firstTime}
        </Button>
      }
    >
      <Email />
      <Field label={t.login.password}>
        <Input name="password" type="password" dir="ltr" required autoComplete="current-password" />
      </Field>
    </EntryCard>
  );
}

function Setup({ onBack }: { onBack: () => void }) {
  const { t } = useDash();
  const { enter, error, busy } = useEntry('setup');
  const send = (form: FormData) =>
    void enter({
      key: text(form, 'key'),
      name: text(form, 'name'),
      email: text(form, 'email'),
      password: text(form, 'password'),
    });
  return (
    <EntryCard
      title={t.login.setupTitle}
      hint={t.login.setupHint}
      submit={t.login.setupSubmit}
      error={error}
      busy={busy}
      onSubmit={send}
      footer={
        <Button variant="quiet" size="sm" className="mt-4 w-full" onClick={onBack}>
          {t.login.back}
        </Button>
      }
    >
      <Field label={t.login.key}>
        <Input name="key" type="password" dir="ltr" required autoComplete="off" />
      </Field>
      <Field label={t.login.name}>
        <Input name="name" required minLength={2} maxLength={80} autoComplete="name" />
      </Field>
      <Email />
      <NewPassword label={t.login.password} />
    </EntryCard>
  );
}

export function LoginForm() {
  const [setup, setSetup] = useState(false);
  return setup ? <Setup onBack={() => setSetup(false)} /> : <SignIn onSetup={() => setSetup(true)} />;
}
