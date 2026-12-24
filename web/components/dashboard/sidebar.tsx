'use client';

import * as Tooltip from '@radix-ui/react-tooltip';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMe } from './me';
import { isActive, navFor, type NavItem } from './nav';
import { BRAND } from '@/lib/site';
import { useDash } from './providers';
import { cn } from './ui/button';

const WIDTH = { open: 256, closed: 76 } as const;

function NavLink({
  item,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  collapsed: boolean;
  onNavigate?: (() => void) | undefined;
}) {
  const { t, dir } = useDash();
  const active = isActive(usePathname(), item.href);
  const Icon = item.icon;
  const link = (
    <Link
      href={item.href}
      {...(onNavigate ? { onClick: onNavigate } : {})}
      {...(active ? { 'aria-current': 'page' as const } : {})}
      className={cn(
        'relative flex h-10 items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors duration-150',
        active ? 'text-primary' : 'text-muted hover:bg-ink/5 hover:text-ink',
      )}
    >
      {active && (
        // One highlight shared by all links: it glides from the old section to the new one.
        <motion.span layoutId="nav-active" className="absolute inset-0 rounded-xl bg-primary/10" />
      )}
      <Icon size={20} className="relative shrink-0" aria-hidden="true" />
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.span
            className="relative whitespace-nowrap"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
          >
            {t.nav[item.key]}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );
  if (!collapsed) return link;
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{link}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          side={dir === 'rtl' ? 'left' : 'right'}
          sideOffset={10}
          className="z-50 animate-menu-in rounded-lg bg-ink px-2.5 py-1.5 text-xs text-surface shadow-lg"
        >
          {t.nav[item.key]}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

export function NavList({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const { t } = useDash();
  return (
    <nav aria-label={t.common.menu} className="space-y-4 px-3 pb-4">
      {navFor(useMe()).map(({ key, items }) => (
        <div key={key} role="group" aria-label={t.navGroups[key]} className="space-y-0.5">
          {collapsed ? (
            <hr className="mx-3 mb-2 border-line" />
          ) : (
            <p className="px-3.5 pb-1 text-xs text-muted" aria-hidden="true">
              {t.navGroups[key]}
            </p>
          )}
          {items.map((item) => (
            <NavLink key={item.href} item={item} collapsed={collapsed} onNavigate={onNavigate} />
          ))}
        </div>
      ))}
    </nav>
  );
}

export function Brand({ collapsed }: { collapsed: boolean }) {
  const { locale } = useDash();
  return (
    <div className="flex h-16 items-center gap-3 px-5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-surface" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12 3 2.5 20h19z" />
        </svg>
      </span>
      {!collapsed && <span className="text-lg font-semibold">{locale === 'ar' ? BRAND.nameAr : BRAND.name}</span>}
    </div>
  );
}

/** The desktop sidebar: full width or an icon rail, with the width animated by a spring. */
export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { t, dir } = useDash();
  // The "close" icon points toward the edge the sidebar sits on.
  const pointsToEdge = (dir === 'rtl') !== collapsed;
  const ToggleIcon = pointsToEdge ? PanelLeftOpen : PanelLeftClose;
  return (
    <Tooltip.Provider delayDuration={150}>
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? WIDTH.closed : WIDTH.open }}
        className="sticky top-0 hidden h-dvh shrink-0 flex-col overflow-hidden border-e border-line bg-surface lg:flex"
      >
        <Brand collapsed={collapsed} />
        <div className="mt-2 flex-1 overflow-y-auto">
          <NavList collapsed={collapsed} />
        </div>
        <div className="border-t border-line p-3">
          <button
            type="button"
            onClick={onToggle}
            aria-label={collapsed ? t.common.expand : t.common.collapse}
            aria-expanded={!collapsed}
            className="flex h-11 w-full items-center gap-3 rounded-xl px-3.5 text-sm text-muted transition-colors hover:bg-ink/5 hover:text-ink"
          >
            <ToggleIcon size={20} className="shrink-0" aria-hidden="true" />
            {!collapsed && <span className="whitespace-nowrap">{t.common.collapse}</span>}
          </button>
        </div>
      </motion.aside>
    </Tooltip.Provider>
  );
}
