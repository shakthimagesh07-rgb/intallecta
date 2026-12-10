/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        intellecta: {
          ink: '#414653',
          lavender: '#8E83C5',
          mint: '#80B99B',
          cream: '#F8F7F3',
          peach: '#E8A681',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'DM Sans', 'ui-sans-serif', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
