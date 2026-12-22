/** What the site records when a visitor sends a request, before WhatsApp opens. No name, no phone number. */
export interface LeadPayload {
  readonly code: string;
  readonly kind: 'tour' | 'package' | 'plan';
  readonly section: string;
  readonly pageRef: string;
  readonly adults: number;
  readonly subject?: string;
  readonly date?: string;
  readonly days?: number;
  readonly children?: number;
  readonly interests?: readonly string[];
  readonly guideLanguage?: string;
  readonly notes?: string;
}

// No 0/O or 1/I, so a code read out loud or retyped is not mistaken.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** A short code that goes both into the stored lead and into the WhatsApp message, to match the two. */
export const newLeadCode = (): string => {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `L-${[...bytes].map((byte) => ALPHABET[byte % ALPHABET.length]).join('')}`;
};

/** A whole number from a form field, or undefined when the field is empty or not a number. */
export const wholeNumber = (value: FormDataEntryValue | null): number | undefined => {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) ? parsed : undefined;
};

/** Leaves out empty values, so the API's own defaults apply. */
const compact = (payload: LeadPayload): Record<string, unknown> =>
  Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== undefined && value !== '' && !Number.isNaN(value)),
  );

/** Fire and forget: it must never delay or block WhatsApp opening, and it never throws. */
export const sendLead = (payload: LeadPayload): void => {
  try {
    void fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(compact(payload)),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Recording a lead is best effort.
  }
};
