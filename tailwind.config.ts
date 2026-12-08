import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4fff1',
          100: '#e4ffdc',
          200: '#caffbd',
          300: '#a5ff94',
          400: '#80ff64',
          500: '#54e43e',
          600: '#2e921e',
          700: '#256f1e',
          800: '#205b19',
          900: '#194716',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
