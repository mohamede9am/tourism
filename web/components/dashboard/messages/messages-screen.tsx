'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import { MESSAGE_KINDS, type MessageKind, type MessagingView } from '@/lib/dashboard/messages/types';
import { useCan } from '../me';
import { useDash } from '../providers';
import { toastError } from '../ui/error-toast';
import { PageHeader, Skeleton } from '../ui/misc';
import { QueryState } from '../ui/query-state';
import { ConnectionCard } from './connection-card';
import { KindCard } from './kind-card';
import { MessageLog } from './message-log';

const KEY = ['messages', 'view'] as const;

const useMessaging = () => {
  const { t } = useDash();
  const client = useQueryClient();
  const view = useQuery({ queryKey: KEY, queryFn: () => api<MessagingView>('/messaging') });
  const turn = useMutation({
    mutationFn: ({ kind, on }: { kind: MessageKind; on: boolean }) =>
      api(`/messaging/switches/${kind}`, { method: 'PUT', body: { on } }),
    onSuccess: async (_answer, { on }) => {
      await client.invalidateQueries({ queryKey: KEY });
      toast.success(on ? t.messages.turnedOn : t.messages.turnedOff);
    },
    onError: (error) => toastError(error, {}, t.common.failed),
  });
  return { view, turn };
};

/** The WhatsApp messages that go by themselves: the connection, each message with its words, and what was sent. */
export function MessagesScreen() {
  const { t } = useDash();
  const { view, turn } = useMessaging();
  const mayTurn = useCan()({ write: 'messaging' });
  const data = view.data;
  return (
    <>
      <PageHeader title={t.messages.title} />
      <p className="mb-5 max-w-prose text-sm text-muted">{t.messages.intro}</p>
      <QueryState query={view} isEmpty={false} loading={<Skeleton className="h-64" />} empty={null} />
      {data && (
        <>
          <ConnectionCard view={data} />
          <h2 className="mb-3 mt-8 text-xl font-semibold">{t.messages.automatic}</h2>
          {!mayTurn && <p className="mb-3 text-sm text-muted">{t.messages.ownerOnly}</p>}
          <ul className="grid gap-4">
            {MESSAGE_KINDS.map((kind) => (
              <KindCard
                key={kind}
                kind={kind}
                on={data.on[kind]}
                busy={turn.isPending}
                templates={data.templates.filter((item) => item.kind === kind)}
                onTurn={(on) => turn.mutate({ kind, on })}
              />
            ))}
          </ul>
        </>
      )}
      <MessageLog />
    </>
  );
}
