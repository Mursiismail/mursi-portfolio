/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        yellow: { DEFAULT: '#FCFC74' },
        dark:   { DEFAULT: '#0f0f0f' },
      },
      fontFamily: {
        clash:  ["'Clash Display'", 'sans-serif'],
        satoshi:["'Satoshi'",        'sans-serif'],
        inter:  ["'Inter'",          'sans-serif'],
        mono:   ["'DM Mono'",        'monospace'],
      },
    },
  },
  plugins: [],
}
