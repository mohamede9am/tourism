'use client';

import { Plus, Trash2 } from 'lucide-react';
import { replaced, without } from '@/lib/dashboard/content/draft';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Input, Textarea } from '../ui/field';
import { IconButton } from '../ui/icon-button';

interface PairsProps<T extends object> {
  readonly title: string;
  readonly add: string;
  readonly items: readonly T[];
  readonly empty: T;
  readonly first: { readonly key: keyof T; readonly label: string };
  readonly second: { readonly key: keyof T; readonly label: string; readonly kind: 'text' | 'url' };
  readonly onChange: (items: readonly T[]) => void;
}

/** A list of two-part rows: a source and its address, or a question and its answer. */
export function PairsEditor<T extends object>(props: PairsProps<T>) {
  const { title, add, items, empty, first, second, onChange } = props;
  const { t } = useDash();
  const text = (item: T, key: keyof T) => String(item[key] ?? '');
  const set = (index: number, key: keyof T, value: string) =>
    onChange(replaced(items, index, { ...(items[index] ?? empty), [key]: value }));
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2 rounded-2xl border border-line bg-surface p-4">
            <div className="grid flex-1 gap-2">
              <Input
                value={text(item, first.key)}
                maxLength={300}
                onChange={(event) => set(index, first.key, event.target.value)}
                aria-label={first.label}
                placeholder={first.label}
              />
              {second.kind === 'url' ? (
                <Input
                  type="url"
                  dir="ltr"
                  value={text(item, second.key)}
                  onChange={(event) => set(index, second.key, event.target.value.trim())}
                  aria-label={second.label}
                  placeholder={second.label}
                />
              ) : (
                <Textarea
                  value={text(item, second.key)}
                  onChange={(event) => set(index, second.key, event.target.value)}
                  aria-label={second.label}
                  placeholder={second.label}
                  className="min-h-20 [field-sizing:content]"
                />
              )}
            </div>
            <IconButton icon={Trash2} label={t.editor.remove} danger onClick={() => onChange(without(items, index))} />
          </li>
        ))}
      </ul>
      <Button variant="outline" className="mt-3" onClick={() => onChange([...items, empty])}>
        <Plus size={18} aria-hidden="true" />
        {add}
      </Button>
    </section>
  );
}
