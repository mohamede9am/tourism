'use client';

import Link from 'next/link';
import { useState } from 'react';
import { search, type SearchEntry, type SearchKind } from '@/lib/search';

export interface SearchCopy {
  readonly label: string;
  readonly placeholder: string;
  readonly empty: string;
  readonly start: string;
  /** The result count, with `{n}` where the number goes. */
  readonly count: string;
  readonly kinds: Readonly<Record<SearchKind, string>>;
}

/**
 * Search runs in the browser over a small index the server sends with the page: no request per keystroke and no
 * search service. A client component because the query is state.
 */
export function SearchBox({ entries, copy }: { entries: readonly SearchEntry[]; copy: SearchCopy }) {
  const [query, setQuery] = useState('');
  const hits = search(entries, query);
  const asked = query.trim().length > 0;
  return (
    <div className="max-w-prose">
      <label htmlFor="site-search" className="block text-sm font-medium">
        {copy.label}
      </label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={copy.placeholder}
        autoComplete="off"
        className="mt-2 w-full rounded-md border border-line bg-paper px-4 py-3 text-lg"
      />
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {asked ? (hits.length === 0 ? copy.empty : copy.count.replace('{n}', String(hits.length))) : copy.start}
      </p>
      <ul className="mt-2 divide-y divide-line">
        {hits.map((hit) => (
          <li key={hit.path} className="py-4">
            <p className="text-xs font-medium text-accent">{copy.kinds[hit.kind]}</p>
            <Link href={hit.path} className="text-lg font-medium underline-offset-4 hover:underline">
              {hit.title}
            </Link>
            <p className="mt-1 line-clamp-2 text-sm text-muted">{hit.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
