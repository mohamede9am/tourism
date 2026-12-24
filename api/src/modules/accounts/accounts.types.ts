import { z } from 'zod';
import { newPassword } from './password';
import { ROLES, type Role } from './permissions';

export const USER_STATUSES = ['invited', 'active', 'disabled'] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

const email = z.string().trim().toLowerCase().email().max(200);
const name = z.string().trim().min(2).max(80);

export const loginInput = z.object({ email, password: z.string().min(1).max(128) });
export const setupInput = z.object({ key: z.string().min(1).max(500), email, name, password: newPassword });
export const joinInput = z.object({ secret: z.string().min(20).max(100), password: newPassword });
export const passwordInput = z.object({ current: z.string().min(1).max(128), next: newPassword });
export const inviteInput = z.object({ email, name, role: z.enum(ROLES) });
export const userPatch = z.object({
  name: name.optional(),
  role: z.enum(ROLES).optional(),
  status: z.enum(['active', 'disabled']).optional(),
});
export type InviteInput = z.infer<typeof inviteInput>;
export type UserPatch = z.infer<typeof userPatch>;

export interface User {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: Role;
  readonly status: UserStatus;
  /** Empty until the person has chosen a password. */
  readonly passwordHash: string;
  readonly invite?: { readonly fingerprint: string; readonly expiresAt: string } | undefined;
  readonly lastSeenAt?: string | undefined;
  readonly createdAt: string;
}

export interface Session {
  readonly fingerprint: string;
  readonly userId: string;
  readonly expiresAt: string;
}

export type NewUser = Omit<User, 'id' | 'createdAt' | 'lastSeenAt'>;
export type UserChange = Partial<Omit<NewUser, 'email'>>;

export class EmailTaken extends Error {}

export interface AccountsRepository {
  /** @throws EmailTaken */
  create(user: NewUser): Promise<User>;
  update(id: string, change: UserChange): Promise<User | null>;
  /** Uses an invitation up in one step, so one link never sets two passwords. */
  takeInvite(inviteFingerprint: string, now: Date): Promise<User | null>;
  list(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  findByEmail(address: string): Promise<User | null>;
  seen(id: string, at: Date): Promise<void>;
  openSession(session: Session): Promise<void>;
  findSession(sessionFingerprint: string): Promise<Session | null>;
  closeSession(sessionFingerprint: string): Promise<void>;
  /** Signs a person out everywhere, or everywhere but here. */
  closeSessionsOf(userId: string, except?: string): Promise<void>;
}

/** What the dashboard may see of a person: never the password's hash or an invitation's. */
export type PublicUser = Omit<User, 'passwordHash' | 'invite'> & { readonly inviteExpiresAt?: string | undefined };

export const toPublicUser = ({ passwordHash: _hash, invite, ...user }: User): PublicUser => {
  void _hash;
  return { ...user, ...(invite ? { inviteExpiresAt: invite.expiresAt } : {}) };
};

/** Whoever is behind a request: a person, or the server's own key used by scripts. */
export interface Actor {
  readonly id: string;
  readonly name: string;
  readonly role: Role;
}
export const SERVER_KEY: Actor = { id: 'server-key', name: 'server-key', role: 'owner' };
