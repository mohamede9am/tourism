import { HttpError, notFound } from '../../infra/http';
import {
  EmailTaken,
  type AccountsRepository,
  type Actor,
  type InviteInput,
  type User,
  type UserPatch,
} from './accounts.types';
import { LoginGuard } from './login-guard';
import { fingerprint, hashPassword, newSecret, passwordMatches } from './password';

const HOUR_MS = 60 * 60 * 1000;
export const SESSION_HOURS = 12;
const INVITE_HOURS = 72;
/** How often a person's "last seen" is written while they work. */
const SEEN_EVERY_MS = 5 * 60 * 1000;

const wrong = () => new HttpError(401, 'wrong_login', 'The email or password is not right');

interface Opened {
  readonly token: string;
  readonly user: User;
}
interface Invited {
  readonly user: User;
  /** Shown once to the owner, to send to the person. It is stored only as a fingerprint. */
  readonly secret: string;
}

/** Signing in, inviting people and changing what they may do. */
export class Accounts {
  private readonly guard: LoginGuard;
  /** Checked when no account has the email, so an answer takes as long either way and does not give emails away. */
  private readonly decoy = hashPassword(newSecret());

  constructor(
    private readonly store: AccountsRepository,
    private readonly now: () => Date,
  ) {
    this.guard = new LoginGuard(now);
  }

  async login(email: string, password: string): Promise<Opened> {
    this.guard.check(email);
    const user = await this.store.findByEmail(email);
    const matches = await passwordMatches(password, user?.passwordHash || (await this.decoy));
    if (!user || !matches || user.status !== 'active') {
      this.guard.failed(email);
      throw wrong();
    }
    this.guard.clear(email);
    return this.open(user);
  }

  /** The person behind a session, or null when it ended or the account was closed. */
  async whoIs(token: string): Promise<User | null> {
    const session = await this.store.findSession(fingerprint(token));
    const now = this.now();
    if (!session || session.expiresAt <= now.toISOString()) return null;
    const user = await this.store.findById(session.userId);
    if (user?.status !== 'active') return null;
    if (!user.lastSeenAt || now.getTime() - Date.parse(user.lastSeenAt) > SEEN_EVERY_MS)
      await this.store.seen(user.id, now);
    return user;
  }

  logout(token: string): Promise<void> {
    return this.store.closeSession(fingerprint(token));
  }

  /**
   * Makes the first owner, or lets an owner who is locked out back in. The caller has already shown the server's key,
   * which only whoever runs the server holds.
   */
  async setup({ email, name, password }: { email: string; name: string; password: string }): Promise<Opened> {
    const passwordHash = await hashPassword(password);
    const owner = { name, role: 'owner', status: 'active', passwordHash, invite: undefined } as const;
    const known = await this.store.findByEmail(email);
    if (known) await this.store.closeSessionsOf(known.id);
    const user = known ? await this.store.update(known.id, owner) : await this.store.create({ ...owner, email });
    if (!user) throw notFound('User');
    this.guard.clear(email);
    return this.open(user);
  }

  async invite(input: InviteInput): Promise<Invited> {
    const { secret, invite } = this.newInvite();
    try {
      return { secret, user: await this.store.create({ ...input, status: 'invited', passwordHash: '', invite }) };
    } catch (error) {
      if (error instanceof EmailTaken) throw new HttpError(409, 'email_taken', 'This email already has an account');
      throw error;
    }
  }

  /** A new link, for one that ran out or for a forgotten password. The old password works until the link is used. */
  async newLink(id: string): Promise<Invited> {
    const { secret, invite } = this.newInvite();
    const before = await this.store.findById(id);
    if (!before) throw notFound('User');
    if (before.status === 'disabled') throw new HttpError(409, 'disabled', 'Open the account first');
    const user = await this.store.update(id, { invite });
    if (!user) throw notFound('User');
    return { user, secret };
  }

  async join(secret: string, password: string): Promise<Opened> {
    const passwordHash = await hashPassword(password);
    const invited = await this.store.takeInvite(fingerprint(secret), this.now());
    if (!invited) throw new HttpError(410, 'link_ended', 'This link was used or has run out');
    await this.store.closeSessionsOf(invited.id);
    const user = await this.store.update(invited.id, { passwordHash, status: 'active' });
    if (!user) throw notFound('User');
    this.guard.clear(user.email);
    return this.open(user);
  }

  async changePassword(token: string, { current, next }: { current: string; next: string }): Promise<void> {
    const user = await this.whoIs(token);
    if (!user) throw wrong();
    this.guard.check(user.email);
    if (!(await passwordMatches(current, user.passwordHash))) {
      this.guard.failed(user.email);
      throw new HttpError(400, 'wrong_password', 'The current password is not right');
    }
    await this.store.update(user.id, { passwordHash: await hashPassword(next) });
    await this.store.closeSessionsOf(user.id, fingerprint(token));
  }

  async change(actor: Actor, id: string, patch: UserPatch): Promise<User> {
    const user = await this.store.findById(id);
    if (!user) throw notFound('User');
    const loses = user.role === 'owner' && (patch.status === 'disabled' || (patch.role ?? 'owner') !== 'owner');
    if (loses) await this.keepOneOwner(actor, user);
    // Opening an account again gives back what it was: one that never had a password is still only invited.
    const status = patch.status === 'active' && !user.passwordHash ? 'invited' : patch.status;
    const change = Object.fromEntries(Object.entries({ ...patch, status }).filter(([, value]) => value !== undefined));
    const next = await this.store.update(id, change);
    if (!next) throw notFound('User');
    if (patch.status === 'disabled') await this.store.closeSessionsOf(id);
    return next;
  }

  private async keepOneOwner(actor: Actor, user: User): Promise<void> {
    if (actor.id === user.id) throw new HttpError(409, 'own_account', 'Another owner has to change your own account');
    const owners = (await this.store.list()).filter(({ role, status }) => role === 'owner' && status === 'active');
    if (owners.length <= 1 && user.status === 'active')
      throw new HttpError(409, 'last_owner', 'The dashboard needs at least one owner');
  }

  private newInvite() {
    const secret = newSecret();
    const expiresAt = new Date(this.now().getTime() + INVITE_HOURS * HOUR_MS).toISOString();
    return { secret, invite: { fingerprint: fingerprint(secret), expiresAt } };
  }

  private async open(user: User): Promise<Opened> {
    const token = newSecret();
    const expiresAt = new Date(this.now().getTime() + SESSION_HOURS * HOUR_MS).toISOString();
    await this.store.openSession({ fingerprint: fingerprint(token), userId: user.id, expiresAt });
    return { token, user };
  }
}
