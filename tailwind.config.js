/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: '#c5a059',
        silk: '#fcfaf7',
        onyx: '#0f0f0f',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      letterSpacing: {
        'super-wide': '0.4em',
      },
      fontSize: {
        '10xl': '10rem',
        '11xl': '12rem',
      }
    },
  },
  plugins: [],
}
