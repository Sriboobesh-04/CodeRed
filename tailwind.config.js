/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'codered': {
          'light': '#FEE2E2',
          'pink': '#FCE7F3',
          'red': '#DC2626',
          'dark': '#991B1B',
        }
      }
    },
  },
  plugins: [],
}






