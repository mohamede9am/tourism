'use client';

import type { Choice } from '@/lib/dashboard/content/types';
import { cn } from './button';

interface ChoiceListProps {
  readonly label: string;
  readonly choices: readonly Choice[];
  readonly value: readonly string[];
  readonly onChange: (value: string[]) => void;
}

/** Several of a list, as buttons that stay pressed. Every choice is in view, so nothing has to be remembered. */
export function ChoiceList({ label, choices, value, onChange }: ChoiceListProps) {
  const toggle = (id: string) => onChange(value.includes(id) ? value.filter((item) => item !== id) : [...value, id]);
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {choices.map((choice) => {
          const on = value.includes(choice.id);
          return (
            <button
              key={choice.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(choice.id)}
              className={cn(
                'min-h-9 rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                on ? 'border-primary bg-primary text-surface' : 'border-line bg-surface hover:border-muted/60',
              )}
            >
              {choice.name}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
