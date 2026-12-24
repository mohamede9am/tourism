import { Router } from 'express';
import { handle, parse } from '../../infra/http';
import { auditQuery, type AuditStore } from './audit.types';

/** Read-only: nobody edits the log, not even an owner. */
export const auditRouter = (store: AuditStore): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(auditQuery, req.query);
      res.json(await store.list(filter, { page, limit }));
    }),
  );
  return router;
};
