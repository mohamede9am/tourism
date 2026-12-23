'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import type { WriterState } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { toastError } from '../ui/error-toast';

const working = (state: WriterState | undefined): boolean =>
  state?.jobs.some((job) => job.status === 'queued' || job.status === 'running') ?? false;

/** The writer's jobs and budget. It asks again every few seconds only while something is being written. */
export const useWriterState = () =>
  useQuery({
    queryKey: ['writer'],
    queryFn: () => api<WriterState>('/writer'),
    refetchInterval: ({ state }) => (working(state.data) ? 4000 : false),
  });

export const useStartJob = (started: string, onStarted?: () => void) => {
  const { t } = useDash();
  const client = useQueryClient();
  return useMutation({
    mutationFn: (body: object) => api('/writer/jobs', { method: 'POST', body }),
    onSuccess: async () => {
      toast.success(started);
      onStarted?.();
      await client.invalidateQueries({ queryKey: ['writer'] });
    },
    onError: (error) => toastError(error, t.writer.errors, t.common.failed),
  });
};
