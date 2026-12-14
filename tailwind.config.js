/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#071426', 900: '#030a12', 800: '#0a1f36' },
        indigo: { DEFAULT: '#625BFF', 600: '#534CFF', 400: '#8A86FF' },
        cyan: { DEFAULT: '#35D7E8', 400: '#5FE3ED' },
        white: '#F8FAFC',
        slate: { 50: '#EEF2F8', 100: '#F1F5F9', 600: '#64748B', 900: '#111827' },
      },
      fontFamily: {
        sans: ['var(--font-sora)', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
