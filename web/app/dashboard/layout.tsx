import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DashProviders } from '@/components/dashboard/providers';
import { dashDictionary, dashDir } from '@/lib/dashboard/i18n';
import { dashLocale } from '@/lib/dashboard/session';
import './dashboard.css';

// The dashboard is private: never indexed, never cached by a shared cache.
export const metadata: Metadata = { title: 'Dashboard', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function DashboardRootLayout({ children }: { children: ReactNode }) {
  const locale = await dashLocale();
  return (
    <html lang={locale} dir={dashDir(locale)}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
        >
          {dashDictionary(locale).nav.overview}
        </a>
        <DashProviders locale={locale}>{children}</DashProviders>
      </body>
    </html>
  );
}
