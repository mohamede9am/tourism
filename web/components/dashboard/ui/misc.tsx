'use client';

import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useDash } from '../providers';
import { Button, cn } from './button';

export function PageHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>
      {action}
    </div>
  );
}

const TONES = {
  neutral: 'bg-ink/5 text-ink',
  primary: 'bg-primary/10 text-primary',
  gold: 'bg-gold/15 text-gold',
  danger: 'bg-danger/10 text-danger',
  muted: 'bg-ink/5 text-muted',
} as const;

export function Badge({ tone = 'neutral', children }: { tone?: keyof typeof TONES; children: ReactNode }) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', TONES[tone])}>
      {children}
    </span>
  );
}

/** An empty screen says what belongs here and offers the action that fills it. */
export function EmptyState(props: { icon: LucideIcon; title: string; hint: string; action?: ReactNode }) {
  const { icon: Icon, title, hint, action } = props;
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-line bg-surface/60 px-6 py-14 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
        <Icon size={22} aria-hidden="true" />
      </span>
      <p className="mt-4 text-lg font-medium">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted">{hint}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-lg bg-ink/[0.06]', className)} aria-hidden="true" />;
}

export function LoadError({ onRetry }: { onRetry: () => void }) {
  const { t } = useDash();
  return (
    <div role="alert" className="rounded-2xl border border-danger/30 bg-danger/5 px-5 py-4">
      <p className="text-sm">{t.common.loadFailed}</p>
      <Button variant="outline" size="sm" className="mt-3" onClick={onRetry}>
        {t.common.retry}
      </Button>
    </div>
  );
}

/** A row of choices where one is active, e.g. note categories. Scrolls sideways on a phone instead of wrapping. */
export function Chips<T extends string>(props: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={props.label}
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {props.options.map((option) => (
        <button
          key={option.value}
          role="tab"
          type="button"
          aria-selected={option.value === props.value}
          onClick={() => props.onChange(option.value)}
          className={cn(
            'h-9 shrink-0 rounded-full border px-4 text-sm transition-colors duration-150',
            option.value === props.value
              ? 'border-primary bg-primary text-surface'
              : 'border-line bg-surface text-ink hover:border-muted/60',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
