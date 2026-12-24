'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ApiError, api } from '@/lib/dashboard/api';
import { useDash } from './providers';

interface SaveInput<Body> {
  /** Present when editing; absent when creating. */
  readonly id?: string | undefined;
  readonly body: Body;
}

/**
 * Create, update and delete for one admin resource, with the same behaviour everywhere: refresh every list that
 * shows it, then confirm with a toast, or say plainly that it failed.
 */
/** Messages for API error codes a screen wants to explain itself, e.g. a taken slug. */
type ErrorMessages = Readonly<Record<string, string>>;

export const useResourceMutations = <Body>(path: string, queryKey: string, messages: ErrorMessages = {}) => {
  const client = useQueryClient();
  const { t } = useDash();
  const done = (message: string) => async () => {
    await client.invalidateQueries({ queryKey: [queryKey] });
    toast.success(message);
  };
  const failed = (error: unknown) =>
    toast.error(
      (error instanceof ApiError && { forbidden: t.account.forbidden, ...messages }[error.code]) || t.common.failed,
    );

  const save = useMutation({
    mutationFn: ({ id, body }: SaveInput<Body>) =>
      id ? api(`${path}/${id}`, { method: 'PATCH', body }) : api(path, { method: 'POST', body }),
    onSuccess: done(t.common.saved),
    onError: failed,
  });
  const remove = useMutation({
    mutationFn: (id: string) => api(`${path}/${id}`, { method: 'DELETE' }),
    onSuccess: done(t.common.deleted),
    onError: failed,
  });
  return { save, remove };
};
