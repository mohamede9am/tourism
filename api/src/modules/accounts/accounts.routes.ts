import { Router, type RequestHandler } from 'express';
import { HttpError, handle, parse } from '../../infra/http';
import type { Accounts } from './accounts.service';
import {
  inviteInput,
  joinInput,
  loginInput,
  passwordInput,
  setupInput,
  toPublicUser,
  userPatch,
  type AccountsRepository,
  type User,
} from './accounts.types';
import { actorOf, bearer, isServerKey } from './guard';
import { accessOf } from './permissions';

interface AuthDeps {
  readonly accounts: Accounts;
  readonly serverKey: string;
  readonly limiter: RequestHandler;
  /** Told when an owner is made with the server's key: the one change made by nobody who is signed in. */
  readonly onSetup: (user: User) => void;
}

const me = (user: User) => ({ ...toPublicUser(user), access: accessOf(user.role) });

/** Signing in and out. The web server keeps the token in a cookie scripts cannot read. */
export const authRouter = ({ accounts, serverKey, limiter, onSetup }: AuthDeps): Router => {
  const router = Router();
  router.post(
    '/login',
    limiter,
    handle(async (req, res) => {
      const { email, password } = parse(loginInput, req.body);
      const { token, user } = await accounts.login(email, password);
      res.json({ token, user: me(user) });
    }),
  );
  router.post(
    '/setup',
    limiter,
    handle(async (req, res) => {
      const { key, ...owner } = parse(setupInput, req.body);
      if (!isServerKey(key.trim(), serverKey)) throw new HttpError(401, 'wrong_key', 'The key is not right');
      const { token, user } = await accounts.setup(owner);
      onSetup(user);
      res.status(201).json({ token, user: me(user) });
    }),
  );
  router.post(
    '/join',
    limiter,
    handle(async (req, res) => {
      const { secret, password } = parse(joinInput, req.body);
      const { token, user } = await accounts.join(secret, password);
      res.json({ token, user: me(user) });
    }),
  );
  router.use(sessionRouter(accounts, limiter));
  return router;
};

/** For whoever is already signed in: who they are, their password, and the way out. */
const sessionRouter = (accounts: Accounts, limiter: RequestHandler): Router => {
  const router = Router();
  const signedIn = async (token: string): Promise<User> => {
    const user = token ? await accounts.whoIs(token) : null;
    if (!user) throw new HttpError(401, 'unauthorized', 'Sign in first');
    return user;
  };
  router.get(
    '/me',
    handle(async (req, res) => {
      res.json(me(await signedIn(bearer(req))));
    }),
  );
  router.post(
    '/logout',
    handle(async (req, res) => {
      await accounts.logout(bearer(req));
      res.status(204).end();
    }),
  );
  router.post(
    '/password',
    limiter,
    handle(async (req, res) => {
      await signedIn(bearer(req));
      await accounts.changePassword(bearer(req), parse(passwordInput, req.body));
      res.status(204).end();
    }),
  );
  return router;
};

/** The team's list, for owners only (`permissions.ts`). */
export const usersRouter = (accounts: Accounts, store: AccountsRepository): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (_req, res) => {
      res.json({ items: (await store.list()).map(toPublicUser) });
    }),
  );
  router.post(
    '/',
    handle(async (req, res) => {
      const { user, secret } = await accounts.invite(parse(inviteInput, req.body));
      res.status(201).json({ user: toPublicUser(user), secret });
    }),
  );
  router.post(
    '/:id/link',
    handle(async (req, res) => {
      const { user, secret } = await accounts.newLink(String(req.params.id));
      res.json({ user: toPublicUser(user), secret });
    }),
  );
  router.patch(
    '/:id',
    handle(async (req, res) => {
      const user = await accounts.change(actorOf(res), String(req.params.id), parse(userPatch, req.body));
      res.json(toPublicUser(user));
    }),
  );
  return router;
};
