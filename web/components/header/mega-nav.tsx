'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { NavGroup } from '@/lib/navigation';
import { DownIcon } from './icons';

interface MegaNavProps {
  readonly groups: readonly NavGroup[];
  readonly pathname: string;
  readonly label: string;
  isHere(href: string): boolean;
}

/** How long a panel waits before it closes under a mouse that slipped off it. */
const LEAVE_MS = 180;

/**
 * The sections on a wide window: each group opens a panel with all its pages and a photo. It opens on a click or
 * under the mouse, and closes on Escape, on a click elsewhere, or when the page changes.
 */
export function MegaNav({ groups, pathname, label, isHere }: MegaNavProps) {
  const [open, setOpen] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  const leaving = useRef(0);
  useEffect(() => setOpen(null), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = ({ key }: KeyboardEvent): void => void (key === 'Escape' && setOpen(null));
    const onPress = ({ target }: Event): void => {
      if (!nav.current?.contains(target as Node)) setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPress);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPress);
    };
  }, [open]);
  const enter = (id: string): void => {
    window.clearTimeout(leaving.current);
    setOpen(id);
  };
  const leave = (): void => {
    leaving.current = window.setTimeout(() => setOpen(null), LEAVE_MS);
  };
  return (
    <nav ref={nav} aria-label={label} className="mega">
      <ul>
        {groups.map((group) => {
          const here = group.links.some((link) => isHere(link.href));
          const on = open === group.id;
          return (
            <li
              key={group.id}
              onPointerEnter={(event) => event.pointerType === 'mouse' && enter(group.id)}
              onPointerLeave={(event) => event.pointerType === 'mouse' && leave()}
            >
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`mega-${group.id}`}
                data-here={here ? '' : undefined}
                onClick={() => setOpen(on ? null : group.id)}
                className="mega-button"
              >
                {group.title}
                <DownIcon />
              </button>
              <div id={`mega-${group.id}`} hidden={!on} className="mega-panel">
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link prefetch={false} href={link.href} aria-current={isHere(link.href) ? 'true' : undefined}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                {group.photo && (
                  <img
                    src={group.photo.src}
                    width={group.photo.width}
                    height={group.photo.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
