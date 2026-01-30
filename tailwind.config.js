/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        agricultural: {
          50: '#f7f9f3',
          100: '#e8f0e0',
          200: '#cbd4be',
          300: '#aab49a',
          400: '#8a9877',
          500: '#6b8e5f',
          600: '#5a7749',
          700: '#47603a',
          800: '#38492d',
          900: '#2a3621',
        }
      }
    },
  },
}
