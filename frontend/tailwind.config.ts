import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#e50914',
          600: '#b20710',
          700: '#8b0000',
        },
      },
    },
  },
  plugins: [],
};

export default config;
