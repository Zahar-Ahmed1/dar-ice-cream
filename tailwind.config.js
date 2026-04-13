/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,js,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          cream: '#FDFBF7',
          beige: '#F5F1E8',
        },
        accent: {
          gold: '#D4AF37',
        },
        pastel: {
          pink: '#FCE4EC',
          pistachio: '#E8F5E9',
          caramel: '#FBE9E7',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
