/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./js/*.js",
    "./pages/*.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#D10000", // Red for primary color
        secondary: "#4A5568", // A dark slate gray for text
        accent: "#D4AF37", // Royal gold accent color
        light: "#F7FAFC", // Light background color
        dark: "#1A202C", // Dark mode background
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
  darkMode: 'class',
} 