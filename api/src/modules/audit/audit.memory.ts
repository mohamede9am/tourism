import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import type { AuditEntry, AuditFilter, AuditStore, NewAuditEntry } from './audit.types';

export class MemoryAuditStore implements AuditStore {
  private readonly entries: AuditEntry[] = [];

  async add(entry: NewAuditEntry): Promise<void> {
    this.entries.unshift({ ...entry, id: randomUUID() });
  }

  async list({ actorId, area }: AuditFilter, page: PageQuery): Promise<Page<AuditEntry>> {
    const found = this.entries
      .filter((entry) => !actorId || entry.actorId === actorId)
      .filter((entry) => !area || entry.area === area);
    return paginate(found, page);
  }
}
