import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:     '#F7F5EF',
        panel:  '#FFFFFF',
        grid:   '#E0DCCB',
        ink:    '#16181D',
        body:   '#3A3A34',
        muted:  '#6B6B63',
        blue:   '#2F6FED',
        pink:   '#FF3E7F',
        yellow: '#FFD23F',
        green:  '#16C79A',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body:    ['IBM Plex Sans', 'sans-serif'],
        mono:    ['IBM Plex Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
