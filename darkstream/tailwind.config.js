/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkbg: '#0b0f12',
        cardbg: '#071018',
        primary: '#646cff',
        primaryHover: '#535bf2',
      },
      fontFamily: {
        sans: ['system-ui','Avenir','Helvetica','Arial','sans-serif']
      }
    },
  },
  plugins: [],
}
