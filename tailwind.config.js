/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#17243A',
        'primary-light': '#223352',
        secondary: '#626B78',
        accent: '#B88B4A',
        'accent-light': '#D4A449',
        'accent-dark': '#96702E',
        warm: '#FAF7F2',
        'warm-border': '#E8E2D8',
        espresso: '#1E1308',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
