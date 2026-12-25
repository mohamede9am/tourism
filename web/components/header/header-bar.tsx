'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { NavGroup, NavLink } from '@/lib/navigation';
import { MenuIcon, SearchIcon } from './icons';
import { Languages, type HeaderLanguage } from './languages';
import { Logo } from './logo';
import { MegaNav } from './mega-nav';
import { MenuSheet } from './menu-sheet';

interface HeaderBarProps {
  readonly over: boolean;
  readonly brand: string;
  readonly home: NavLink;
  readonly groups: readonly NavGroup[];
  readonly build: NavLink;
  readonly search: NavLink;
  readonly languages: readonly HeaderLanguage[];
  readonly copy: { readonly menu: string; readonly open: string; readonly close: string };
}

const SOLID_AFTER = 24;
/** Within this part of the first window the page's opening is being read, and floating buttons stay out of it. */
const OPENING_PART = 0.45;

/** The header lies over the page's opening and turns solid once the page moves. It never leaves the window. */
const useSolid = (over: boolean): boolean => {
  const [solid, setSolid] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const page = document.documentElement;
    const read = (): void => {
      setSolid(window.scrollY > SOLID_AFTER);
      page.toggleAttribute('data-at-opening', over && window.scrollY < window.innerHeight * OPENING_PART);
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => {
      window.removeEventListener('scroll', read);
      page.removeAttribute('data-at-opening');
    };
  }, [over, pathname]);
  return solid || !over;
};

const useIsHere = () => {
  const pathname = decodeURI(usePathname()).replace(/\/$/, '');
  return (href: string): boolean => pathname === href || pathname.startsWith(`${href}/`);
};

/** The site's header: the name, the sections, search, the other language and one button. */
export function HeaderBar(props: HeaderBarProps) {
  const { over, brand, home, groups, build, search, languages, copy } = props;
  const pathname = usePathname();
  const solid = useSolid(over);
  const isHere = useIsHere();
  const sheet = useRef<HTMLDialogElement>(null);
  useEffect(() => sheet.current?.close(), [pathname]);
  // The sheet itself takes the focus: left alone, the browser gives it to the logo and draws a ring around it.
  const openSheet = (): void => {
    sheet.current?.showModal();
    sheet.current?.focus();
  };
  return (
    <header className="header" data-solid={solid ? '' : undefined}>
      <div className="header-row">
        <Link prefetch={false} href={home.href} aria-label={`${brand}, ${home.label}`}>
          <Logo name={brand} />
        </Link>
        <MegaNav groups={groups} pathname={pathname} label={copy.menu} isHere={isHere} />
        <div className="header-tools">
          <Link prefetch={false} href={search.href} aria-label={search.label} className="header-icon">
            <SearchIcon />
          </Link>
          <Languages languages={languages} />
          <Link prefetch={false} href={build.href} className="header-build">
            {build.label}
          </Link>
          <button type="button" aria-label={copy.open} onClick={openSheet} className="header-icon header-burger">
            <MenuIcon />
          </button>
        </div>
      </div>
      <MenuSheet sheet={sheet} isHere={isHere} {...{ brand, home, groups, build, search, languages, copy }} />
    </header>
  );
}
