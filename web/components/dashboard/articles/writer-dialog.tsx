'use client';

import type { SectionCode } from '@siyaha/seo-core';
import { useState, type FormEvent } from 'react';
import type { ArticleKind, EditorOptions } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { ChoiceList } from '../ui/choice-list';
import { Dialog } from '../ui/dialog';
import { Field, Input, Select, Textarea } from '../ui/field';
import { useStartJob, useWriterState } from './use-writer';

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function Budget() {
  const { t } = useDash();
  const { data } = useWriterState();
  if (!data) return null;
  if (!data.configured) return <p className="rounded-xl bg-gold/10 px-4 py-3 text-sm">{t.writer.off}</p>;
  return (
    <p className="text-sm text-muted">
      {t.writer.budget}: <bdi>{dollars.format(data.budget.spentCents / 100)}</bdi> {t.writer.of}{' '}
      <bdi>{dollars.format(data.budget.limitCents / 100)}</bdi>
    </p>
  );
}

interface WriterDialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly options: EditorOptions;
  /** Filled in when the screen was opened from a search worth writing for. */
  readonly subject: string;
}

const MAX_LINKS = 60;

/** Asks for an article: what it is about, where it belongs and what it sells. The writer does the rest. */
export function WriterDialog({ open, onClose, options, subject }: WriterDialogProps) {
  const { t, locale } = useDash();
  const [kind, setKind] = useState<ArticleKind>('history');
  const [section, setSection] = useState<SectionCode>(locale);
  const [places, setPlaces] = useState<string[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const start = useStartJob(t.writer.started, onClose);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (name: string) => String(form.get(name) ?? '').trim();
    // Tours and places come first in the list, so the cut never loses the pages that sell.
    const links = (options.links[section] ?? []).slice(0, MAX_LINKS);
    start.mutate({
      type: 'write',
      ref: text('ref'),
      subject: text('subject'),
      focusKeyword: text('focusKeyword'),
      angle: text('angle'),
      primaryTourId: text('tour'),
      kind,
      section,
      links,
      attractionIds: places,
      topicIds: topics,
    });
  };
  return (
    <Dialog open={open} onClose={onClose} title={t.writer.title} description={t.writer.intro} variant="sheet">
      <form onSubmit={submit} className="space-y-4">
        <Budget />
        <Field label={t.writer.subject}>
          <Textarea
            name="subject"
            defaultValue={subject}
            required
            minLength={8}
            maxLength={300}
            rows={2}
            className="min-h-16"
            placeholder={t.writer.subjectHint}
          />
        </Field>
        <Field label={t.editor.keyword}>
          <Input name="focusKeyword" defaultValue={subject} maxLength={120} />
        </Field>
        <Field label={t.writer.angle}>
          <Textarea name="angle" maxLength={1000} rows={2} className="min-h-16" />
        </Field>
        <Field label={t.content.ref}>
          <Input name="ref" dir="ltr" required pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="sultan-hassan-mosque" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label={t.editor.kind}>
            <Select
              value={kind}
              onChange={(event) => {
                setKind(event.target.value as ArticleKind);
                setTopics([]);
              }}
            >
              <option value="history">{t.content.kinds.history}</option>
              <option value="guide">{t.content.kinds.guide}</option>
            </Select>
          </Field>
          <Field label={t.content.language}>
            <Select value={section} onChange={(event) => setSection(event.target.value as SectionCode)}>
              <option value="ar">{t.content.sections.ar}</option>
              <option value="en">{t.content.sections.en}</option>
            </Select>
          </Field>
        </div>
        <Field label={t.editor.tour}>
          <Select name="tour" defaultValue="">
            <option value="">{t.editor.chooseTour}</option>
            {options.tours.map((tour) => (
              <option key={tour.id} value={tour.id}>
                {tour.name}
              </option>
            ))}
          </Select>
        </Field>
        <ChoiceList label={t.editor.topics} choices={options.topics[kind]} value={topics} onChange={setTopics} />
        <ChoiceList label={t.editor.places} choices={options.places} value={places} onChange={setPlaces} />
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="quiet" onClick={onClose}>
            {t.common.cancel}
          </Button>
          <Button type="submit" disabled={start.isPending}>
            {t.writer.start}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
