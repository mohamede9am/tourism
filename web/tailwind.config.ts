import type { Config } from 'tailwindcss';

// Neutral tokens only: the brand identity is not chosen yet. Colours live here, never in components.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--ink) / <alpha-value>)',
        paper: 'rgb(var(--paper) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        whatsapp: 'rgb(var(--whatsapp) / <alpha-value>)',
        // Dashboard tokens (app/dashboard/dashboard.css).
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        primary: 'rgb(var(--primary) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)',
        gold: 'rgb(var(--gold) / <alpha-value>)',
      },
      maxWidth: { page: '72rem', prose: '44rem' },
      keyframes: {
        'menu-in': {
          from: { opacity: '0', transform: 'translateY(-6px) scale(0.98)' },
          to: { opacity: '1', transform: 'none' },
        },
        'menu-out': {
          from: { opacity: '1', transform: 'none' },
          to: { opacity: '0', transform: 'translateY(-6px) scale(0.98)' },
        },
      },
      animation: { 'menu-in': 'menu-in 160ms ease-out', 'menu-out': 'menu-out 120ms ease-in' },
    },
  },
  plugins: [],
};

export default config;
