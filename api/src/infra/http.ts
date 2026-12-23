import { timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { Logger } from 'pino';
import type { ZodError, ZodTypeAny, z } from 'zod';

/** An error the client may see: a status, a stable code for the dashboard to translate, and a plain message. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

/** The same, with facts the dashboard shows beside the message, e.g. what an article still needs. */
export class DetailedError extends HttpError {
  constructor(
    { status, code, message }: { status: number; code: string; message: string },
    readonly details: unknown,
  ) {
    super(status, code, message);
  }
}

export const notFound = (what: string): HttpError => new HttpError(404, 'not_found', `${what} not found`);

/** Parses input with a schema; a failure becomes a 400 that lists the fields. */
export const parse = <S extends ZodTypeAny>(schema: S, input: unknown): z.infer<S> => {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  throw new HttpError(400, 'invalid_input', describe(result.error));
};

const describe = (error: ZodError): string =>
  error.issues.map((issue) => `${issue.path.join('.') || 'body'}: ${issue.message}`).join('; ');

type AsyncHandler = (req: Request, res: Response) => Promise<void>;

/** Express 5 forwards a rejected promise by itself; this wrapper only keeps handler signatures uniform. */
export const handle =
  (handler: AsyncHandler): RequestHandler =>
  (req, res, next) => {
    handler(req, res).catch(next);
  };

const safeEqual = (a: string, b: string): boolean => {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
};

/**
 * Interim guard for the dashboard API: one bearer token from the environment, compared in constant time. The auth
 * module (admin accounts, sessions, roles) replaces it; no route may be mounted without one of the two.
 */
export const requireAdmin =
  (adminToken: string): RequestHandler =>
  (req, _res, next) => {
    const header = req.get('authorization') ?? '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    next(token && safeEqual(token, adminToken) ? undefined : new HttpError(401, 'unauthorized', 'Sign in first'));
  };

export const errorMiddleware =
  (logger: Logger) =>
  // Express recognises an error handler by its four parameters, so the unused fourth one must stay.
  // eslint-disable-next-line max-params
  (error: unknown, _req: Request, res: Response, _next: NextFunction): void => {
    void _next;
    if (error instanceof HttpError) {
      const details = error instanceof DetailedError ? { details: error.details } : {};
      res.status(error.status).json({ error: { code: error.code, message: error.message, ...details } });
      return;
    }
    // The body parser's own refusals: a body too large, or one that is not JSON.
    const { status, type } = error as { status?: number; type?: string };
    if (type === 'entity.too.large' || type === 'entity.parse.failed') {
      const code = type === 'entity.too.large' ? 'too_large' : 'invalid_input';
      res.status(status ?? 400).json({ error: { code, message: 'The request body was refused' } });
      return;
    }
    logger.error({ err: error }, 'Unhandled error');
    res.status(500).json({ error: { code: 'internal', message: 'Something went wrong' } });
  };
