import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';

/**
 * A lead is what a visitor filled in before opening WhatsApp: which tour, which date, how many people. It carries no
 * name and no phone number. Its code is also written into the visitor's first WhatsApp message, which is how a chat
 * is matched to its lead.
 */
export const LEAD_KINDS = ['tour', 'package', 'plan'] as const;
export const LEAD_STATUSES = ['new', 'answered', 'booked', 'lost'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');
const short = z.string().trim().max(160);

export const leadInput = z.object({
  /** Made in the browser so the WhatsApp message can carry it without waiting for the server. */
  code: z.string().regex(/^L-[A-Z0-9]{6}$/),
  kind: z.enum(LEAD_KINDS),
  section: z.enum(['en', 'ar', 'de', 'ru', 'eg']),
  /** The tour or package asked about; absent for a custom plan. */
  subject: short.optional(),
  /** The page the visitor was on, as the short reference the site prints in WhatsApp messages. */
  pageRef: z.string().regex(/^P-[A-Z0-9]{7}$/),
  date: day.optional(),
  days: z.number().int().min(1).max(60).optional(),
  adults: z.number().int().min(1).max(50),
  children: z.number().int().min(0).max(20).default(0),
  interests: z.array(short.min(1)).max(12).default([]),
  guideLanguage: short.optional(),
  notes: z.string().trim().max(1000).default(''),
});
export type LeadInput = z.infer<typeof leadInput>;

export const leadPatch = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  /** A note for the team, e.g. what was quoted. */
  staffNote: z.string().trim().max(1000).optional(),
});
export type LeadPatch = z.infer<typeof leadPatch>;

export interface Lead extends LeadInput {
  readonly id: string;
  readonly status: LeadStatus;
  readonly staffNote: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface LeadFilter {
  readonly status?: LeadStatus | undefined;
  readonly search?: string | undefined;
}

export interface LeadsRepository {
  /** A code that already exists is answered with the lead already stored: sending twice records once. */
  create(input: LeadInput): Promise<Lead>;
  list(filter: LeadFilter, page: PageQuery): Promise<Page<Lead>>;
  update(id: string, patch: LeadPatch): Promise<Lead | null>;
  remove(id: string): Promise<boolean>;
  countByStatus(): Promise<Record<LeadStatus, number>>;
}

export const emptyCounts = (): Record<LeadStatus, number> => ({ new: 0, answered: 0, booked: 0, lost: 0 });
