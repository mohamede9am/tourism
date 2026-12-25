import Link from 'next/link';
import type { CSSProperties, RefObject } from 'react';
import type { NavGroup, NavLink } from '@/lib/navigation';
import { CloseIcon, SearchIcon } from './icons';
import { Languages, type HeaderLanguage } from './languages';
import { Logo } from './logo';

interface MenuSheetProps {
  readonly sheet: RefObject<HTMLDialogElement | null>;
  readonly brand: string;
  readonly home: NavLink;
  readonly groups: readonly NavGroup[];
  readonly build: NavLink;
  readonly search: NavLink;
  readonly languages: readonly HeaderLanguage[];
  readonly copy: { readonly menu: string; readonly close: string };
  isHere(href: string): boolean;
}

/**
 * The menu on a phone: every page of the site on one sheet, in groups, with nothing folded away. It is the browser's
 * own dialog, so the keyboard and screen readers get it for free; the button to act stays at the thumb.
 */
export function MenuSheet(props: MenuSheetProps) {
  const { sheet, brand, home, groups, build, search, languages, copy, isHere } = props;
  const close = (): void => sheet.current?.close();
  return (
    <dialog ref={sheet} tabIndex={-1} className="menu" aria-label={copy.menu}>
      <div className="menu-top">
        <Link prefetch={false} href={home.href} onClick={close} aria-label={home.label}>
          <Logo name={brand} />
        </Link>
        <Link
          prefetch={false}
          href={search.href}
          onClick={close}
          aria-label={search.label}
          className="header-icon ms-auto"
        >
          <SearchIcon />
        </Link>
        <button type="button" aria-label={copy.close} onClick={close} className="header-icon">
          <CloseIcon />
        </button>
      </div>
      <div className="menu-groups">
        {groups.map((group, index) => (
          <section key={group.id} style={{ '--i': index } as CSSProperties}>
            <h2>{group.title}</h2>
            <ul>
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    prefetch={false}
                    href={link.href}
                    onClick={close}
                    aria-current={isHere(link.href) ? 'true' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="menu-foot">
        <Link prefetch={false} href={build.href} onClick={close} className="header-build">
          {build.label}
        </Link>
        <Languages languages={languages} long />
      </div>
    </dialog>
  );
}
