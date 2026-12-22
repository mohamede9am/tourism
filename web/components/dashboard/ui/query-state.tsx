'use client';

import type { ReactNode } from 'react';
import { LoadError } from './misc';

interface QueryStateProps {
  readonly query: { isPending: boolean; isError: boolean; isSuccess: boolean; refetch: () => unknown };
  readonly isEmpty: boolean;
  readonly loading: ReactNode;
  readonly empty: ReactNode;
}

/** The three states every list has before it has rows: loading, failed, and nothing yet. */
export function QueryState({ query, isEmpty, loading, empty }: QueryStateProps) {
  if (query.isPending) return <>{loading}</>;
  if (query.isError) return <LoadError onRetry={() => void query.refetch()} />;
  return query.isSuccess && isEmpty ? <>{empty}</> : null;
}
