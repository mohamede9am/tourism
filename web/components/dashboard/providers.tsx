'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'motion/react';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { Toaster } from 'sonner';
import { dashDictionary, dashDir, type DashLocale, type Dictionary } from '@/lib/dashboard/i18n';

interface DashContext {
  readonly locale: DashLocale;
  readonly dir: 'rtl' | 'ltr';
  readonly t: Dictionary;
}

const Context = createContext<DashContext | null>(null);

/** The dashboard's language, direction and strings. */
export const useDash = (): DashContext => {
  const value = useContext(Context);
  if (!value) throw new Error('useDash must be used inside DashProviders');
  return value;
};

/** One spring for everything that opens, closes or slides, so the whole dashboard moves the same way. */
export const SPRING = { type: 'spring', stiffness: 380, damping: 34, mass: 0.9 } as const;

export function DashProviders({ locale, children }: { locale: DashLocale; children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({ defaultOptions: { queries: { staleTime: 20_000, retry: 1, refetchOnWindowFocus: false } } }),
  );
  const dir = dashDir(locale);
  return (
    <QueryClientProvider client={client}>
      <MotionConfig reducedMotion="user" transition={SPRING}>
        <Context.Provider value={{ locale, dir, t: dashDictionary(locale) }}>{children}</Context.Provider>
      </MotionConfig>
      <Toaster position={dir === 'rtl' ? 'bottom-left' : 'bottom-right'} dir={dir} richColors closeButton />
    </QueryClientProvider>
  );
}
