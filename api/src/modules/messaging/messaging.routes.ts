import express, { Router } from 'express';
import type { Logger } from 'pino';
import { z } from 'zod';
import { HttpError, handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import { HenaError, type HenaClient, type HenaTemplate } from './hena.client';
import type { HenaConfig, MessagingStatus } from './messaging.config';
import { KINDS, type Kind, type MessageStatus, type MessagingRepository, type Switches } from './messaging.types';
import { verifyHenaSignature } from './signature';
import { templateViews } from './template-state';

interface AdminDeps {
  readonly messaging: MessagingRepository;
  readonly status: MessagingStatus;
  readonly hena: HenaClient | null;
  readonly now: () => Date;
}

const switchKind = z.enum(KINDS);
const switchBody = z.object({ on: z.boolean() });

/** The templates as Hena has them now, or why they could not be read. */
const readTemplates = async (
  hena: HenaClient | null,
): Promise<{ readonly list: HenaTemplate[] | null; readonly problem: string | null }> => {
  if (!hena) return { list: null, problem: null };
  try {
    return { list: await hena.templates(), problem: null };
  } catch (error) {
    if (error instanceof HenaError) return { list: null, problem: error.code };
    throw error;
  }
};

const turned = (switches: Switches, { kind, on }: { kind: Kind; on: boolean }, now: Date): Switches => ({
  ...switches,
  [kind]: on ? (switches[kind] ?? now.toISOString()) : null,
});

/** The team's side: is WhatsApp connected, which messages go by themselves, and what happened to each. */
export const messagingRouter = ({ messaging, status, hena, now }: AdminDeps): Router => {
  const router = Router();

  router.get(
    '/',
    handle(async (_req, res) => {
      const [switches, { list, problem }] = await Promise.all([messaging.switches(), readTemplates(hena)]);
      const on = Object.fromEntries(KINDS.map((kind) => [kind, switches[kind] !== null])) as Record<Kind, boolean>;
      res.json({ ...status, problem, on, templates: templateViews(list) });
    }),
  );

  router.put(
    // The kind is in the address, so the log of changes says which message was turned on or off.
    '/switches/:kind',
    handle(async (req, res) => {
      const change = { kind: parse(switchKind, req.params.kind), ...parse(switchBody, req.body) };
      await messaging.setSwitches(turned(await messaging.switches(), change, now()));
      res.json(change);
    }),
  );

  router.get(
    '/log',
    handle(async (req, res) => {
      res.json(await messaging.list(parse(pageQuery, req.query)));
    }),
  );

  router.post(
    '/log/:id/retry',
    handle(async (req, res) => {
      const again = { status: 'waiting', nextTryAt: now().toISOString() } as const;
      const message = await messaging.change(String(req.params.id), ['failed'], again);
      if (!message) throw notFound('Failed message');
      res.json(message);
    }),
  );

  return router;
};

/** News may arrive late or out of order, so each only moves a message forward. */
const FORWARD: Readonly<Record<string, readonly MessageStatus[]>> = {
  sent: ['waiting', 'accepted'],
  delivered: ['waiting', 'accepted', 'sent'],
  read: ['waiting', 'accepted', 'sent', 'delivered'],
  failed: ['waiting', 'accepted', 'sent'],
};

const statusEvent = z.object({
  type: z.literal('message.status_updated'),
  data: z.object({
    status: z.string(),
    client_reference: z.string().max(100).nullable(),
    error_code: z.union([z.string(), z.number()]).nullish(),
    error_reason: z.string().nullish(),
  }),
});

const errorOf = ({ error_reason: reason, error_code: code }: z.infer<typeof statusEvent>['data']): string =>
  (reason ?? (code ? String(code) : 'failed')).slice(0, 120);

const apply = async (messaging: MessagingRepository, body: unknown): Promise<boolean> => {
  const event = statusEvent.safeParse(body);
  if (!event.success || !event.data.data.client_reference) return false;
  const { data } = event.data;
  const from = FORWARD[data.status];
  if (!from || !data.client_reference) return false;
  const status = data.status as MessageStatus;
  const moved = await messaging.change(data.client_reference, from, {
    status,
    ...(status === 'failed' ? { error: errorOf(data) } : {}),
  });
  return moved !== null;
};

const jsonOf = (raw: Buffer): unknown => {
  try {
    return JSON.parse(raw.toString('utf8')) as unknown;
  } catch {
    return null;
  }
};

interface HookDeps {
  readonly messaging: MessagingRepository;
  readonly config: HenaConfig | null;
  readonly now: () => Date;
  readonly logger: Logger;
}

/** Where Hena says what became of a message. Checked on the raw body; anything we do not follow is answered 200. */
export const henaWebhookRouter = ({ messaging, config, now, logger }: HookDeps): Router => {
  const router = Router();
  router.use(express.raw({ type: () => true, limit: '256kb' }));
  router.post(
    '/',
    handle(async (req, res) => {
      const raw: unknown = req.body;
      const headers = {
        id: req.get('webhook-id'),
        timestamp: req.get('webhook-timestamp'),
        signature: req.get('webhook-signature'),
      };
      const check = { secret: config?.webhookSecret ?? '', nowSeconds: Math.floor(now().getTime() / 1000) };
      if (!config || !Buffer.isBuffer(raw) || !verifyHenaSignature(raw, headers, check)) {
        throw new HttpError(401, 'bad_signature', 'The signature does not match');
      }
      logger.info({ applied: await apply(messaging, jsonOf(raw)) }, 'Hena webhook read');
      res.json({ received: true });
    }),
  );
  return router;
};
