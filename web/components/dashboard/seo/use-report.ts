'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/dashboard/api';
import type { ReportState } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { toastError } from '../ui/error-toast';

/** A saved report and the work that makes a new one. While it runs, the screen asks every two seconds. */
export const useReport = <T>(kind: 'search' | 'index' | 'audit') => {
  const { t } = useDash();
  const client = useQueryClient();
  const key = ['seo', kind];
  const state = useQuery({
    queryKey: key,
    queryFn: () => api<ReportState<T>>(`/seo/${kind}`),
    refetchInterval: ({ state: current }) => (current.data?.task.running ? 2000 : false),
  });
  const run = useMutation({
    mutationFn: () => api(`/seo/${kind}`, { method: 'POST' }),
    onSuccess: () => client.invalidateQueries({ queryKey: key }),
    onError: (error) => toastError(error, t.seo.errors, t.common.failed),
  });
  return { state, run, running: run.isPending || (state.data?.task.running ?? false) };
};
