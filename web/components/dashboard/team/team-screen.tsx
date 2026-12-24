'use client';

import { KeyRound, Pencil, UserCheck, UserPlus, UserX } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { Role, TeamMember } from '@/lib/dashboard/team/types';
import { useMe } from '../me';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Field, Input } from '../ui/field';
import { IconButton } from '../ui/icon-button';
import { Badge, LoadError, PageHeader, Skeleton } from '../ui/misc';
import { LinkCard } from './link-card';
import { RoleChoice } from './role-choice';
import { useTeam, type Invitation, type Invited } from './use-team';

const TONES = { active: 'primary', invited: 'gold', disabled: 'muted' } as const;

function InviteForm({ busy, onSend }: { busy: boolean; onSend: (invitation: Invitation) => void }) {
  const { t } = useDash();
  const [role, setRole] = useState<Role>('editor');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSend({ name: String(form.get('name')), email: String(form.get('email')), role });
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label={t.login.name}>
        <Input name="name" required minLength={2} maxLength={80} />
      </Field>
      <Field label={t.login.email}>
        <Input name="email" type="email" dir="ltr" required maxLength={200} />
      </Field>
      <RoleChoice value={role} onChange={setRole} />
      <Button type="submit" className="w-full" disabled={busy}>
        {t.team.sendInvite}
      </Button>
    </form>
  );
}

function RoleForm({ member, busy, onSave }: { member: TeamMember; busy: boolean; onSave: (role: Role) => void }) {
  const { t } = useDash();
  const [role, setRole] = useState<Role>(member.role);
  return (
    <div className="space-y-4">
      <RoleChoice value={role} onChange={setRole} />
      <Button className="w-full" disabled={busy || role === member.role} onClick={() => onSave(role)}>
        {t.common.save}
      </Button>
    </div>
  );
}

/** When a person was last here, or until when their link works. */
function Seen({ member }: { member: TeamMember }) {
  const { t, locale } = useDash();
  const format = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const { inviteExpiresAt: until, lastSeenAt } = member;
  if (member.status === 'invited' && until) {
    const ended = until <= new Date().toISOString();
    return <>{ended ? t.team.linkEnded : `${t.team.linkUntil} ${format.format(new Date(until))}`}</>;
  }
  return lastSeenAt ? <>{`${t.team.lastSeen}: ${format.format(new Date(lastSeenAt))}`}</> : null;
}

interface RowProps {
  readonly member: TeamMember;
  readonly mine: boolean;
  readonly onRole: () => void;
  readonly onLink: () => void;
  readonly onStatus: (status: 'active' | 'disabled') => void;
}

function Row({ member, mine, onRole, onLink, onStatus }: RowProps) {
  const { t } = useDash();
  const closed = member.status === 'disabled';
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5">
      <div className="min-w-0 flex-1 basis-full sm:basis-60">
        <p className="flex flex-wrap items-center gap-2 font-medium">
          {member.name}
          {mine && <Badge tone="muted">{t.team.you}</Badge>}
        </p>
        <p className="truncate text-xs text-muted">
          <bdi dir="ltr">{member.email}</bdi>
        </p>
        <p className="mt-0.5 text-xs text-muted">
          <Seen member={member} />
        </p>
      </div>
      <div className="flex gap-2">
        <Badge tone="neutral">{t.team.roles[member.role]}</Badge>
        <Badge tone={TONES[member.status]}>{t.team.statuses[member.status]}</Badge>
      </div>
      {!mine && (
        <div className="flex">
          <IconButton icon={Pencil} label={`${t.team.role}: ${member.name}`} onClick={onRole} />
          {!closed && <IconButton icon={KeyRound} label={`${t.team.newLink}: ${member.name}`} onClick={onLink} />}
          <IconButton
            icon={closed ? UserCheck : UserX}
            label={`${closed ? t.team.enable : t.team.disable}: ${member.name}`}
            danger={!closed}
            onClick={() => onStatus(closed ? 'active' : 'disabled')}
          />
        </div>
      )}
    </li>
  );
}

interface RoleDialogProps {
  readonly member: TeamMember | null;
  readonly busy: boolean;
  readonly onClose: () => void;
  readonly onSave: (id: string, role: Role) => void;
}

function RoleDialog({ member, busy, onClose, onSave }: RoleDialogProps) {
  return (
    <Dialog open={member !== null} onClose={onClose} title={member?.name ?? ''}>
      {member && <RoleForm member={member} busy={busy} onSave={(role) => onSave(member.id, role)} />}
    </Dialog>
  );
}

type Open = { readonly kind: 'invite' } | { readonly kind: 'role'; readonly member: TeamMember } | null;

export function TeamScreen() {
  const { t } = useDash();
  const me = useMe();
  const { list, invite, link, change } = useTeam();
  const [open, setOpen] = useState<Open>(null);
  const [made, setMade] = useState<Invited | null>(null);
  const show = (result: Invited) => {
    setOpen(null);
    setMade(result);
  };
  return (
    <>
      <PageHeader
        title={t.team.title}
        action={
          <Button onClick={() => setOpen({ kind: 'invite' })}>
            <UserPlus size={18} aria-hidden="true" />
            {t.team.invite}
          </Button>
        }
      />
      {list.isPending && <Skeleton className="h-48" />}
      {list.isError && <LoadError onRetry={() => void list.refetch()} />}
      {list.data && (
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
          {list.data.items.map((item) => (
            <Row
              key={item.id}
              member={item}
              mine={item.id === me.id}
              onRole={() => setOpen({ kind: 'role', member: item })}
              onLink={() => link.mutate(item.id, { onSuccess: show })}
              onStatus={(status) => change.mutate({ id: item.id, body: { status } })}
            />
          ))}
        </ul>
      )}
      <Dialog open={open?.kind === 'invite'} onClose={() => setOpen(null)} title={t.team.invite}>
        <InviteForm busy={invite.isPending} onSend={(body) => invite.mutate(body, { onSuccess: show })} />
      </Dialog>
      <RoleDialog
        member={open?.kind === 'role' ? open.member : null}
        busy={change.isPending}
        onClose={() => setOpen(null)}
        onSave={(id, role) => change.mutate({ id, body: { role } }, { onSuccess: () => setOpen(null) })}
      />
      <Dialog open={made !== null} onClose={() => setMade(null)} title={t.team.linkTitle}>
        {made && <LinkCard name={made.user.name} secret={made.secret} />}
      </Dialog>
    </>
  );
}
