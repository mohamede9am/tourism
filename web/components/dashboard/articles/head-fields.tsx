'use client';

import { countWords, slugify, type SectionCode } from '@siyaha/seo-core';
import { useMutation } from '@tanstack/react-query';
import { Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { api } from '@/lib/dashboard/api';
import { fromDraft, type DraftText } from '@/lib/dashboard/content/draft';
import type { ArticleKind } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { toastError } from '../ui/error-toast';
import { Field, Input, Textarea } from '../ui/field';

export interface HeadProps {
  readonly draft: DraftText;
  readonly section: SectionCode;
  readonly kind: ArticleKind;
  readonly onChange: (draft: DraftText) => void;
}

/** A field's length beside the range that reads well, in the accent colour once it is inside it. */
function Count({ value, range, unit }: { value: number; range: readonly [number, number]; unit: string }) {
  const good = value >= range[0] && value <= range[1];
  return (
    <span className={`mt-1 block text-xs ${good ? 'text-primary' : 'text-muted'}`}>
      <bdi>
        {value} {unit} ({range[0]}–{range[1]})
      </bdi>
    </span>
  );
}

function Preview({ draft, path }: { draft: DraftText; path: string }) {
  const { t } = useDash();
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <p className="text-xs text-muted">{t.editor.preview}</p>
      <p className="mt-2 truncate text-xs text-muted" dir="ltr">
        {path}
      </p>
      <p className="truncate text-lg text-primary">{draft.title || '…'}</p>
      <p className="line-clamp-2 text-sm text-muted">{draft.description || '…'}</p>
    </div>
  );
}

interface Snippets {
  readonly options: readonly { readonly title: string; readonly description: string }[];
}
const MIN_TEXT = 100;
const MAX_TEXT = 7000;

/** Three ways to say it in the search results, read from the article itself. Nothing changes until one is chosen. */
function Suggestions({ draft, section, kind, onChange }: HeadProps) {
  const { t } = useDash();
  const text = [draft.answer, ...fromDraft(draft).sections.flatMap((part) => [part.heading, ...part.paragraphs])]
    .join('\n')
    .slice(0, MAX_TEXT);
  const ask = useMutation({
    mutationFn: () =>
      api<Snippets>('/writer/snippets', {
        method: 'POST',
        body: { section, kind, focusKeyword: draft.focusKeyword, text },
      }),
    onError: (error) => toastError(error, t.writer.errors, t.common.failed),
  });
  return (
    <div>
      <Button
        variant="outline"
        size="sm"
        disabled={ask.isPending || text.length < MIN_TEXT}
        onClick={() => ask.mutate()}
      >
        <Sparkles size={16} aria-hidden="true" />
        {ask.isPending ? t.editor.suggesting : t.editor.suggest}
      </Button>
      {ask.data && (
        <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-surface">
          {ask.data.options.map((option) => (
            <li key={option.title} className="flex items-start gap-3 p-4">
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{option.title}</span>
                <span className="block text-sm text-muted">{option.description}</span>
              </span>
              <Button size="sm" variant="outline" onClick={() => onChange({ ...draft, ...option })}>
                {t.editor.use}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Labelled({ label, after, children }: { label: string; after?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <Field label={label}>{children}</Field>
      {after}
    </div>
  );
}

/** What a searcher and a reader meet first: the title, the address, the description and the direct answer. */
export function HeadFields(props: HeadProps) {
  const { draft, section, kind, onChange } = props;
  const { t } = useDash();
  const set = (change: Partial<DraftText>) => onChange({ ...draft, ...change });
  const letters = (text: string) => Array.from(text.trim()).length;
  return (
    <section className="space-y-4">
      <Labelled
        label={t.editor.title}
        after={<Count value={letters(draft.title)} range={[30, 60]} unit={t.editor.letters} />}
      >
        <Input value={draft.title} maxLength={160} onChange={(event) => set({ title: event.target.value })} />
      </Labelled>
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <Field label={t.editor.slug}>
            <Input value={draft.slug} maxLength={80} onChange={(event) => set({ slug: event.target.value.trim() })} />
          </Field>
        </div>
        <Button variant="outline" onClick={() => set({ slug: slugify(draft.title, section) })}>
          {t.editor.slugFromTitle}
        </Button>
      </div>
      <p className="text-xs text-muted">{t.editor.slugNote}</p>
      <Field label={t.editor.keyword}>
        <Input
          value={draft.focusKeyword}
          maxLength={120}
          onChange={(event) => set({ focusKeyword: event.target.value })}
        />
      </Field>
      <Labelled
        label={t.editor.description}
        after={<Count value={letters(draft.description)} range={[70, 160]} unit={t.editor.letters} />}
      >
        <Textarea
          value={draft.description}
          maxLength={300}
          className="min-h-20"
          onChange={(event) => set({ description: event.target.value })}
        />
      </Labelled>
      <Preview draft={draft} path={`/${section} › ${kind} › ${draft.slug}`} />
      <Suggestions {...props} />
      <Labelled
        label={t.editor.answer}
        after={<Count value={countWords(draft.answer)} range={[30, 80]} unit={t.editor.words} />}
      >
        <Textarea
          value={draft.answer}
          maxLength={1200}
          className="min-h-28 [field-sizing:content]"
          onChange={(event) => set({ answer: event.target.value })}
        />
      </Labelled>
    </section>
  );
}
