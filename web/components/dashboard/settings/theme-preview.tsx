'use client';

import type { CSSProperties } from 'react';
import { CONTRAST_MIN, CONTRAST_PAIRS, contrastRatio, rgbTriplet, type ColorKey } from '@/lib/settings';
import { useDash } from '../providers';
import { Badge } from '../ui/misc';

type Colors = Readonly<Record<ColorKey, string>>;

const HEX = /^#[0-9a-f]{6}$/i;
export const validColors = (colors: Colors): boolean => Object.values(colors).every((value) => HEX.test(value));

/** The site's own tokens, scoped to the preview box, so it is drawn exactly as the public pages will be. */
const tokens = (colors: Colors): CSSProperties =>
  Object.fromEntries(Object.entries(colors).map(([key, value]) => [`--${key}`, rgbTriplet(value)])) as CSSProperties;

/** A small piece of the public site in the colours being edited: header, heading, text, link and button. */
export function ThemePreview({ colors, brand }: { colors: Colors; brand: string }) {
  const { t } = useDash();
  return (
    <div
      style={tokens(colors)}
      className="overflow-hidden rounded-xl border border-line"
      aria-label={t.settings.preview}
    >
      <div className="flex items-center justify-between border-b border-[rgb(var(--line))] bg-[rgb(var(--paper))] px-4 py-3">
        <span className="font-semibold text-[rgb(var(--ink))]">{brand}</span>
        <span className="text-sm text-[rgb(var(--muted))]">{t.settings.sampleNav}</span>
      </div>
      <div className="bg-[rgb(var(--canvas))] p-4">
        <p className="text-xl font-semibold text-[rgb(var(--ink))]">{t.settings.sampleTitle}</p>
        <p className="mt-1 text-sm text-[rgb(var(--muted))]">{t.settings.sampleText}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="rounded-md bg-[rgb(var(--accent))] px-4 py-2 text-sm font-medium text-[rgb(var(--paper))]">
            {t.settings.sampleButton}
          </span>
          <span className="text-sm font-medium text-[rgb(var(--accent))] underline">{t.settings.sampleLink}</span>
          <span className="text-sm font-medium text-[rgb(var(--gold))]">{t.settings.sampleNote}</span>
        </div>
      </div>
    </div>
  );
}

/** Each pair the site puts text on, with its contrast. Below 4.5 the text is hard to read and the save is held. */
export function ContrastList({ colors }: { colors: Colors }) {
  const { t } = useDash();
  return (
    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
      {CONTRAST_PAIRS.map(({ text, background }) => {
        const ratio = contrastRatio(colors[text], colors[background]);
        return (
          <li key={`${text}-${background}`} className="flex items-center justify-between gap-3 text-sm">
            <span>
              {t.settings.colors[text]} / {t.settings.colors[background]}
            </span>
            <Badge tone={ratio >= CONTRAST_MIN ? 'primary' : 'danger'}>
              <bdi dir="ltr">{ratio.toFixed(1)}</bdi>
            </Badge>
          </li>
        );
      })}
    </ul>
  );
}

export const readable = (colors: Colors): boolean =>
  CONTRAST_PAIRS.every(({ text, background }) => contrastRatio(colors[text], colors[background]) >= CONTRAST_MIN);
