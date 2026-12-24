'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import type { Role, TeamMember } from '@/lib/dashboard/team/types';
import { useDash } from '../providers';
import { toastError } from '../ui/error-toast';

export interface Invited {
  readonly user: TeamMember;
  readonly secret: string;
}
export interface Invitation {
  readonly email: string;
  readonly name: string;
  readonly role: Role;
}
type Change = Partial<Pick<TeamMember, 'name' | 'role' | 'status'>>;

/** The team and everything an owner may do to it. */
export const useTeam = () => {
  const { t } = useDash();
  const client = useQueryClient();
  const refresh = () => client.invalidateQueries({ queryKey: ['team'] });
  const onError = (error: unknown) =>
    toastError(error, { ...t.team.errors, forbidden: t.account.forbidden }, t.common.failed);
  const list = useQuery({ queryKey: ['team'], queryFn: () => api<{ items: TeamMember[] }>('/users') });
  const invite = useMutation({
    mutationFn: (body: Invitation) => api<Invited>('/users', { method: 'POST', body }),
    onSuccess: refresh,
    onError,
  });
  const link = useMutation({
    mutationFn: (id: string) => api<Invited>(`/users/${id}/link`, { method: 'POST' }),
    onSuccess: refresh,
    onError,
  });
  const change = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Change }) => api(`/users/${id}`, { method: 'PATCH', body }),
    onSuccess: async () => {
      await refresh();
      toast.success(t.common.saved);
    },
    onError,
  });
  return { list, invite, link, change };
};
