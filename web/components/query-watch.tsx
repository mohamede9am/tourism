'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';

function Watch({ onQuery }: { onQuery(query: string): void }) {
  const query = useSearchParams().toString();
  useEffect(() => onQuery(query), [query, onQuery]);
  return null;
}

/**
 * Tells a block what the address asks for, at the start and whenever it changes. The reading is kept in here, behind
 * its own boundary, so the block itself is still written into the page by the server.
 */
export function QueryWatch({ onQuery }: { onQuery(query: string): void }) {
  return (
    <Suspense fallback={null}>
      <Watch onQuery={onQuery} />
    </Suspense>
  );
}
