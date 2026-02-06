/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wood: {
          light: '#e6c9a8',
          DEFAULT: '#d4a373',
          dark: '#8a5a44',
          deep: '#5C4033',
        },
        cream: '#faedcd',
      },
      boxShadow: {
        'tile': '4px 4px 8px rgba(0,0,0,0.3), -2px -2px 4px rgba(255,255,255,0.2)',
        'inner-wood': 'inset 2px 2px 5px rgba(0,0,0,0.2), inset -2px -2px 5px rgba(255,255,255,0.3)',
      },
      fontFamily: {
        serif: ['"Merriweather"', 'serif'], // Example, we can stick to sans or import a font later
      }
    },
  },
  plugins: [],
}
