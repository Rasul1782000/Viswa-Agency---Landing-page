/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        charcoal: '#000000',
        'ocean-deep': '#000000',
        'ocean-mid': '#0A4267',
        'ocean-blue': '#20658E',
        'ocean-light': '#6BADC4',
      },
      backgroundImage: {
        'ocean-gradient': 'linear-gradient(180deg, #000 0%, #000 100%)',
        'hero-fade': 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.9) 100%)',
      },
    },
  },
  plugins: [],
}
