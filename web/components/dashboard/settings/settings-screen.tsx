'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import { mergeSettings, type SiteSettings } from '@/lib/settings';
import { useDash } from '../providers';
import { LoadError, PageHeader, Skeleton } from '../ui/misc';
import { SettingsForm } from './settings-form';

const KEY = ['settings'];

/** The owner's settings: the brand's names and colours and how visitors reach the team. */
export function SettingsScreen() {
  const { t } = useDash();
  const client = useQueryClient();
  const query = useQuery({ queryKey: KEY, queryFn: () => api<SiteSettings>('/settings') });
  const save = useMutation({
    mutationFn: (body: SiteSettings) => api<SiteSettings>('/settings', { method: 'PUT', body }),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: KEY });
      toast.success(t.common.saved);
    },
    onError: () => toast.error(t.common.failed),
  });

  return (
    <>
      <PageHeader title={t.settings.title} />
      {query.isPending && <Skeleton className="h-96" />}
      {query.isError && <LoadError onRetry={() => void query.refetch()} />}
      {query.data && (
        <SettingsForm
          key={JSON.stringify(query.data)}
          initial={mergeSettings(query.data)}
          saving={save.isPending}
          onSave={(settings) => save.mutate(mergeSettings(settings))}
        />
      )}
    </>
  );
}
