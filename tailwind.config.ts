import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        steel: '#536172',
        line: '#d8dee7',
        brand: '#0f766e',
        notice: '#b45309',
      },
      boxShadow: {
        panel: '0 12px 30px rgba(23, 32, 51, 0.08)',
      },
    },
  },
  plugins: [],
} satisfies Config;
