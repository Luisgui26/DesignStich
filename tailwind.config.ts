import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#d4af37',
        surface: '#000000',
        background: '#000000',
        'on-surface': '#ffffff',
        'on-surface-variant': '#a1a1a1',
        'surface-container': '#0a0a0a',
      },
      fontFamily: {
        headline: ['Manrope', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 30px 80px rgba(212, 175, 55, 0.14)',
      },
      letterSpacing: {
        widest: '0.32em',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};

export default config;
