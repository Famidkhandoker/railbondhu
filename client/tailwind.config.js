/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#0f5a38', dark: '#0b4a2e', deeper: '#093d26' },
        ink: { DEFAULT: '#111827', soft: '#4b5563', mute: '#6b7280' },
        line: '#e5e7eb',
        warn: '#d97706',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '1200px' },
    },
  },
  plugins: [],
};
