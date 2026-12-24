'use client';

import * as Menu from '@radix-ui/react-dropdown-menu';
import { KeyRound, Languages, LogOut, UserRound } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useMe } from './me';
import { useDash } from './providers';
import { PasswordDialog } from './team/password-dialog';

const ITEM =
  'flex h-10 cursor-pointer select-none items-center gap-3 rounded-lg px-3 text-sm outline-none transition-colors data-[highlighted]:bg-ink/5';

const session = (method: 'DELETE' | 'PATCH', body?: object) =>
  fetch('/dashboard/api/session', {
    method,
    ...(body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}),
  });

/** Who is signed in, their password, the language and the way out. */
export function UserMenu() {
  const { t, locale, dir } = useDash();
  const me = useMe();
  const router = useRouter();
  const [password, setPassword] = useState(false);
  const switchLanguage = async () => {
    await session('PATCH', { locale: locale === 'ar' ? 'en' : 'ar' });
    router.refresh();
  };
  const signOut = async () => {
    await session('DELETE');
    router.replace('/dashboard/login');
  };
  return (
    <>
      <Menu.Root dir={dir}>
        <Menu.Trigger
          aria-label={`${me.name}, ${t.team.roles[me.role]}`}
          className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/15"
        >
          <UserRound size={18} aria-hidden="true" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Content
            align="end"
            sideOffset={8}
            className="z-50 min-w-56 origin-top rounded-xl border border-line bg-surface p-1.5 shadow-xl shadow-ink/10 data-[state=closed]:animate-menu-out data-[state=open]:animate-menu-in"
          >
            <Menu.Label className="px-3 py-2">
              <span className="block text-sm font-medium">{me.name}</span>
              <span className="block text-xs text-muted">{t.team.roles[me.role]}</span>
            </Menu.Label>
            <Menu.Separator className="my-1 h-px bg-line" />
            <Menu.Item className={ITEM} onSelect={() => setPassword(true)}>
              <KeyRound size={16} aria-hidden="true" />
              {t.account.change}
            </Menu.Item>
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
      <PasswordDialog open={password} onClose={() => setPassword(false)} />
    </>
  );
}
