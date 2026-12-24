import { timingSafeEqual } from 'node:crypto';
import type { Request, RequestHandler, Response } from 'express';
import { HttpError } from '../../infra/http';
import type { Accounts } from './accounts.service';
import { SERVER_KEY, type Actor } from './accounts.types';
import { may, type Access } from './permissions';

const safeEqual = (a: string, b: string): boolean => {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
};

export const isServerKey = (key: string, serverKey: string): boolean => key !== '' && safeEqual(key, serverKey);

export const bearer = (req: Request): string => {
  const header = req.get('authorization') ?? '';
  return header.startsWith('Bearer ') ? header.slice(7) : '';
};

export const actorOf = (res: Response): Actor => res.locals.actor as Actor;

const accessOfMethod = (method: string): Access => (method === 'GET' || method === 'HEAD' ? 'read' : 'write');

/** The address as the router reads it: letter case, doubled slashes and escapes make no difference to either. */
const areaPath = (path: string): string => {
  try {
    return decodeURIComponent(path).toLowerCase().split('/').filter(Boolean).join('/');
  } catch {
    throw new HttpError(400, 'invalid_input', 'The address is not readable');
  }
};

/** Every admin route is behind this: it finds out who is asking, then whether their role may do this here. */
export const requireAccess = (accounts: Accounts, serverKey: string): RequestHandler => {
  const whoIs = async (token: string): Promise<Actor | null> => {
    if (isServerKey(token, serverKey)) return SERVER_KEY;
    const user = token ? await accounts.whoIs(token) : null;
    return user && { id: user.id, name: user.name, role: user.role };
  };
  const check = async (req: Request, res: Response): Promise<void> => {
    const actor = await whoIs(bearer(req));
    if (!actor) throw new HttpError(401, 'unauthorized', 'Sign in first');
    if (!may(actor.role, accessOfMethod(req.method), areaPath(req.path)))
      throw new HttpError(403, 'forbidden', 'Your account may not do this');
    res.locals.actor = actor;
  };
  return (req, res, next) => {
    check(req, res).then(() => next(), next);
  };
};
