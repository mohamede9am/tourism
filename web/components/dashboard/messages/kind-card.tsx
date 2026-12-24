'use client';

import { ChevronDown, Copy } from 'lucide-react';
import { toast } from 'sonner';
import type { MessageKind, MessageTemplate } from '@/lib/dashboard/messages/types';
import { useCan } from '../me';
import { useDash } from '../providers';
import { Button, cn } from '../ui/button';
import { Badge } from '../ui/misc';

function Switch({ label, on, busy, onTurn }: { label: string; on: boolean; busy: boolean; onTurn: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={busy}
      onClick={onTurn}
      className={cn(
        'relative h-7 w-12 shrink-0 rounded-full border transition-colors disabled:opacity-60',
        'after:absolute after:-inset-2 after:content-[""]',
        on ? 'border-primary bg-primary' : 'border-muted bg-surface',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-1 h-[1.125rem] w-[1.125rem] rounded-full transition-[inset-inline-start]',
          on ? 'start-[1.625rem] bg-surface' : 'start-1 bg-muted',
        )}
      />
    </button>
  );
}

function TemplateText({ template }: { template: MessageTemplate }) {
  const { t } = useDash();
  const m = t.messages;
  const copy = async () => {
    await navigator.clipboard.writeText(template.text).catch(() => undefined);
    toast.success(m.copied);
  };
  return (
    <div className="rounded-xl border border-line p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h4 className="text-sm font-semibold">{m.languages[template.language]}</h4>
        <Badge tone={template.state === 'ready' ? 'primary' : 'muted'}>
          {template.state ? m.states[template.state] : m.unknown}
        </Badge>
        <Button variant="quiet" size="sm" className="ms-auto" onClick={() => void copy()}>
          <Copy size={16} aria-hidden="true" />
          {m.copy}
        </Button>
      </div>
      <p
        lang={template.language}
        dir={template.language === 'ar' ? 'rtl' : 'ltr'}
        className="mt-3 whitespace-pre-line text-sm leading-relaxed"
      >
        {template.text}
      </p>
    </div>
  );
}

interface KindCardProps {
  readonly kind: MessageKind;
  readonly on: boolean;
  readonly busy: boolean;
  readonly templates: readonly MessageTemplate[];
  readonly onTurn: (on: boolean) => void;
}

/** One message: when it goes, whether it is on, and the words WhatsApp has to approve for it. */
export function KindCard({ kind, on, busy, templates, onTurn }: KindCardProps) {
  const { t } = useDash();
  const mayTurn = useCan()({ write: 'messaging' });
  const m = t.messages;
  const { name, when } = m.kinds[kind];
  return (
    <li className="rounded-2xl border border-line bg-surface">
      <div className="flex items-start gap-4 p-5">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold">{name}</h3>
          <p className="mt-1 text-sm text-muted">{when}</p>
        </div>
        <Switch label={name} on={on} busy={busy || !mayTurn} onTurn={() => onTurn(!on)} />
      </div>
      <details className="group border-t border-line">
        <summary className="flex min-h-11 cursor-pointer list-none flex-wrap items-center gap-2 px-5 py-2.5 text-sm [&::-webkit-details-marker]:hidden">
          <span className="font-medium">{m.templates}</span>
          <bdi className="font-mono text-xs text-muted">{kind}</bdi>
          {templates.map(({ language, state }) => (
            <Badge key={language} tone={state === 'ready' ? 'primary' : 'muted'}>
              {m.languages[language]}: {state ? m.states[state] : m.unknown}
            </Badge>
          ))}
          <ChevronDown size={16} aria-hidden="true" className="ms-auto transition-transform group-open:rotate-180" />
        </summary>
        <div className="space-y-3 px-5 pb-5">
          <p className="text-sm text-muted">{m.templateHint}</p>
          <div className="grid gap-3 lg:grid-cols-2">
            {templates.map((template) => (
              <TemplateText key={template.language} template={template} />
            ))}
          </div>
        </div>
      </details>
    </li>
  );
}
