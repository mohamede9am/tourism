import { describe, expect, it } from 'vitest';
import {
  CONTRAST_MIN,
  CONTRAST_PAIRS,
  DEFAULT_SETTINGS,
  contrastRatio,
  mergeSettings,
  rgbTriplet,
  themeCss,
} from './settings';

describe('site settings', () => {
  it('keeps the defaults when nothing is saved', () => {
    expect(mergeSettings({})).toEqual(DEFAULT_SETTINGS);
  });

  it('takes saved values and ignores a malformed colour', () => {
    const merged = mergeSettings({ brandName: 'Nile Days', colors: { accent: '#AA3300', ink: 'red' } });
    expect(merged.brandName).toBe('Nile Days');
    expect(merged.colors.accent).toBe('#aa3300');
    expect(merged.colors.ink).toBe(DEFAULT_SETTINGS.colors.ink);
  });

  it('prints the colours as the tokens the stylesheet reads', () => {
    expect(rgbTriplet('#0f767a')).toBe('15 118 122');
    expect(themeCss(DEFAULT_SETTINGS)).toContain('--accent:15 118 122');
  });

  it('ships default colours that pass the contrast the dashboard demands', () => {
    for (const { text, background } of CONTRAST_PAIRS) {
      const ratio = contrastRatio(DEFAULT_SETTINGS.colors[text], DEFAULT_SETTINGS.colors[background]);
      expect(ratio, `${text} on ${background}`).toBeGreaterThanOrEqual(CONTRAST_MIN);
    }
  });
});
