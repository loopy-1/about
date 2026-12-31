/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#080709",
        charcoal: "#151116",
        burgundy: "#3B0B20",
        rose: "#8F2348",
        silver: "#B9B2BC",
        lavender: "#A99ACB",
        white: "#F0EAF0",
      },
    },
  },
  plugins: [],
}