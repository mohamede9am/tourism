'use client';

import type { MessagingView } from '@/lib/dashboard/messages/types';
import { useDash } from '../providers';
import { Badge } from '../ui/misc';

const Code = ({ children }: { children: string }) => (
  <code className="break-all rounded bg-ink/5 px-1.5 py-0.5" dir="ltr">
    {children}
  </code>
);

/** Whether Hena can be used, with which kind of key, and the names of what is missing. Never a key. */
export function ConnectionCard({ view }: { view: MessagingView }) {
  const { t } = useDash();
  const m = t.messages;
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-lg font-semibold">{m.connection}</h2>
        <Badge tone={view.ready ? 'primary' : 'muted'}>{view.ready ? m.ready : m.notReady}</Badge>
        {view.mode && <Badge tone={view.mode === 'live' ? 'primary' : 'gold'}>{m.modes[view.mode]}</Badge>}
      </div>
      {view.missing.length > 0 && (
        <div className="mt-3 text-sm">
          <p className="text-muted">{m.missing}</p>
          <ul className="mt-1 flex flex-wrap gap-2">
            {view.missing.map((name) => (
              <li key={name}>
                <Code>{name}</Code>
              </li>
            ))}
          </ul>
        </div>
      )}
      {view.problem && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {t.messages.errors[view.problem] ?? m.problem.replace('{code}', view.problem)}
        </p>
      )}
      <p className="mt-3 text-sm text-muted">{m.webhook}</p>
      <p className="mt-1 flex flex-wrap gap-2 text-sm">
        <Code>/api/webhooks/hena</Code>
        <Code>message.status_updated</Code>
      </p>
    </section>
  );
}
