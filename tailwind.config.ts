import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f5ff',
          100: '#dce8ff',
          200: '#b8d0ff',
          300: '#93b7ff',
          400: '#6f9fff',
          500: '#4b86ff',
          600: '#3568db',
          700: '#254ca8',
          800: '#193275',
          900: '#0d1942'
        },
        neutral: {
          100: '#f5f6f7',
          200: '#e2e5e9',
          300: '#c8ccd3',
          400: '#9fa5b1',
          500: '#6f7684',
          600: '#4a5261',
          700: '#2f3542',
          800: '#1c1f26',
          900: '#111318'
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 20px 25px -15px rgba(15, 23, 42, 0.25)'
      }
    }
  },
  plugins: []
} satisfies Config;
