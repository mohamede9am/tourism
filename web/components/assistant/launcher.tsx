'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import type { AssistantPanelProps } from './panel';

// The chat is fetched when it is opened: a page pays for the button only.
const AssistantPanel = dynamic(() => import('./panel').then((module) => module.AssistantPanel), { ssr: false });

// On a phone it sits above the booking bar where a page has one, and in the corner where it has none.
const LAUNCHER =
  'fixed bottom-4 end-4 z-[1040] flex items-center gap-2 rounded-full bg-ink p-4 text-sm font-medium ' +
  'text-paper shadow-lg print:hidden max-lg:[body:has([data-sticky-cta])_&]:bottom-24 lg:bottom-6 lg:end-6';

type LauncherProps = Omit<AssistantPanelProps, 'onClose'> & { readonly label: string };

/** The button in the corner of every public page. It sits above the booking bar on a phone. */
export function AssistantLauncher({ label, ...panel }: LauncherProps) {
  const [open, setOpen] = useState(false);
  if (open) return <AssistantPanel {...panel} onClose={() => setOpen(false)} />;
  return (
    <button data-floating type="button" onClick={() => setOpen(true)} className={LAUNCHER}>
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 sm:h-5 sm:w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M4 5h16v11H9l-5 4z" strokeLinejoin="round" />
      </svg>
      <span className="max-sm:sr-only">{label}</span>
    </button>
  );
}
