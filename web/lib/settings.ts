import saved from './content/generated/settings.json';

/** The identity colours, each a token the stylesheet and the share image read. No page names a colour itself. */
export const COLOR_KEYS = ['ink', 'paper', 'canvas', 'line', 'muted', 'accent', 'gold'] as const;
export type ColorKey = (typeof COLOR_KEYS)[number];

/**
 * What the owner sets from the dashboard: names, colours and contact. The same shape as the API's settings
 * (`api/src/modules/settings`); `pnpm sync:catalog` copies the saved values here before a build.
 */
export interface SiteSettings {
  readonly brandName: string;
  readonly brandNameAr: string;
  readonly colors: Readonly<Record<ColorKey, string>>;
  readonly whatsappNumber: string;
  readonly contactEmail: string;
  readonly legalLine: string;
  readonly legalLineAr: string;
}

/** The working identity until the owner chooses the real one. The site looks like this with nothing saved. */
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

const HEX = /^#[0-9a-f]{6}$/i;

/** Saved values over the defaults, field by field, so a missing or malformed value can never blank the site. */
/** Settings as they arrive: any field may be missing, and so may any colour. */
export type SavedSettings = Partial<Omit<SiteSettings, 'colors'>> & { colors?: Partial<Record<ColorKey, string>> };

export const mergeSettings = (input: SavedSettings) => {
  const text = (value: unknown, fallback: string) =>
    typeof value === 'string' && value.trim() ? value.trim() : fallback;
  const colors = Object.fromEntries(
    COLOR_KEYS.map((key) => {
      const value = input.colors?.[key];
      return [key, typeof value === 'string' && HEX.test(value) ? value.toLowerCase() : DEFAULT_SETTINGS.colors[key]];
    }),
  ) as Record<ColorKey, string>;
  return {
    brandName: text(input.brandName, DEFAULT_SETTINGS.brandName),
    brandNameAr: text(input.brandNameAr, DEFAULT_SETTINGS.brandNameAr),
    colors,
    whatsappNumber: text(input.whatsappNumber, '').replace(/\D/g, ''),
    contactEmail: text(input.contactEmail, ''),
    legalLine: text(input.legalLine, ''),
    legalLineAr: text(input.legalLineAr, ''),
  } satisfies SiteSettings;
};

export const siteSettings = (): SiteSettings => mergeSettings(saved as SavedSettings);

/** `#0f767a` as the `15 118 122` the stylesheet's `rgb(var(--accent) / alpha)` tokens need. */
export const rgbTriplet = (hex: string): string =>
  [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16)).join(' ');

/** The identity as CSS variables. The public layout prints it once; every colour on the site follows from it. */
export const themeCss = (settings: SiteSettings = siteSettings()): string =>
  `:root{${COLOR_KEYS.map((key) => `--${key}:${rgbTriplet(settings.colors[key])}`).join(';')}}`;

const channel = (value: number): number => {
  const unit = value / 255;
  return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string): number => {
  const [red = 0, green = 0, blue = 0] = rgbTriplet(hex).split(' ').map(Number);
  return 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue);
};

/** WCAG contrast between two colours: 4.5 or more is readable body text. */
export const contrastRatio = (first: string, second: string): number => {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a) as [number, number];
  return Math.round(((light + 0.05) / (dark + 0.05)) * 100) / 100;
};

/** The colour pairs the site puts text on, which a new identity has to keep readable. */
export const CONTRAST_PAIRS: readonly { readonly text: ColorKey; readonly background: ColorKey }[] = [
  { text: 'ink', background: 'paper' },
  { text: 'ink', background: 'canvas' },
  { text: 'muted', background: 'paper' },
  { text: 'muted', background: 'canvas' },
  { text: 'accent', background: 'paper' },
  { text: 'paper', background: 'accent' },
  { text: 'paper', background: 'ink' },
];

export const CONTRAST_MIN = 4.5;
