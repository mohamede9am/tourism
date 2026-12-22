import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import {
  emptyCounts,
  type Lead,
  type LeadFilter,
  type LeadInput,
  type LeadPatch,
  type LeadStatus,
  type LeadsRepository,
} from './leads.types';

const matches = (lead: Lead, filter: LeadFilter): boolean => {
  const text = `${lead.code} ${lead.pageRef} ${lead.subject ?? ''}`.toLowerCase();
  return (
    (!filter.status || lead.status === filter.status) && (!filter.search || text.includes(filter.search.toLowerCase()))
  );
};

export class MemoryLeadsRepository implements LeadsRepository {
  private readonly leads = new Map<string, Lead>();

  async create(input: LeadInput): Promise<Lead> {
    const existing = [...this.leads.values()].find((lead) => lead.code === input.code);
    if (existing) return existing;
    const now = new Date().toISOString();
    const lead: Lead = { ...input, id: randomUUID(), status: 'new', staffNote: '', createdAt: now, updatedAt: now };
    this.leads.set(lead.id, lead);
    return lead;
  }

  async list(filter: LeadFilter, page: PageQuery): Promise<Page<Lead>> {
    const found = [...this.leads.values()]
      .filter((lead) => matches(lead, filter))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return paginate(found, page);
  }

  async update(id: string, patch: LeadPatch): Promise<Lead | null> {
    const current = this.leads.get(id);
    if (!current) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const next: Lead = { ...current, ...defined, updatedAt: new Date().toISOString() };
    this.leads.set(id, next);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    return this.leads.delete(id);
  }

  async countByStatus(): Promise<Record<LeadStatus, number>> {
    const counts = emptyCounts();
    for (const lead of this.leads.values()) counts[lead.status] += 1;
    return counts;
  }
}
