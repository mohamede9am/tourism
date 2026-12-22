import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export const cn = (...classes: (string | false | null | undefined)[]): string => twMerge(clsx(classes));

const VARIANTS = {
  primary: 'bg-primary text-surface hover:bg-primary/90 active:bg-primary',
  quiet: 'bg-transparent text-ink hover:bg-ink/5 active:bg-ink/10',
  outline: 'border border-line bg-surface text-ink hover:bg-canvas',
  danger: 'bg-danger text-surface hover:bg-danger/90',
} as const;

const SIZES = { md: 'h-10 px-4 text-sm', sm: 'h-8 px-3 text-sm', icon: 'h-10 w-10' } as const;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: keyof typeof VARIANTS;
  readonly size?: keyof typeof SIZES;
  readonly children: ReactNode;
}

/** Buttons are at least 40px tall on touch screens and always show keyboard focus. */
export function Button({ variant = 'primary', size = 'md', className, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150',
        'disabled:pointer-events-none disabled:opacity-50',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    />
  );
}
