import { z } from 'zod';
import { pageQuery, type Page, type PageQuery } from '../../infra/pagination';

export const ACTIONS = ['create', 'update', 'delete', 'run'] as const;
export type AuditAction = (typeof ACTIONS)[number];

/**
 * One change: who, when, to what. It names the fields that were sent and never their values, so the log holds no
 * customer's details and no secret.
 */
export interface AuditEntry {
  readonly id: string;
  readonly at: string;
  readonly actorId: string;
  readonly actorName: string;
  /** The part of the dashboard, e.g. `content` or `catalog/attractions`. */
  readonly area: string;
  readonly action: AuditAction;
  /** The thing's own code or title, or its id when it has neither. */
  readonly target: string;
  readonly fields: readonly string[];
}
export type NewAuditEntry = Omit<AuditEntry, 'id'>;

export const auditQuery = pageQuery.extend({
  actorId: z.string().trim().min(1).max(60).optional(),
  area: z.string().trim().min(1).max(60).optional(),
});
export type AuditFilter = Omit<z.infer<typeof auditQuery>, keyof PageQuery>;

export interface AuditStore {
  add(entry: NewAuditEntry): Promise<void>;
  /** The newest first. */
  list(filter: AuditFilter, page: PageQuery): Promise<Page<AuditEntry>>;
}
