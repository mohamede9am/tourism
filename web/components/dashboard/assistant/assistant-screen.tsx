'use client';

import { useQuery } from '@tanstack/react-query';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { api } from '@/lib/dashboard/api';
import type { KnowledgeSection } from '@/lib/dashboard/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Input } from '../ui/field';
import { LoadError, PageHeader, Skeleton } from '../ui/misc';

function Section({ section }: { section: KnowledgeSection }) {
  const { t } = useDash();
  return (
    <details className="group rounded-2xl border border-line bg-surface" open={section.items.length > 0}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-medium">
        {section.title}
        <span className="rounded-full bg-ink/5 px-2.5 py-0.5 text-xs tabular-nums text-muted">
          {section.items.length}
        </span>
      </summary>
      <div className="border-t border-line px-5 py-4">
        {section.items.length === 0 && <p className="text-sm text-muted">{t.assistant.nothing}</p>}
        <dl className="space-y-3">
          {section.items.map((item) => (
            <div key={item.title}>
              <dt className="text-sm font-medium">{item.title}</dt>
              <dd className="whitespace-pre-line text-sm text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  );
}

/** Shows exactly what the assistant would be given. Asking stays disabled until a model is connected. */
export function AssistantScreen() {
  const { t } = useDash();
  const knowledge = useQuery({
    queryKey: ['assistant', 'knowledge'],
    queryFn: () => api<{ configured: boolean; sections: KnowledgeSection[] }>('/assistant/knowledge'),
  });
  const configured = knowledge.data?.configured ?? false;

  return (
    <>
      <PageHeader title={t.assistant.title} />
      {knowledge.isSuccess && !configured && (
        <div className="mb-6 flex gap-4 rounded-2xl border border-gold/30 bg-gold/10 p-5">
          <Sparkles size={22} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
          <div>
            <p className="font-medium">{t.assistant.off}</p>
            <p className="mt-1 text-sm text-muted">{t.assistant.offText}</p>
          </div>
        </div>
      )}
      <form className="mb-8 flex gap-2" onSubmit={(event) => event.preventDefault()}>
        <Input placeholder={t.assistant.ask} aria-label={t.assistant.ask} disabled={!configured} />
        <Button type="submit" disabled={!configured}>
          {t.assistant.send}
        </Button>
      </form>

      <h2 className="mb-1 text-lg font-semibold">{t.assistant.knows}</h2>
      <p className="mb-4 flex items-center gap-2 text-sm text-muted">
        <ShieldCheck size={16} className="text-primary" aria-hidden="true" />
        {t.assistant.privacy}
      </p>
      {knowledge.isPending && <Skeleton className="h-40" />}
      {knowledge.isError && <LoadError onRetry={() => void knowledge.refetch()} />}
      <div className="space-y-3">
        {knowledge.data?.sections.map((section) => (
          <Section key={section.key} section={section} />
        ))}
      </div>
    </>
  );
}
