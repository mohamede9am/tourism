import { z } from 'zod';

/** A colour as the browser's colour picker gives it: `#rrggbb`. */
const hex = z
  .string()
  .trim()
  .regex(/^#[0-9a-fA-F]{6}$/, 'Use a colour like #0f766e')
  .transform((value) => value.toLowerCase());

/** The identity colours the public site is drawn with. Every one is a token; no page names a colour itself. */
export const COLOR_KEYS = ['ink', 'paper', 'canvas', 'line', 'muted', 'accent', 'gold'] as const;
export type ColorKey = (typeof COLOR_KEYS)[number];

const colors = z.object({
  ink: hex,
  paper: hex,
  canvas: hex,
  line: hex,
  muted: hex,
  accent: hex,
  gold: hex,
});

const optionalText = (max: number) => z.string().trim().max(max).default('');

/**
 * What the owner sets without touching code: the brand's names and colours and how visitors reach the team. The
 * public site reads it when it is built (`pnpm sync:catalog`).
 */
export const siteSettings = z.object({
  brandName: z.string().trim().min(2).max(40),
  brandNameAr: z.string().trim().min(2).max(40),
  colors,
  /** Digits only, with the country code: the number WhatsApp links open. Empty hides the WhatsApp buttons. */
  whatsappNumber: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ''))
    .refine((value) => value === '' || (value.length >= 8 && value.length <= 15), 'Use 8 to 15 digits')
    .default(''),
  contactEmail: z.union([z.literal(''), z.string().trim().email().max(120)]).default(''),
  /** Shown in the footer when filled in: the operating partner and its licence, an open decision of the owner's. */
  legalLine: optionalText(160),
  legalLineAr: optionalText(160),
});

export type SiteSettings = z.infer<typeof siteSettings>;

export interface StoredSettings extends SiteSettings {
  readonly updatedAt: string;
}

/** The working identity until the owner chooses the real one. The site looks exactly like this with nothing saved. */
export const DEFAULT_SETTINGS: SiteSettings = {
  brandName: 'Siyaha',
  brandNameAr: 'سياحة',
  colors: {
    ink: '#1c2430',
    paper: '#ffffff',
    canvas: '#f3f6f5',
    line: '#dbe2e2',
    muted: '#586574',
    accent: '#0f767a',
    gold: '#a17a22',
  },
  whatsappNumber: '',
  contactEmail: '',
  legalLine: '',
  legalLineAr: '',
};

export interface SettingsRepository {
  /** Null until the owner has saved once. */
  get(): Promise<StoredSettings | null>;
  save(settings: SiteSettings): Promise<StoredSettings>;
}
