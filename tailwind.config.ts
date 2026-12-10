import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 8px 30px -8px rgba(109,74,255,0.45)',
        soft: '0 4px 24px -6px rgba(15,23,42,0.08)',
      },
      colors: {
        columbia: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#6d4aff',
          700: '#5b36e0',
          800: '#4a2bb8',
          900: '#3b2391',
        },
      },
    },
  },
  plugins: [],
};

export default config;
