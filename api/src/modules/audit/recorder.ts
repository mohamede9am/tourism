import type { Request, RequestHandler, Response } from 'express';
import type { Logger } from 'pino';
import { actorOf } from '../accounts';
import type { AuditAction, AuditStore, NewAuditEntry } from './audit.types';

/** Areas whose first word is not enough to say what was changed. */
const TWO_WORD_AREAS = new Set([
  'content/articles',
  'catalog/tours',
  'catalog/attractions',
  'integrations/listings',
  'seo/google',
]);
/** What a record may be called by, best first. Never a person's name: a booking is named by its reference. */
const NAMES = ['reference', 'ref', 'code', 'email', 'title', 'from', 'question'] as const;
/** Asking the assistant changes nothing. */
const NOT_LOGGED = /^(assistant|writer\/snippets)(\/|$)/;
const MAX_TARGET = 160;
const MAX_FIELDS = 30;

/** A plain record: not a list, and not a photo's bytes. */
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value) && !Buffer.isBuffer(value);

const nameIn = (value: unknown): string | undefined => {
  if (!isObject(value)) return undefined;
  const key = NAMES.find((name) => typeof value[name] === 'string' && value[name] !== '');
  if (key) return value[key] as string;
  return nameIn(value.article) ?? nameIn(value.user) ?? nameIn(value.item);
};

const pathOf = (req: Request): string[] => req.path.split('/').filter(Boolean).map(decodeURIComponent);

const actionOf = (method: string, rest: readonly string[]): AuditAction => {
  if (method === 'DELETE') return 'delete';
  if (method === 'PATCH' || method === 'PUT') return 'update';
  return rest.length === 0 ? 'create' : 'run';
};

interface Seen {
  readonly method: string;
  readonly path: readonly string[];
  readonly body: unknown;
  readonly answer: unknown;
}

/** What to write about a request that went through. */
export const describeChange = ({
  method,
  path,
  body,
  answer,
}: Seen): Omit<NewAuditEntry, 'at' | 'actorId' | 'actorName'> => {
  const two = path.slice(0, 2).join('/');
  const area = TWO_WORD_AREAS.has(two) ? two : (path[0] ?? '');
  const rest = path.slice(area.split('/').length);
  return {
    area,
    action: actionOf(method, rest),
    target: (nameIn(answer) ?? rest.join('/')).slice(0, MAX_TARGET),
    fields: isObject(body) ? Object.keys(body).slice(0, MAX_FIELDS) : [],
  };
};

/** Keeps a line for every change made through the admin API. Reading is not recorded. */
export const recordChanges = (store: AuditStore, now: () => Date, logger: Logger): RequestHandler => {
  const save = (req: Request, res: Response, seen: Seen): void => {
    if (res.statusCode >= 400) return;
    const { id, name } = actorOf(res);
    const entry = { ...describeChange(seen), at: now().toISOString(), actorId: id, actorName: name };
    // The change itself is done: a log that cannot be written is reported to us, not to the person.
    store.add(entry).catch((error: unknown) => logger.error({ err: error, area: entry.area }, 'Audit entry lost'));
  };
  return (req, res, next) => {
    const path = pathOf(req);
    if (req.method === 'GET' || req.method === 'HEAD' || NOT_LOGGED.test(path.join('/'))) return next();
    let answer: unknown;
    const send = res.json.bind(res);
    res.json = (body: unknown) => {
      answer = body;
      return send(body);
    };
    res.on('finish', () => save(req, res, { method: req.method, path, body: req.body as unknown, answer }));
    next();
  };
};
