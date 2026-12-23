'use client';

import { ArrowDown, ArrowUp, ChartNoAxesColumn, Link2, Pencil, Plus, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { emptySection, moved, replaced, without, type DraftSection } from '@/lib/dashboard/content/draft';
import type { EditorOptions } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Field, Input, Textarea } from '../ui/field';
import { IconButton } from '../ui/icon-button';
import { FigureDialog } from './figure-editor';
import { LinkPicker } from './link-picker';

type Links = NonNullable<EditorOptions['links']['en']>;

interface SectionProps {
  readonly part: DraftSection;
  readonly links: Links;
  readonly onChange: (part: DraftSection) => void;
}

function Figures({ part, onChange }: Omit<SectionProps, 'links'>) {
  const { t } = useDash();
  /** The figure open in the form: its place in the list, or the list's length for a new one. */
  const [editing, setEditing] = useState<number | null>(null);
  const save = (figure: DraftSection['figures'][number]) => {
    const at = editing ?? part.figures.length;
    onChange({
      ...part,
      figures: at < part.figures.length ? replaced(part.figures, at, figure) : [...part.figures, figure],
    });
    setEditing(null);
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      {part.figures.map((figure, index) => (
        <span key={`${figure.title}${index}`} className="flex items-center rounded-lg bg-primary/10 ps-3 text-sm">
          <span className="max-w-52 truncate">
            {t.editor.figureTypes[figure.type]}: {figure.title}
          </span>
          <IconButton icon={Pencil} label={t.common.edit} onClick={() => setEditing(index)} />
          <IconButton
            icon={Trash2}
            label={t.editor.remove}
            danger
            onClick={() => onChange({ ...part, figures: without(part.figures, index) })}
          />
        </span>
      ))}
      <Button variant="outline" size="sm" onClick={() => setEditing(part.figures.length)}>
        <ChartNoAxesColumn size={16} aria-hidden="true" />
        {t.editor.addFigure}
      </Button>
      {editing !== null && (
        <FigureDialog open figure={part.figures[editing]} onSave={save} onClose={() => setEditing(null)} />
      )}
    </div>
  );
}

function SectionFields({ part, links, onChange }: SectionProps) {
  const { t } = useDash();
  const box = useRef<HTMLTextAreaElement>(null);
  const [picking, setPicking] = useState(false);
  /** Puts the link's code around the selected words, or leaves the page's own title when nothing is selected. */
  const insert = (code: string) => {
    const [from, to] = [box.current?.selectionStart ?? part.body.length, box.current?.selectionEnd ?? part.body.length];
    const words = part.body.slice(from, to).trim();
    const link = words ? `[[${code}|${words}]]` : `[[${code}]]`;
    onChange({ ...part, body: `${part.body.slice(0, from)}${link}${part.body.slice(to)}` });
    setPicking(false);
  };
  return (
    <div className="space-y-3">
      <Field label={t.editor.heading}>
        <Input
          value={part.heading}
          maxLength={300}
          onChange={(event) => onChange({ ...part, heading: event.target.value })}
        />
      </Field>
      <Field label={t.editor.paragraphs}>
        <Textarea
          ref={box}
          value={part.body}
          onChange={(event) => onChange({ ...part, body: event.target.value })}
          className="min-h-44 [field-sizing:content]"
        />
      </Field>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setPicking(true)}>
          <Link2 size={16} aria-hidden="true" />
          {t.editor.addLink}
        </Button>
        <Figures part={part} onChange={onChange} />
      </div>
      {picking && <LinkPicker open links={links} onPick={insert} onClose={() => setPicking(false)} />}
    </div>
  );
}

interface SectionsProps {
  readonly sections: readonly DraftSection[];
  readonly links: Links;
  readonly onChange: (sections: readonly DraftSection[]) => void;
}

export function SectionsEditor({ sections, links, onChange }: SectionsProps) {
  const { t } = useDash();
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">{t.editor.body}</h2>
      <ol className="space-y-4">
        {sections.map((part, index) => (
          <li key={part.key} className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="mb-1 flex justify-end">
              <IconButton
                icon={ArrowUp}
                label={t.editor.up}
                disabled={index === 0}
                onClick={() => onChange(moved(sections, index, -1))}
              />
              <IconButton
                icon={ArrowDown}
                label={t.editor.down}
                disabled={index === sections.length - 1}
                onClick={() => onChange(moved(sections, index, 1))}
              />
              <IconButton
                icon={Trash2}
                label={t.editor.remove}
                danger
                onClick={() => onChange(without(sections, index))}
              />
            </div>
            <SectionFields part={part} links={links} onChange={(next) => onChange(replaced(sections, index, next))} />
          </li>
        ))}
      </ol>
      <Button variant="outline" className="mt-4" onClick={() => onChange([...sections, emptySection()])}>
        <Plus size={18} aria-hidden="true" />
        {t.editor.addSection}
      </Button>
    </section>
  );
}
