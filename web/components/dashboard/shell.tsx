'use client';

import * as Menu from '@radix-ui/react-dropdown-menu';
import { Languages, LogOut, Menu as MenuIcon, UserRound } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { PublishButton } from './publishing/publish-button';
import { Dialog } from './ui/dialog';
import { useDash } from './providers';
import { Brand, NavList, Sidebar } from './sidebar';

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

const ITEM =
  'flex h-10 cursor-pointer select-none items-center gap-3 rounded-lg px-3 text-sm outline-none transition-colors data-[highlighted]:bg-ink/5';

function UserMenu() {
  const { t, locale, dir } = useDash();
  const router = useRouter();
  const session = (method: 'DELETE' | 'PATCH', body?: object) =>
    fetch('/dashboard/api/session', {
      method,
      ...(body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}),
    });
  const switchLanguage = async () => {
    await session('PATCH', { locale: locale === 'ar' ? 'en' : 'ar' });
    router.refresh();
  };
  const signOut = async () => {
    await session('DELETE');
    router.replace('/dashboard/login');
  };
  return (
    <Menu.Root dir={dir}>
      <Menu.Trigger
        aria-label={t.common.menu}
        className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/15"
      >
        <UserRound size={18} aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content
          align="end"
          sideOffset={8}
          className="z-50 min-w-48 origin-top rounded-xl border border-line bg-surface p-1.5 shadow-xl shadow-ink/10 data-[state=closed]:animate-menu-out data-[state=open]:animate-menu-in"
        >
          <Menu.Item className={ITEM} onSelect={() => void switchLanguage()}>
            <Languages size={16} aria-hidden="true" />
            {t.common.language}
          </Menu.Item>
          <Menu.Separator className="my-1 h-px bg-line" />
          <Menu.Item className={`${ITEM} text-danger`} onSelect={() => void signOut()}>
            <LogOut size={16} aria-hidden="true" />
            {t.common.signOut}
          </Menu.Item>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** The frame of every dashboard screen: sidebar on desktop, a drawer on phones, and a top bar. */
export function Shell({ children }: { children: ReactNode }) {
  const { t } = useDash();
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
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-canvas/85 px-4 backdrop-blur sm:px-6">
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
            <PublishButton />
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
            {children}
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
