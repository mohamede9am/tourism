'use client';

import { useState } from 'react';
import type { EditorOptions } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Dialog } from '../ui/dialog';
import { Input } from '../ui/field';
import { Badge } from '../ui/misc';

type Links = NonNullable<EditorOptions['links']['en']>;

interface LinkPickerProps {
  readonly open: boolean;
  readonly links: Links;
  readonly onPick: (code: string) => void;
  readonly onClose: () => void;
}

const MAX_SHOWN = 40;

/** Every page of the site in this language, to link to. The address is worked out when the page is built. */
export function LinkPicker({ open, links, onPick, onClose }: LinkPickerProps) {
  const { t } = useDash();
  const [search, setSearch] = useState('');
  const shown = links.filter((link) => link.title.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <Dialog open={open} onClose={onClose} title={t.editor.addLink} description={t.editor.linkHint}>
      <Input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        aria-label={t.common.search}
        placeholder={t.common.search}
      />
      <ul className="mt-3 max-h-[50dvh] divide-y divide-line overflow-y-auto">
        {shown.slice(0, MAX_SHOWN).map((link) => (
          <li key={link.code}>
            <button
              type="button"
              onClick={() => onPick(link.code)}
              className="flex w-full items-center gap-3 px-2 py-2.5 text-start text-sm transition-colors hover:bg-ink/5"
            >
              <Badge tone="muted">
                {t.editor.linkKinds[link.code.split(':')[0] as keyof typeof t.editor.linkKinds]}
              </Badge>
              <span className="min-w-0 flex-1 truncate">{link.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
