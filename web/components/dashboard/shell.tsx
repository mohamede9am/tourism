'use client';

import { Lock, Menu as MenuIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { PublishButton } from './publishing/publish-button';
import { Dialog } from './ui/dialog';
import { useCan } from './me';
import { screenOf } from './nav';
import { useDash } from './providers';
import { Brand, NavList, Sidebar } from './sidebar';
import { EmptyState } from './ui/misc';
import { UserMenu } from './user-menu';

const COLLAPSED_KEY = 'dash_sidebar_collapsed';

const readCollapsed = (): boolean => {
  try {
    return window.localStorage.getItem(COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
};

const saveCollapsed = (value: boolean): void => {
  try {
    window.localStorage.setItem(COLLAPSED_KEY, value ? '1' : '0');
  } catch {
    // Private browsing may refuse storage; the sidebar then simply opens wide next time.
  }
};

/** A screen outside the person's role says so, for someone who opened its address or whose role has changed. */
function Allowed({ pathname, children }: { pathname: string; children: ReactNode }) {
  const { t } = useDash();
  const can = useCan();
  if (can(screenOf(pathname)?.needs ?? {})) return <>{children}</>;
  return <EmptyState icon={Lock} title={t.account.forbiddenTitle} hint={t.account.forbiddenHint} />;
}

/** The frame of every dashboard screen: sidebar on desktop, a drawer on phones, and a top bar. */
export function Shell({ children }: { children: ReactNode }) {
  const { t } = useDash();
  const can = useCan();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    setCollapsed(readCollapsed());
  }, []);
  const toggle = () =>
    setCollapsed((current) => {
      saveCollapsed(!current);
      return !current;
    });

  return (
    <div className="flex min-h-dvh">
      <Sidebar collapsed={collapsed} onToggle={toggle} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-canvas/85 px-4 backdrop-blur print:hidden sm:px-6">
          <button
            type="button"
            onClick={() => setDrawer(true)}
            aria-label={t.common.menu}
            className="grid h-10 w-10 place-items-center rounded-lg text-ink transition-colors hover:bg-ink/5 lg:hidden"
          >
            <MenuIcon size={20} aria-hidden="true" />
          </button>
          <span className="text-sm text-muted max-lg:hidden">{t.dashboard}</span>
          <div className="flex items-center gap-3">
            {can({ write: 'publishing' }) && <PublishButton />}
            <UserMenu />
          </div>
        </header>
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={pathname}
            className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <Allowed pathname={pathname}>{children}</Allowed>
          </motion.main>
        </AnimatePresence>
      </div>

      <Dialog open={drawer} onClose={() => setDrawer(false)} title={t.common.menu} variant="sheet">
        <div className="-mx-5 -mt-2">
          <Brand collapsed={false} />
          <NavList collapsed={false} onNavigate={() => setDrawer(false)} />
        </div>
      </Dialog>
    </div>
  );
}
