/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#faf8f3',
          100: '#f4f1e8',
          200: '#e9e4d6',
          300: '#d6d2c4',
        },
        moss: {
          50: '#eef3e6',
          100: '#dde8cf',
          300: '#a9c08a',
          500: '#7a9a56',
          600: '#5f7f3f',
          700: '#476230',
          900: '#27341d',
        },
        clay: {
          400: '#e0956a',
          500: '#d98a5a',
          600: '#c4753f',
        },
        brick: {
          100: '#f6dcd6',
          400: '#d0776b',
          600: '#b04a3d',
          700: '#8f3a2f',
        },
        muted: '#66695d',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
