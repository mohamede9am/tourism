import { Schema, isValidObjectId, model, type UpdateQuery } from 'mongoose';
import {
  EmailTaken,
  USER_STATUSES,
  type AccountsRepository,
  type NewUser,
  type Session,
  type User,
  type UserChange,
  type UserStatus,
} from './accounts.types';
import { ROLES, type Role } from './permissions';

interface UserDoc {
  email: string;
  name: string;
  role: Role;
  status: UserStatus;
  passwordHash: string;
  invite?: { fingerprint: string; expiresAt: Date } | undefined;
  lastSeenAt?: Date;
  createdAt: Date;
}

const userSchema = new Schema<UserDoc>(
  {
    email: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, enum: ROLES, required: true },
    status: { type: String, enum: USER_STATUSES, required: true },
    passwordHash: { type: String, default: '' },
    invite: { type: { _id: false, fingerprint: String, expiresAt: Date }, default: undefined },
    lastSeenAt: Date,
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);
userSchema.index({ email: 1 }, { name: 'email_unique', unique: true });
userSchema.index({ 'invite.fingerprint': 1 }, { name: 'by_invite', sparse: true });

interface SessionDoc {
  fingerprint: string;
  userId: string;
  expiresAt: Date;
}
const sessionSchema = new Schema<SessionDoc>({
  fingerprint: { type: String, required: true },
  userId: { type: String, required: true },
  expiresAt: { type: Date, required: true },
});
sessionSchema.index({ fingerprint: 1 }, { name: 'fingerprint_unique', unique: true });
sessionSchema.index({ userId: 1 }, { name: 'by_user' });
sessionSchema.index({ expiresAt: 1 }, { name: 'expire_old', expireAfterSeconds: 0 });

const UserModel = model<UserDoc>('User', userSchema);
const SessionModel = model<SessionDoc>('Session', sessionSchema);

const DUPLICATE_KEY = 11000;
const TIME = { maxTimeMS: 5000 };
/** Everyone who works here fits in one page many times over. */
const MAX_USERS = 200;

type Stored = UserDoc & { _id: unknown };
const toUser = (doc: Stored): User => ({
  id: String(doc._id),
  email: doc.email,
  name: doc.name,
  role: doc.role,
  status: doc.status,
  passwordHash: doc.passwordHash,
  ...(doc.invite?.fingerprint
    ? { invite: { fingerprint: doc.invite.fingerprint, expiresAt: doc.invite.expiresAt.toISOString() } }
    : {}),
  ...(doc.lastSeenAt ? { lastSeenAt: doc.lastSeenAt.toISOString() } : {}),
  createdAt: doc.createdAt.toISOString(),
});

/** A key given as undefined is taken off the record, as the in-memory store does. */
const toUpdate = (change: UserChange): UpdateQuery<UserDoc> => {
  const kept = Object.entries(change).filter(([, value]) => value !== undefined);
  const dropped = Object.entries(change).filter(([, value]) => value === undefined);
  return {
    ...(kept.length > 0 ? { $set: Object.fromEntries(kept) } : {}),
    ...(dropped.length > 0 ? { $unset: Object.fromEntries(dropped.map(([key]) => [key, 1])) } : {}),
  };
};

export class MongoAccountsRepository implements AccountsRepository {
  async create(user: NewUser): Promise<User> {
    try {
      return toUser((await UserModel.create(user)).toObject());
    } catch (error) {
      if ((error as { code?: number }).code === DUPLICATE_KEY) throw new EmailTaken();
      throw error;
    }
  }

  async update(id: string, change: UserChange): Promise<User | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await UserModel.findByIdAndUpdate(id, toUpdate(change), { new: true, ...TIME }).lean<Stored>();
    return doc ? toUser(doc) : null;
  }

  async takeInvite(inviteFingerprint: string, now: Date): Promise<User | null> {
    const doc = await UserModel.findOneAndUpdate(
      {
        'invite.fingerprint': inviteFingerprint,
        'invite.expiresAt': { $gt: now },
        status: { $ne: 'disabled' },
      },
      { $unset: { invite: 1 } },
      { new: true, ...TIME },
    ).lean<Stored>();
    return doc ? toUser(doc) : null;
  }

  async list(): Promise<User[]> {
    const docs = await UserModel.find()
      .sort({ createdAt: 1, _id: 1 })
      .limit(MAX_USERS)
      .maxTimeMS(5000)
      .lean<Stored[]>();
    return docs.map(toUser);
  }

  async findById(id: string): Promise<User | null> {
    if (!isValidObjectId(id)) return null;
    const doc = await UserModel.findById(id).maxTimeMS(5000).lean<Stored>();
    return doc ? toUser(doc) : null;
  }

  async findByEmail(address: string): Promise<User | null> {
    const doc = await UserModel.findOne({ email: address }).maxTimeMS(5000).lean<Stored>();
    return doc ? toUser(doc) : null;
  }

  async seen(id: string, at: Date): Promise<void> {
    await UserModel.updateOne({ _id: id }, { $set: { lastSeenAt: at } }).maxTimeMS(5000);
  }

  async openSession(session: Session): Promise<void> {
    await SessionModel.create(session);
  }

  async findSession(sessionFingerprint: string): Promise<Session | null> {
    const doc = await SessionModel.findOne({ fingerprint: sessionFingerprint }).maxTimeMS(5000).lean<SessionDoc>();
    if (!doc) return null;
    return { fingerprint: doc.fingerprint, userId: doc.userId, expiresAt: doc.expiresAt.toISOString() };
  }

  async closeSession(sessionFingerprint: string): Promise<void> {
    await SessionModel.deleteOne({ fingerprint: sessionFingerprint }).maxTimeMS(5000);
  }

  async closeSessionsOf(userId: string, except?: string): Promise<void> {
    await SessionModel.deleteMany({ userId, ...(except ? { fingerprint: { $ne: except } } : {}) }).maxTimeMS(5000);
  }
}
