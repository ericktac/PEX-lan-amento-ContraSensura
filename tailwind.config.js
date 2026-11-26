/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'off-white': '#F5F5F0',
        'natural-white': '#FAFAF8',
        'brand-black': '#1A1A1A',
        'brand-beige': '#E8E0D5',
        'brand-nude': '#D4C5B7',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
