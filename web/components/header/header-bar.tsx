'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Logo } from './logo';

interface NavLink {
  readonly label: string;
  readonly href: string;
}
export interface HeaderLanguage {
  readonly code: string;
  readonly hrefLang: string;
  readonly name: string;
  readonly short: string;
  readonly href: string;
}
interface HeaderBarProps {
  readonly over: boolean;
  readonly brand: string;
  readonly home: string;
  readonly links: readonly NavLink[];
  readonly build: NavLink;
  readonly search: NavLink;
  readonly languages: readonly HeaderLanguage[];
  readonly copy: { readonly menu: string; readonly open: string; readonly close: string };
}

const SOLID_AFTER = 24;
const HIDE_AFTER = 420;

/** Lies over the page's opening, turns solid once the page moves, and steps out of the way on the way down. */
const useScrollState = () => {
  const [state, setState] = useState({ solid: false, hidden: false });
  useEffect(() => {
    let last = window.scrollY;
    const read = (): void => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 6 && now > SOLID_AFTER) return;
      const next = { solid: now > SOLID_AFTER, hidden: now > HIDE_AFTER && now > last };
      last = now;
      setState((old) => (old.solid === next.solid && old.hidden === next.hidden ? old : next));
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, []);
  return state;
};

function SearchLink({ search }: Pick<HeaderBarProps, 'search'>) {
  return (
    <Link href={search.href} aria-label={search.label} className="header-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4.5 4.5" />
      </svg>
    </Link>
  );
}

function Languages({ languages, long }: Pick<HeaderBarProps, 'languages'> & { long: boolean }) {
  return languages.map((item) => (
    <Link
      key={item.code}
      href={item.href}
      hrefLang={item.hrefLang}
      lang={item.code}
      aria-label={item.name}
      className="header-language"
    >
      <span className={long ? undefined : 'header-long'}>{item.name}</span>
      {!long && <span className="header-short">{item.short}</span>}
    </Link>
  ));
}

const isHere = (pathname: string, href: string): boolean => {
  const path = decodeURI(pathname).replace(/\/$/, '');
  return path === href || path.startsWith(`${href}/`);
};

/**
 * The site's header: the name, the sections, search, the other language and one button. On a phone the sections open
 * as a full page of large links, in the browser's own dialog, so the keyboard and screen readers get it for free.
 */
export function HeaderBar(props: HeaderBarProps) {
  const { over, brand, home, links, build, search, languages, copy } = props;
  const pathname = usePathname();
  const { solid, hidden } = useScrollState();
  const menu = useRef<HTMLDialogElement>(null);
  const close = (): void => menu.current?.close();
  useEffect(close, [pathname]);
  const list = links.map((link, index) => (
    <li key={link.href} style={{ '--i': index } as CSSProperties}>
      <Link href={link.href} onClick={close} aria-current={isHere(pathname, link.href) ? 'true' : undefined}>
        {link.label}
      </Link>
    </li>
  ));
  return (
    <header
      className="header"
      data-solid={solid || !over ? '' : undefined}
      data-hidden={hidden ? '' : undefined}
      data-over={over ? '' : undefined}
    >
      <div className="header-row">
        <Link href={home} aria-label={brand}>
          <Logo name={brand} />
        </Link>
        <nav aria-label={copy.menu} className="header-nav">
          <ul>{list}</ul>
        </nav>
        <div className="header-tools">
          <SearchLink search={search} />
          <Languages languages={languages} long={false} />
          <Link href={build.href} className="header-build">
            {build.label}
          </Link>
          <button
            type="button"
            aria-label={copy.open}
            onClick={() => menu.current?.showModal()}
            className="header-icon header-burger"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8.5h16M4 15.5h10" />
            </svg>
          </button>
        </div>
      </div>
      <dialog ref={menu} className="menu" aria-label={copy.menu}>
        <div className="menu-top">
          <Logo name={brand} />
          <button type="button" aria-label={copy.close} onClick={close} className="header-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ul className="menu-links">{list}</ul>
        <div className="menu-foot">
          <Link href={build.href} onClick={close} className="header-build">
            {build.label}
          </Link>
          <Languages languages={languages} long />
        </div>
      </dialog>
    </header>
  );
}
