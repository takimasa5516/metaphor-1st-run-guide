/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        metaphor: {
          bg: '#090d16',
          panel: '#111827',
          card: '#182234',
          border: '#283650',
          gold: '#d4af37',
          'gold-light': '#f3d87d',
          crimson: '#c8323c',
          royal: '#2563eb',
          teal: '#14b8a6',
        }
      },
      fontFamily: {
        serif: ['"Noto Serif JP"', 'Georgia', 'serif'],
        sans: ['"Noto Sans JP"', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
