import { randomUUID } from 'node:crypto';
import {
  EmailTaken,
  type AccountsRepository,
  type NewUser,
  type Session,
  type User,
  type UserChange,
} from './accounts.types';

export class MemoryAccountsRepository implements AccountsRepository {
  private readonly users = new Map<string, User>();
  private readonly sessions = new Map<string, Session>();

  async create(user: NewUser): Promise<User> {
    if (await this.findByEmail(user.email)) throw new EmailTaken();
    const saved: User = { ...user, id: randomUUID(), createdAt: new Date().toISOString() };
    this.users.set(saved.id, saved);
    return saved;
  }

  async update(id: string, change: UserChange): Promise<User | null> {
    const user = this.users.get(id);
    if (!user) return null;
    const next = { ...user, ...change };
    this.users.set(id, next);
    return next;
  }

  async takeInvite(inviteFingerprint: string, now: Date): Promise<User | null> {
    const user = [...this.users.values()].find(({ invite }) => invite?.fingerprint === inviteFingerprint);
    if (!user?.invite || user.status === 'disabled' || user.invite.expiresAt <= now.toISOString()) return null;
    return this.update(user.id, { invite: undefined });
  }

  async list(): Promise<User[]> {
    return [...this.users.values()].sort((one, other) => one.createdAt.localeCompare(other.createdAt));
  }

  async findById(id: string): Promise<User | null> {
    return this.users.get(id) ?? null;
  }

  async findByEmail(address: string): Promise<User | null> {
    return [...this.users.values()].find(({ email }) => email === address) ?? null;
  }

  async seen(id: string, at: Date): Promise<void> {
    const user = this.users.get(id);
    if (user) this.users.set(id, { ...user, lastSeenAt: at.toISOString() });
  }

  async openSession(session: Session): Promise<void> {
    this.sessions.set(session.fingerprint, session);
  }

  async findSession(sessionFingerprint: string): Promise<Session | null> {
    return this.sessions.get(sessionFingerprint) ?? null;
  }

  async closeSession(sessionFingerprint: string): Promise<void> {
    this.sessions.delete(sessionFingerprint);
  }

  async closeSessionsOf(userId: string, except?: string): Promise<void> {
    for (const session of this.sessions.values())
      if (session.userId === userId && session.fingerprint !== except) this.sessions.delete(session.fingerprint);
  }
}
