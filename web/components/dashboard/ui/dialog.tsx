'use client';

import * as RadixDialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useDash } from '../providers';
import { cn } from './button';

interface DialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly description?: string;
  readonly children: ReactNode;
  /** `sheet` slides in from the side on large screens; both rise from the bottom on phones. */
  readonly variant?: 'modal' | 'sheet';
}

const PANEL = {
  modal:
    'inset-x-0 bottom-0 max-h-[92dvh] rounded-t-2xl sm:inset-auto sm:start-1/2 sm:top-1/2 sm:w-full sm:max-w-lg sm:rounded-2xl',
  sheet:
    'inset-x-0 bottom-0 max-h-[92dvh] rounded-t-2xl sm:inset-y-0 sm:start-auto sm:end-0 sm:max-h-none sm:w-full sm:max-w-md sm:rounded-none',
} as const;

type Pose = Record<string, string | number>;

/**
 * Where a panel rests and where it comes from. On a phone every panel rises from the bottom edge; on a wider screen
 * a modal grows from the centre and a sheet slides in from the end side (the left in Arabic).
 */
const panelMotion = (variant: 'modal' | 'sheet', dir: 'rtl' | 'ltr'): { hidden: Pose; shown: Pose } => {
  const wide = typeof window !== 'undefined' && window.matchMedia('(min-width: 640px)').matches;
  if (!wide) return { hidden: { y: '100%' }, shown: { y: 0 } };
  if (variant === 'sheet') return { hidden: { x: dir === 'rtl' ? '-100%' : '100%' }, shown: { x: 0 } };
  const x = dir === 'rtl' ? '50%' : '-50%';
  return { hidden: { opacity: 0, scale: 0.96, x, y: '-46%' }, shown: { opacity: 1, scale: 1, x, y: '-50%' } };
};

/**
 * Every pop-up in the dashboard. Radix handles focus, Escape and screen readers; Motion handles the entrance and,
 * because the content stays mounted until the exit finishes, the way out as well.
 */
export function Dialog({ open, onClose, title, description, children, variant = 'modal' }: DialogProps) {
  const { t, dir } = useDash();
  const { hidden, shown } = panelMotion(variant, dir);

  return (
    <RadixDialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <AnimatePresence>
        {open && (
          <RadixDialog.Portal forceMount>
            <RadixDialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              />
            </RadixDialog.Overlay>
            <RadixDialog.Content asChild forceMount {...(description ? {} : { 'aria-describedby': undefined })}>
              <motion.div
                dir={dir}
                className={cn('fixed z-50 flex flex-col bg-surface shadow-2xl shadow-ink/20', PANEL[variant])}
                initial={hidden}
                animate={shown}
                exit={hidden}
              >
                <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
                  <div>
                    <RadixDialog.Title className="text-lg font-semibold">{title}</RadixDialog.Title>
                    {description && (
                      <RadixDialog.Description className="mt-1 text-sm text-muted">
                        {description}
                      </RadixDialog.Description>
                    )}
                  </div>
                  <RadixDialog.Close
                    aria-label={t.common.close}
                    className="-me-2 -mt-1 grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    <X size={18} aria-hidden="true" />
                  </RadixDialog.Close>
                </header>
                <div className="overflow-y-auto px-5 py-5">{children}</div>
              </motion.div>
            </RadixDialog.Content>
          </RadixDialog.Portal>
        )}
      </AnimatePresence>
    </RadixDialog.Root>
  );
}
