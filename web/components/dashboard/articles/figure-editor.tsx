'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { Infographic } from '@/lib/content/types';
import {
  FIGURE_SPECS,
  FIGURE_TYPES,
  emptyFigure,
  fromForm,
  tableRows,
  toForm,
  type FigureForm,
  type FigureType,
} from '@/lib/dashboard/content/figures';
import { replaced, without } from '@/lib/dashboard/content/draft';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Field, Input, Select, Textarea } from '../ui/field';
import { IconButton } from '../ui/icon-button';

interface PartProps {
  readonly form: FigureForm;
  readonly onChange: (form: FigureForm) => void;
}

function Rows({ form, onChange }: PartProps) {
  const { t } = useDash();
  if (form.type === 'table') return null;
  const spec = FIGURE_SPECS[form.type];
  const setCell = (row: number, column: number, text: string) =>
    onChange({ ...form, rows: replaced(form.rows, row, replaced(form.rows[row] ?? [], column, text)) });
  return (
    <div className="space-y-3">
      {form.rows.map((row, index) => (
        <div key={index} className="flex items-start gap-2 rounded-xl border border-line p-3">
          <div className="grid flex-1 gap-2 sm:grid-cols-2">
            {spec.columns.map((column, at) => (
              <Input
                key={column}
                value={row[at] ?? ''}
                onChange={(event) => setCell(index, at, event.target.value)}
                aria-label={t.editor.columns[column]}
                placeholder={t.editor.columns[column]}
                {...(spec.numbers?.includes(column) ? { inputMode: 'decimal' as const, dir: 'ltr' as const } : {})}
              />
            ))}
          </div>
          {!spec.fixed && (
            <IconButton
              icon={Trash2}
              label={t.editor.remove}
              danger
              onClick={() => onChange({ ...form, rows: without(form.rows, index) })}
            />
          )}
        </div>
      ))}
      {!spec.fixed && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onChange({ ...form, rows: [...form.rows, spec.columns.map(() => '')] })}
        >
          <Plus size={16} aria-hidden="true" />
          {t.editor.addRow}
        </Button>
      )}
    </div>
  );
}

function TableFields({ form, onChange }: PartProps) {
  const { t } = useDash();
  const [text, setText] = useState(form.rows.map((row) => row.join(' | ')).join('\n'));
  return (
    <>
      <Field label={t.editor.tableColumns}>
        <Input value={form.extra} onChange={(event) => onChange({ ...form, extra: event.target.value })} />
      </Field>
      <Field label={t.editor.tableRows}>
        <Textarea
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            onChange({ ...form, rows: tableRows(event.target.value) });
          }}
        />
      </Field>
    </>
  );
}

function Extras({ form, onChange }: PartProps) {
  const { t } = useDash();
  if (form.type === 'table') return null;
  const spec = FIGURE_SPECS[form.type];
  return (
    <>
      {spec.unit && (
        <Field label={t.editor.unit}>
          <Input value={form.unit} onChange={(event) => onChange({ ...form, unit: event.target.value })} />
        </Field>
      )}
      {spec.caption && (
        <Field label={t.editor.caption}>
          <Input value={form.caption} onChange={(event) => onChange({ ...form, caption: event.target.value })} />
        </Field>
      )}
      {form.type === 'map' && (
        <Field label={t.editor.routes}>
          <Input dir="ltr" value={form.extra} onChange={(event) => onChange({ ...form, extra: event.target.value })} />
        </Field>
      )}
    </>
  );
}

interface FigureDialogProps {
  readonly open: boolean;
  /** The figure being changed; undefined when a new one is added. */
  readonly figure: Infographic | undefined;
  readonly onSave: (figure: Infographic) => void;
  readonly onClose: () => void;
}

/** One form for every kind of figure. It can be saved only when every row it shows is complete. */
export function FigureDialog({ open, figure, onSave, onClose }: FigureDialogProps) {
  const { t } = useDash();
  const [form, setForm] = useState<FigureForm>(() => (figure ? toForm(figure) : emptyFigure('timeline')));
  const finished = fromForm(form, figure);
  return (
    <Dialog open={open} onClose={onClose} title={t.editor.figures} variant="sheet">
      <div className="space-y-4">
        {!figure && (
          <Field label={t.editor.kind}>
            <Select
              value={form.type}
              onChange={(event) => setForm({ ...emptyFigure(event.target.value as FigureType), title: form.title })}
            >
              {FIGURE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {t.editor.figureTypes[type]}
                </option>
              ))}
            </Select>
          </Field>
        )}
        <Field label={t.editor.figureTitle}>
          <Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
        </Field>
        <Rows form={form} onChange={setForm} />
        {form.type === 'table' && <TableFields form={form} onChange={setForm} />}
        <Extras form={form} onChange={setForm} />
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="quiet" onClick={onClose}>
            {t.common.cancel}
          </Button>
          <Button disabled={!finished} onClick={() => finished && onSave(finished)}>
            {t.common.save}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
