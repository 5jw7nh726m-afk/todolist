import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f7fb',
          100: '#dfe8f3',
          500: '#3b82f6',
          700: '#1d4ed8',
          950: '#172554'
        }
      }
    }
  },
  plugins: []
} satisfies Config;
